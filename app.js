/* Central da Zu — painel de projetos que se preenche sozinho a partir do GitHub.
   Fontes de dados:
   1) Seus repositórios no GitHub (lista automática)
   2) Arquivo projeto.json dentro de cada repositório (opcional: nome bonito, status, próximo passo, links)
   3) Pasta prompts/ dentro de cada repositório (arquivos .md ou .txt)
   4) projetos-extras.json neste repositório (projetos sem código: planners, Instagram etc.)
*/
(() => {
  'use strict';

  const DEFAULTS = { user: 'zudcursos', central: 'central-projetos', token: '', ocultos: [] };
  const K_CFG = 'central.cfg.v1';
  const K_CACHE = 'central.cache.v1';
  const K_PROMPTS = 'central.prompts.v1';
  const TTL = 15 * 60 * 1000;          // lista de projetos: 15 min
  const TTL_PROMPTS = 60 * 60 * 1000;  // listas de prompts: 1 h

  const STATUS = {
    ideia:     { label: 'Ideia',        bg: '#262B38', fg: '#C9CCD6' },
    andamento: { label: 'Em andamento', bg: '#1B2A45', fg: '#8AB4FF' },
    teste:     { label: 'Em teste',     bg: '#3A3017', fg: '#F4D27E' },
    ar:        { label: 'No ar',        bg: '#173A28', fg: '#7EE2A8' },
    pausado:   { label: 'Pausado',      bg: '#3A1E22', fg: '#F2A3A8' }
  };
  const TIPOS = { app: 'App (PWA)', produto: 'Produto digital', conteudo: 'Conteúdo' };
  const CORES = ['#8AB4FF', '#F49AC1', '#7EE2A8', '#C9A8FF', '#F4B860', '#FFC9A8', '#A8E6E0', '#F2E38A'];

  const $ = (s) => document.querySelector(s);
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem espaço ou bloqueado */ } }
  };

  let cfg = { ...DEFAULTS, ...ls.get(K_CFG, {}) };
  const st = { projects: [], view: 'todos', q: '', syncedAt: null, problem: null, loading: false, prompts: ls.get(K_PROMPTS, {}) };

  /* ---------- utilidades ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const slug = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const bonito = (n) => n.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const urlOk = (u) => /^https?:\/\//i.test(String(u || '')) ? u : '';
  const hash = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

  function normStatus(s) {
    const v = semAcento(s);
    if (!v) return '';
    if (v.includes('teste')) return 'teste';
    if (v === 'ar' || v.includes('no ar') || v.includes('publicado')) return 'ar';
    if (v.includes('ideia')) return 'ideia';
    if (v.includes('paus')) return 'pausado';
    if (v.includes('andamento') || v.includes('constru')) return 'andamento';
    return STATUS[v] ? v : 'andamento';
  }
  function normTipo(s) {
    const v = semAcento(s);
    if (v.startsWith('prod') || v.includes('planner')) return 'produto';
    if (v.startsWith('cont') || v.includes('instagram')) return 'conteudo';
    if (v) return 'app';
    return '';
  }
  function tempo(iso) {
    if (!iso) return '';
    const d = (Date.now() - new Date(iso).getTime()) / 1000;
    if (d < 60) return 'agora';
    if (d < 3600) return `há ${Math.round(d / 60)} min`;
    if (d < 86400) return `há ${Math.round(d / 3600)} h`;
    const dias = Math.round(d / 86400);
    if (dias < 31) return `há ${dias} dia${dias > 1 ? 's' : ''}`;
    return new Date(iso).toLocaleDateString('pt-BR');
  }
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200);
  }
  async function copiar(txt) {
    try { await navigator.clipboard.writeText(txt); toast('Copiado'); }
    catch { toast('Não deu para copiar — selecione e copie manualmente'); }
  }

  /* ---------- GitHub ---------- */
  function headers(raw) {
    const h = { Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json' };
    if (cfg.token) h.Authorization = 'Bearer ' + cfg.token;
    return h;
  }
  async function gh(path, raw) {
    const r = await fetch('https://api.github.com' + path, { headers: headers(raw) });
    if (!r.ok) {
      const e = new Error('GitHub ' + r.status);
      e.status = r.status;
      e.limite = (r.status === 403 || r.status === 429) && r.headers.get('x-ratelimit-remaining') === '0';
      throw e;
    }
    return raw ? r.text() : r.json();
  }
  async function lerArquivo(repo, caminho) {
    try {
      if (repo.private || cfg.token) {
        return await gh(`/repos/${repo.owner.login}/${repo.name}/contents/${caminho}?ref=${repo.default_branch}`, true);
      }
      const r = await fetch(`https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/${repo.default_branch}/${caminho}`, { cache: 'no-cache' });
      return r.ok ? r.text() : null;
    } catch { return null; }
  }
  async function listarRepos() {
    const path = cfg.token
      ? '/user/repos?per_page=100&affiliation=owner&sort=pushed'
      : `/users/${encodeURIComponent(cfg.user)}/repos?per_page=100&sort=pushed`;
    return gh(path);
  }

  function linksDe(obj) {
    const out = [];
    if (obj && typeof obj === 'object') {
      for (const [rotulo, url] of Object.entries(obj)) if (urlOk(url)) out.push({ rotulo, url });
    }
    return out;
  }

  function deRepo(r, pj) {
    const temFicha = !!pj;
    pj = pj || {};
    const owner = r.owner.login;
    const pages = r.has_pages ? `https://${owner.toLowerCase()}.github.io/${r.name}/` : '';
    const appUrl = urlOk(r.homepage) || pages;
    const links = [];
    if (appUrl) links.push({ rotulo: 'Abrir app', url: appUrl });
    for (const l of linksDe(pj.links)) if (!links.some((x) => x.url === l.url)) links.push(l);
    links.push({ rotulo: 'Código', url: r.html_url });
    const topics = r.topics || [];
    const tipoTopic = topics.includes('produto') ? 'produto' : topics.includes('conteudo') ? 'conteudo' : '';
    return {
      id: 'gh:' + r.full_name,
      origem: 'github',
      repo: r.name, owner, branch: r.default_branch, privado: r.private,
      nome: pj.nome || bonito(r.name),
      descricao: pj.descricao || r.description || '',
      tipo: normTipo(pj.tipo) || tipoTopic || 'app',
      status: normStatus(pj.status) || (appUrl ? 'ar' : 'andamento'),
      proximo: pj.proximo || '',
      tecnologia: pj.tecnologia || r.language || '',
      cor: pj.cor || '',
      links,
      promptsInline: Array.isArray(pj.prompts) ? pj.prompts : [],
      temFicha,
      atualizado: r.pushed_at || r.updated_at,
      ocultar: pj.ocultar === true
    };
  }

  function deExtra(e, i) {
    return {
      id: 'extra:' + (e.id || slug(e.nome) || i),
      origem: 'extra',
      nome: e.nome || 'Sem nome',
      descricao: e.descricao || '',
      tipo: normTipo(e.tipo) || 'produto',
      status: normStatus(e.status) || 'andamento',
      proximo: e.proximo || '',
      tecnologia: e.tecnologia || '',
      cor: e.cor || '',
      links: linksDe(e.links),
      promptsInline: Array.isArray(e.prompts) ? e.prompts : [],
      temFicha: true,
      atualizado: e.atualizado || '',
      ocultar: e.ocultar === true
    };
  }

  async function carregarExtras() {
    try {
      const r = await fetch('projetos-extras.json', { cache: 'no-cache' });
      if (!r.ok) return [];
      const j = await r.json();
      return Array.isArray(j) ? j : (j.projetos || []);
    } catch { return []; }
  }

  async function sincronizar(forcar) {
    const cache = ls.get(K_CACHE, null);
    if (!forcar && cache && cache.user === cfg.user && Date.now() - cache.at < TTL) {
      st.projects = cache.projects; st.syncedAt = cache.at; st.problem = null; render(); return;
    }
    st.loading = true; renderSync();
    const extrasP = carregarExtras();
    try {
      const repos = (await listarRepos()).filter((r) => !r.fork && !r.archived && r.name !== cfg.central);
      const fichas = await Promise.all(repos.map(async (r) => {
        const txt = await lerArquivo(r, 'projeto.json');
        if (!txt) return null;
        try { return JSON.parse(txt); } catch { return { _erro: true }; }
      }));
      const doGitHub = repos.map((r, i) => {
        const p = deRepo(r, fichas[i] && !fichas[i]._erro ? fichas[i] : null);
        if (fichas[i] && fichas[i]._erro) p.fichaComErro = true;
        return p;
      });
      const extras = (await extrasP).map(deExtra);
      st.projects = [...doGitHub, ...extras];
      st.syncedAt = Date.now(); st.problem = null;
      ls.set(K_CACHE, { at: st.syncedAt, user: cfg.user, projects: st.projects });
    } catch (e) {
      const extras = (await extrasP).map(deExtra);
      if (cache && cache.projects) { st.projects = cache.projects; st.syncedAt = cache.at; }
      else st.projects = extras;
      st.problem = e.limite ? 'limite' : e.status === 404 ? 'usuario' : e.status === 401 ? 'token' : 'rede';
    }
    st.loading = false;
    render();
  }

  /* ---------- prompts ---------- */
  async function promptsDoRepo(p, forcar) {
    if (p.origem !== 'github') return [];
    const c = st.prompts[p.id];
    if (!forcar && c && Date.now() - c.at < TTL_PROMPTS) return c.itens;
    try {
      const lista = await gh(`/repos/${p.owner}/${p.repo}/contents/prompts?ref=${p.branch}`);
      const itens = (Array.isArray(lista) ? lista : [])
        .filter((f) => f.type === 'file' && /\.(md|txt|prompt|json)$/i.test(f.name))
        .map((f) => ({ titulo: f.name.replace(/\.(md|txt|prompt|json)$/i, '').replace(/[-_]+/g, ' '), path: f.path, url: f.download_url, html: f.html_url }));
      st.prompts[p.id] = { at: Date.now(), itens };
    } catch (e) {
      if (e.status === 404) st.prompts[p.id] = { at: Date.now(), itens: [] };
      else throw e;
    }
    ls.set(K_PROMPTS, st.prompts);
    return st.prompts[p.id].itens;
  }
  function todosPrompts(p) {
    const inline = (p.promptsInline || []).map((x, i) => ({ titulo: x.titulo || `Prompt ${i + 1}`, texto: x.texto || '' }));
    const arquivos = (st.prompts[p.id] && st.prompts[p.id].itens) || [];
    return [...inline, ...arquivos];
  }
  async function textoDoPrompt(p, item) {
    if (item.texto != null) return item.texto;
    if (p.privado || cfg.token) return gh(`/repos/${p.owner}/${p.repo}/contents/${item.path}?ref=${p.branch}`, true);
    const r = await fetch(item.url, { cache: 'no-cache' });
    if (!r.ok) throw new Error('falhou');
    return r.text();
  }

  /* ---------- links do GitHub para editar ---------- */
  function fichaJson(p) {
    const o = { nome: p.nome, tipo: p.tipo, status: p.status, descricao: p.descricao, proximo: p.proximo || '' };
    const extras = {};
    for (const l of p.links || []) if (l.rotulo !== 'Código' && l.rotulo !== 'Abrir app') extras[l.rotulo] = l.url;
    o.links = extras;
    return JSON.stringify(o, null, 2) + '\n';
  }
  const urlCriarFicha = (p) => `https://github.com/${p.owner}/${p.repo}/new/${p.branch}?filename=projeto.json&value=${encodeURIComponent(fichaJson(p))}`;
  const urlEditarFicha = (p) => `https://github.com/${p.owner}/${p.repo}/edit/${p.branch}/projeto.json`;
  const urlEditarExtras = () => `https://github.com/${cfg.user}/${cfg.central}/edit/main/projetos-extras.json`;
  const urlNovoPrompt = (p) => `https://github.com/${p.owner}/${p.repo}/new/${p.branch}?filename=prompts/novo-prompt.md`;

  /* ---------- render ---------- */
  function visiveis() {
    const q = semAcento(st.q);
    return st.projects
      .filter((p) => !p.ocultar && !(p.repo && cfg.ocultos.includes(p.repo)) && !cfg.ocultos.includes(p.nome))
      .filter((p) => ['todos', 'prompts', 'config'].includes(st.view) || p.tipo === st.view)
      .filter((p) => !q || semAcento([p.nome, p.descricao, p.proximo, p.tecnologia, p.repo].join(' ')).includes(q)
        || todosPrompts(p).some((x) => semAcento(x.titulo).includes(q)))
      .sort((a, b) => String(b.atualizado || '').localeCompare(String(a.atualizado || '')));
  }
  const cor = (p) => p.cor || CORES[hash(p.nome) % CORES.length];
  const pill = (s) => { const x = STATUS[s] || STATUS.andamento; return `<span class="pill" style="background:${x.bg};color:${x.fg}">${x.label}</span>`; };

  function cardHtml(p) {
    const meta = [TIPOS[p.tipo], p.tecnologia, p.atualizado ? 'atualizado ' + tempo(p.atualizado) : '', p.privado ? 'privado' : '']
      .filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join('');
    const links = (p.links || []).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)}</a>`).join('');
    return `<article class="card">
      <div class="head">
        <div class="av" style="background:${esc(cor(p))}" aria-hidden="true">${esc(p.nome.trim()[0] || '?').toUpperCase()}</div>
        ${pill(p.status)}
      </div>
      <div>
        <h2><button data-abrir="${esc(p.id)}">${esc(p.nome)}</button></h2>
        ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ''}
      </div>
      <div class="meta">${meta}</div>
      ${p.proximo ? `<div class="next"><b>Próximo:</b> ${esc(p.proximo)}</div>` : ''}
      ${p.origem === 'github' && !p.temFicha ? `<div class="aviso">Sem ficha (projeto.json) — <button class="lnk" data-abrir="${esc(p.id)}" style="all:unset;cursor:pointer;text-decoration:underline">criar em 1 clique</button></div>` : ''}
      ${p.fichaComErro ? `<div class="aviso">O projeto.json tem um erro de digitação e foi ignorado.</div>` : ''}
      <div class="links">${links}<button data-abrir="${esc(p.id)}" data-foco="prompts">Prompts</button></div>
    </article>`;
  }

  function vazioHtml() {
    if (st.loading) return `<div class="empty">Buscando seus projetos no GitHub…</div>`;
    if (st.q) return `<div class="empty">Nada encontrado para “${esc(st.q)}”.</div>`;
    return `<div class="empty"><h2>Nenhum projeto aqui ainda</h2>Confira o usuário do GitHub em <b>Configurações</b> ou adicione um projeto com <b>+ Novo projeto</b>.</div>`;
  }

  function viewProjetos() {
    const lista = visiveis();
    const n = (s) => lista.filter((p) => p.status === s).length;
    const kpis = [['Projetos', lista.length], ['No ar', n('ar')], ['Em teste', n('teste')], ['Em andamento', n('andamento') + n('ideia')]]
      .map(([l, v]) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div></div>`).join('');
    return `<section class="kpis" aria-label="Resumo">${kpis}</section>
      ${lista.length ? `<section class="grid" aria-label="Projetos">${lista.map(cardHtml).join('')}</section>` : vazioHtml()}`;
  }

  function viewPrompts() {
    const lista = visiveis();
    const grupos = lista.map((p) => {
      const itens = todosPrompts(p);
      if (!itens.length) return '';
      return `<div class="pgroup"><h2><span class="av" style="width:28px;height:28px;font-size:13px;border-radius:8px;background:${esc(cor(p))}" aria-hidden="true">${esc(p.nome[0]).toUpperCase()}</span>${esc(p.nome)}</h2>
        <div class="pitems">${itens.map((x, i) => `<button class="pitem" data-prompt="${esc(p.id)}" data-i="${i}"><span class="k">${x.texto != null ? 'NA FICHA' : 'ARQUIVO'}</span><span class="n">${esc(x.titulo)}</span></button>`).join('')}</div></div>`;
    }).join('');
    const status = st.carregandoPrompts ? '<div class="empty">Lendo as pastas <b>prompts/</b> dos seus repositórios…</div>' : '';
    return `${status}<div class="plist">${grupos || (st.carregandoPrompts ? '' : `<div class="empty"><h2>Nenhum prompt guardado ainda</h2>Crie uma pasta <b>prompts/</b> em qualquer repositório e salve cada prompt como um arquivo <b>.md</b>. Ele aparece aqui sozinho.</div>`)}</div>`;
  }

  function viewConfig() {
    return `<div class="empty" style="max-width:720px">
      <h2>Configurações</h2>
      <form class="f" id="fcfg">
        <label>Usuário do GitHub<input name="user" value="${esc(cfg.user)}" required autocomplete="off"></label>
        <label>Repositório desta Central<input name="central" value="${esc(cfg.central)}" required autocomplete="off"></label>
        <label class="full">Token do GitHub (opcional)<input name="token" type="password" value="${esc(cfg.token)}" autocomplete="off" placeholder="Só se quiser ver repositórios privados">
          <span class="hint">Sem token, o GitHub permite 60 consultas por hora (suficiente para o uso normal). Com um token “fine-grained” só de leitura, você vê também os repositórios privados. Ele fica salvo apenas neste aparelho.</span></label>
        <label class="full">Repositórios a esconder<input name="ocultos" value="${esc(cfg.ocultos.join(', '))}" placeholder="ex.: teste-antigo, rascunho">
          <span class="hint">Separe por vírgula. Ou coloque "ocultar": true no projeto.json do repositório.</span></label>
        <div class="full row"><button class="btn primary" type="submit">Salvar e atualizar</button><button class="btn soft" type="button" id="limpar">Limpar cópia salva</button></div>
      </form></div>`;
  }

  function renderSync() {
    const el = $('#sync');
    const msg = {
      limite: 'O GitHub limitou as consultas desta hora. Mostrando a última cópia salva.',
      usuario: `Usuário “${esc(cfg.user)}” não encontrado no GitHub. Confira em Configurações.`,
      token: 'O token foi recusado pelo GitHub. Apague ou troque em Configurações.',
      rede: 'Sem conexão com o GitHub. Mostrando a última cópia salva.'
    };
    if (st.loading) { el.className = 'sync'; el.innerHTML = '<div class="t"><span class="dot"></span>Sincronizando…</div>Lendo seus repositórios.'; }
    else if (st.problem) { el.className = 'sync warn'; el.innerHTML = `<div class="t"><span class="dot"></span>Atenção</div>${msg[st.problem]}`; }
    else { el.className = 'sync'; el.innerHTML = `<div class="t"><span class="dot"></span>Sincronizado com GitHub</div>${st.syncedAt ? 'Atualizado ' + tempo(new Date(st.syncedAt).toISOString()) + '.' : ''} Lê nome, descrição, link do app e prompts sozinho.`; }
    $('#atualizar').classList.toggle('spin', st.loading);
  }

  function render() {
    const titulos = { todos: 'Meus projetos', app: 'Apps (PWA)', produto: 'Produtos digitais', conteudo: 'Conteúdo', prompts: 'Biblioteca de prompts', config: 'Configurações' };
    $('#titulo').textContent = titulos[st.view];
    document.querySelectorAll('#menu button').forEach((b) => b.classList.toggle('on', b.dataset.view === st.view));
    $('#conteudo').innerHTML = st.view === 'prompts' ? viewPrompts() : st.view === 'config' ? viewConfig() : viewProjetos();
    renderSync();
  }

  /* ---------- modais ---------- */
  const modal = $('#modal');
  function abrirModal(html) { $('#modal-corpo').innerHTML = html; if (!modal.open) modal.showModal(); }
  function fecharModal() { modal.close(); }

  async function abrirProjeto(id, foco) {
    const p = st.projects.find((x) => x.id === id);
    if (!p) return;
    const desenhar = (promptsHtml) => {
      const links = (p.links || []).map((l) => `<a class="btn soft" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.rotulo)}</a>`).join('');
      let ficha = '';
      if (p.origem === 'github') {
        ficha = p.temFicha
          ? `<a class="btn soft" href="${esc(urlEditarFicha(p))}" target="_blank" rel="noopener">Editar ficha no GitHub</a>`
          : `<a class="btn primary" href="${esc(urlCriarFicha(p))}" target="_blank" rel="noopener">Criar ficha (projeto.json)</a>`;
        ficha += `<a class="btn soft" href="${esc(urlNovoPrompt(p))}" target="_blank" rel="noopener">+ Guardar prompt</a>`;
      } else {
        ficha = `<a class="btn soft" href="${esc(urlEditarExtras())}" target="_blank" rel="noopener">Editar em projetos-extras.json</a>`;
      }
      abrirModal(`<div style="display:flex;gap:14px;align-items:center;margin-bottom:6px"><div class="av" style="background:${esc(cor(p))}" aria-hidden="true">${esc(p.nome[0]).toUpperCase()}</div>${pill(p.status)}</div>
        <h2 id="modal-titulo">${esc(p.nome)}</h2>
        ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ''}
        ${p.proximo ? `<div class="next"><b>Próximo:</b> ${esc(p.proximo)}</div>` : ''}
        <p class="hint" style="margin-top:12px">${esc([TIPOS[p.tipo], p.tecnologia, p.atualizado ? 'atualizado ' + tempo(p.atualizado) : '', p.repo ? 'repositório ' + p.repo : ''].filter(Boolean).join(' · '))}</p>
        <div class="row">${links}</div>
        <h3 id="sec-prompts">Prompts</h3>${promptsHtml}
        <h3>Ficha do projeto</h3>
        <p class="hint">${p.origem === 'github'
          ? (p.temFicha ? 'Status, próximo passo e links vêm do arquivo projeto.json deste repositório.' : 'Este repositório ainda não tem projeto.json. O botão abaixo abre o GitHub com a ficha já preenchida — é só clicar em “Commit changes”.')
          : 'Este projeto não tem código; ele vem do arquivo projetos-extras.json da Central.'}</p>
        <div class="row">${ficha}</div>`);
      if (foco === 'prompts') $('#sec-prompts').scrollIntoView({ block: 'start' });
    };
    const lista = (itens) => itens.length
      ? `<div class="pitems">${itens.map((x, i) => `<button class="pitem" data-prompt="${esc(p.id)}" data-i="${i}"><span class="k">${x.texto != null ? 'NA FICHA' : 'ARQUIVO'}</span><span class="n">${esc(x.titulo)}</span></button>`).join('')}</div>`
      : `<p class="hint">Nenhum prompt guardado ainda.${p.origem === 'github' ? ' Use “+ Guardar prompt” para criar um arquivo na pasta prompts/.' : ' Adicione em "prompts" no projetos-extras.json.'}</p>`;

    desenhar(p.origem === 'github' && !st.prompts[p.id] ? '<p class="hint">Procurando a pasta prompts/…</p>' : lista(todosPrompts(p)));
    if (p.origem === 'github') {
      try { await promptsDoRepo(p); }
      catch { /* mostra o que já tem */ }
      if (modal.open && $('#modal-titulo') && $('#modal-titulo').textContent === p.nome) desenhar(lista(todosPrompts(p)));
    }
  }

  async function abrirPrompt(id, i) {
    const p = st.projects.find((x) => x.id === id);
    const item = p && todosPrompts(p)[i];
    if (!item) return;
    abrirModal(`<p class="hint">${esc(p.nome)}</p><h2 id="modal-titulo">${esc(item.titulo)}</h2><pre class="code" id="ptxt">Carregando…</pre>
      <div class="row"><button class="btn primary" id="copiarP" disabled>Copiar prompt</button>${item.html ? `<a class="btn soft" href="${esc(item.html)}" target="_blank" rel="noopener">Abrir no GitHub</a>` : ''}<button class="btn soft" data-abrir="${esc(p.id)}">Voltar ao projeto</button></div>`);
    try {
      const txt = await textoDoPrompt(p, item);
      $('#ptxt').textContent = txt;
      const b = $('#copiarP'); b.disabled = false; b.onclick = () => copiar(txt);
    } catch { $('#ptxt').textContent = 'Não consegui ler este arquivo agora. Tente “Abrir no GitHub”.'; }
  }

  function abrirNovo() {
    abrirModal(`<h2 id="modal-titulo">Novo projeto</h2>
      <p>Preencha uma vez. A Central monta a ficha e abre o GitHub já com tudo pronto.</p>
      <form class="f" id="fnovo">
        <label class="full">Nome do projeto<input name="nome" required placeholder="Ex.: Cadastro de Cursos"></label>
        <label>Tipo<select name="tipo"><option value="app">App (PWA)</option><option value="produto">Produto digital</option><option value="conteudo">Conteúdo</option></select></label>
        <label>Status<select name="status"><option value="ideia">Ideia</option><option value="andamento" selected>Em andamento</option><option value="teste">Em teste</option><option value="ar">No ar</option><option value="pausado">Pausado</option></select></label>
        <label class="full">Descrição em uma linha<input name="descricao"></label>
        <label class="full">Próximo passo<input name="proximo"></label>
        <label class="full">Tem código? <select name="codigo"><option value="sim">Sim — vai ter um repositório no GitHub</option><option value="nao">Não — planner, Instagram, ideia…</option></select></label>
        <div class="full row"><button class="btn primary" type="submit">Continuar</button></div>
      </form>`);
  }

  function passosNovo(d) {
    const nomeRepo = slug(d.nome);
    const ficha = { nome: d.nome, tipo: d.tipo, status: d.status, descricao: d.descricao, proximo: d.proximo, links: {} };
    if (d.codigo === 'sim') {
      const json = JSON.stringify(ficha, null, 2) + '\n';
      const criar = `https://github.com/new?name=${encodeURIComponent(nomeRepo)}&description=${encodeURIComponent(d.descricao || '')}`;
      const fichaUrl = `https://github.com/${cfg.user}/${nomeRepo}/new/main?filename=projeto.json&value=${encodeURIComponent(json)}`;
      abrirModal(`<h2 id="modal-titulo">${esc(d.nome)}</h2><p>Dois cliques e ele aparece na Central:</p>
        <div class="steps">
          <div class="step"><span class="num">1</span><div><p>Criar o repositório <b>${esc(nomeRepo)}</b>. Marque <b>“Add a README file”</b> e clique em <b>Create repository</b>.</p><a class="btn primary" href="${esc(criar)}" target="_blank" rel="noopener">Criar repositório</a></div></div>
          <div class="step"><span class="num">2</span><div><p>Adicionar a ficha já preenchida. Só clique em <b>Commit changes</b>.</p><a class="btn primary" href="${esc(fichaUrl)}" target="_blank" rel="noopener">Adicionar ficha</a></div></div>
          <div class="step"><span class="num">3</span><div><p>Volte aqui e toque em atualizar.</p><button class="btn soft" id="sincAgora">Atualizar agora</button></div></div>
        </div>`);
    } else {
      const trecho = JSON.stringify(ficha, null, 2);
      abrirModal(`<h2 id="modal-titulo">${esc(d.nome)}</h2><p>Projetos sem código ficam no arquivo <b>projetos-extras.json</b> da Central.</p>
        <div class="steps">
          <div class="step"><span class="num">1</span><div><p>Copie este bloco.</p><button class="btn primary" id="copiarTrecho">Copiar</button></div></div>
          <div class="step"><span class="num">2</span><div><p>Abra o arquivo, cole logo depois do <b>[</b> da primeira linha e coloque uma <b>vírgula</b> depois do bloco colado. Depois, <b>Commit changes</b>.</p><a class="btn primary" href="${esc(urlEditarExtras())}" target="_blank" rel="noopener">Abrir projetos-extras.json</a></div></div>
          <div class="step"><span class="num">3</span><div><p>Em 1 a 2 minutos o GitHub publica. Depois toque em atualizar.</p><button class="btn soft" id="sincAgora">Atualizar agora</button></div></div>
        </div>
        <pre class="code" style="margin-top:14px">${esc(trecho)}</pre>`);
      $('#copiarTrecho').onclick = () => copiar(trecho + ',');
    }
  }

  /* ---------- eventos ---------- */
  $('#menu').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-view]'); if (!b) return;
    st.view = b.dataset.view; render();
    if (st.view === 'prompts') carregarTodosPrompts();
  });
  $('#busca').addEventListener('input', (e) => { st.q = e.target.value; if (st.view === 'config') st.view = 'todos'; render(); });
  $('#atualizar').addEventListener('click', () => { st.prompts = {}; ls.set(K_PROMPTS, {}); sincronizar(true); });
  $('#novo').addEventListener('click', abrirNovo);
  $('#fechar').addEventListener('click', fecharModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) fecharModal(); });

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-abrir]');
    if (a) { e.preventDefault(); abrirProjeto(a.dataset.abrir, a.dataset.foco); return; }
    const pr = e.target.closest('[data-prompt]');
    if (pr) { abrirPrompt(pr.dataset.prompt, Number(pr.dataset.i)); return; }
    if (e.target.id === 'sincAgora') { fecharModal(); sincronizar(true); return; }
    if (e.target.id === 'limpar') { localStorage.removeItem(K_CACHE); localStorage.removeItem(K_PROMPTS); st.prompts = {}; toast('Cópia salva apagada'); sincronizar(true); }
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target).entries());
    if (e.target.id === 'fcfg') {
      cfg = { user: d.user.trim(), central: d.central.trim(), token: d.token.trim(), ocultos: d.ocultos.split(',').map((s) => s.trim()).filter(Boolean) };
      ls.set(K_CFG, cfg); localStorage.removeItem(K_CACHE); st.prompts = {}; ls.set(K_PROMPTS, {});
      toast('Configurações salvas'); st.view = 'todos'; sincronizar(true);
    } else if (e.target.id === 'fnovo') {
      passosNovo(d);
    }
  });

  async function carregarTodosPrompts() {
    const gits = visiveis().filter((p) => p.origem === 'github');
    if (!gits.length) return;
    st.carregandoPrompts = true; render();
    for (const p of gits) { try { await promptsDoRepo(p); } catch { break; } }
    st.carregandoPrompts = false;
    if (st.view === 'prompts') render();
  }

  $('#hoje').textContent = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(/^\w/, (c) => c.toUpperCase());

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  render();
  sincronizar(false);
})();
