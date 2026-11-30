{
/* ================= Devocional com Maria — app ================= */
const C = window.CONFIG, O = window.ORACOES, MIS = window.MISTERIOS, NOV = window.NOVENAS, ORD = window.ORACOES_DIA;
const $app = document.getElementById('app'), $layer = document.getElementById('layer');
const KEY = 'dcm_v1';
const FESTAS = {'01-01':'Santa Maria, Mãe de Deus','02-02':'N. Sra. das Candeias','02-11':'N. Sra. de Lourdes','05-03':'Santa Cruz · Mil Jesus','03-25':'Anunciação','05-13':'N. Sra. de Fátima','05-31':'Visitação','06-27':'Perpétuo Socorro','07-16':'N. Sra. do Carmo','08-15':'Assunção','08-22':'Maria Rainha','09-08':'Natividade de Maria','09-12':'Santo Nome de Maria','09-14':'Exaltação da Santa Cruz · Mil Jesus','09-15':'N. Sra. das Dores','10-07':'N. Sra. do Rosário','10-12':'N. Sra. Aparecida','11-21':'Apresentação de Maria','11-27':'N. Sra. das Graças','12-08':'Imaculada Conceição','12-12':'N. Sra. de Guadalupe','12-25':'Natal do Senhor'};
const MESES = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const SEMANA = ['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const ORDINAL = ['primeiro','segundo','terceiro','quarto','quinto'];

/* ---------- ícones ---------- */
const I = {
  hoje:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  rezar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="7" r="4"/><path d="M12 11v10M9 16h6"/></svg>',
  cad:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z"/><path d="M5 18a3 3 0 0 1 3-3h11M9 7h6M9 10h4"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
  flame:'<svg viewBox="0 0 24 24" fill="none" stroke="#C49A4E" stroke-width="1.6"><path d="M12 3c2 3 4 4.5 4 8a4 4 0 0 1-8 0c0-2 1-3 1-3s.5 2 2 2c0-3 1-5 1-7z" fill="#F2DEB0"/><path d="M9 21h6M10 18h4"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  rose:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="24" cy="20" r="6"/><path d="M24 14c-6-6-14-2-12 6 1 5 6 8 12 6 6 2 11-1 12-6 2-8-6-12-12-6zM24 26v16M24 34c-4-4-9-3-10 0M24 36c4-4 9-3 10 0"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>'
};

/* ---------- estado ---------- */
const padrao = () => ({ unlocked:null, quem:'', nome:'', fs:17, rate:0.95, voice:'', log:{}, intents:[], novenas:{}, terco:{}, mil:null, avisoInstalar:false });
let S = padrao();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(padrao(), JSON.parse(raw)); } catch(e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };
const applyFs = () => document.documentElement.style.setProperty('--fs', S.fs + 'px');
applyFs();

/* ---------- utilidades ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2,'0');
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const fromKey = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d); };
const hoje = () => dkey(new Date());
const addDays = (k, n) => { const d = fromKey(k); d.setDate(d.getDate()+n); return dkey(d); };
const dataLonga = k => { const d = fromKey(k); return `${SEMANA[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const dataCurta = k => { const d = fromKey(k); return `${d.getDate()} de ${MESES[d.getMonth()]}`; };
const toast = msg => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
const marcar = (tipo, k = hoje()) => { const e = S.log[k] || (S.log[k] = {}); e[tipo] = (e[tipo] || 0) + 1; save(); };
const rezouDia = k => !!S.log[k] && Object.keys(S.log[k]).length > 0;
const sequencia = () => { let k = hoje(); if (!rezouDia(k)) k = addDays(k, -1); let n = 0; while (rezouDia(k)) { n++; k = addDays(k, -1); } return n; };
const maiorSeq = () => { const ks = Object.keys(S.log).filter(rezouDia).sort(); let best = 0, cur = 0, prev = null; for (const k of ks) { cur = (prev && addDays(prev,1) === k) ? cur + 1 : 1; best = Math.max(best, cur); prev = k; } return best; };
const saudacao = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };

/* ---------- devocionais ---------- */
let DEV = null;
const carregarDev = () => DEV ? Promise.resolve(DEV) : fetch('data/devocionais.json').then(r => r.json()).then(j => (DEV = j)).catch(() => (DEV = {}));
const devDe = k => { let mmdd = k.slice(5); if (mmdd === '02-29') mmdd = '02-28'; return (DEV && DEV[mmdd]) || { t:'Devocional do dia', c:'Lc 1,38', v:'Eis aqui a serva do Senhor.', r:'Abra o app com internet uma vez para baixar os devocionais.', o:'Maria, rogai por nós. Amém.' }; };

/* ================= VOZ ================= */
const Voz = {
  voices: [], cur: null, token: 0, btn: null,
  load() { if (!('speechSynthesis' in window)) return; const f = () => { this.voices = speechSynthesis.getVoices().filter(v => /^pt/i.test(v.lang)); }; f(); speechSynthesis.onvoiceschanged = f; },
  pick() { const v = this.voices; if (!v.length) return null; return v.find(x => x.name === S.voice) || v.find(x => /pt-BR|pt_BR/i.test(x.lang) && /google|luciana|francisca|thalita|maria/i.test(x.name)) || v.find(x => /BR/i.test(x.lang)) || v[0]; },
  chunks(t) { const parts = (t.replace(/\s+/g,' ').match(/[^.;!?:]+[.;!?:]*/g) || [t]).map(x => x.trim()).filter(Boolean); const out = []; let b = ''; for (const p of parts) { if ((b + ' ' + p).length > 180 && b) { out.push(b); b = p; } else b = b ? b + ' ' + p : p; } if (b) out.push(b); return out; },
  stop() { this.token++; try { speechSynthesis.cancel(); } catch(e) {} if (this.cur) { this.cur.pause(); this.cur = null; } this.setBtn(false); },
  setBtn(on) { if (this.btn) { this.btn.innerHTML = (on ? I.pause : I.play) + (this.btn.dataset.label ? `<span>${on ? 'Pausar' : this.btn.dataset.label}</span>` : ''); } if (!on) this.btn = null; },
  speak(text, { key, onend, btn } = {}) {
    this.stop(); const my = this.token; if (btn) { this.btn = btn; this.setBtn(true); }
    const done = () => { if (my !== this.token) return; this.setBtn(false); onend && onend(); };
    const src = key && C.audios && C.audios[key];
    if (src) { const a = new Audio(src); this.cur = a; a.onended = done; a.onerror = () => this.tts(text, my, done); a.play().catch(() => this.tts(text, my, done)); return; }
    this.tts(text, my, done);
  },
  tts(text, my, done) {
    if (!('speechSynthesis' in window)) { toast('Este celular não tem leitura em voz disponível.'); this.setBtn(false); return; }
    const list = this.chunks(text); let i = 0; const v = this.pick();
    const next = () => { if (my !== this.token) return; if (i >= list.length) return done(); const u = new SpeechSynthesisUtterance(list[i++]); u.lang = 'pt-BR'; u.rate = S.rate; u.pitch = 1; if (v) u.voice = v; u.onend = next; u.onerror = next; speechSynthesis.speak(u); };
    next();
  }
};
Voz.load();
const playBtn = (label, cls = 'btn btn-line') => `<button class="${cls}" data-play data-label="${esc(label)}">${I.play}<span>${esc(label)}</span></button>`;
const bindPlay = (root, getText, opts = {}) => { root.querySelectorAll('[data-play]').forEach(b => b.onclick = () => { if (Voz.btn === b) return Voz.stop(); Voz.speak(getText(b), Object.assign({ btn: b }, opts)); }); };

/* ================= EVANGELHO DO DIA ================= */
let PERI = null;
const carregarPeri = () => PERI ? Promise.resolve(PERI) : fetch('data/evangelhos.json').then(r => r.json()).then(j => (PERI = j)).catch(() => (PERI = []));
const LIVRO = { mt:'Mt', mateus:'Mt', matthew:'Mt', mc:'Mc', marcos:'Mc', mark:'Mc', lc:'Lc', lucas:'Lc', luke:'Lc', jo:'Jo', 'joão':'Jo', joao:'Jo', john:'Jo' };
const NOME_LIVRO = { Mt:'Mateus', Mc:'Marcos', Lc:'Lucas', Jo:'João' };
function parseRef(ref) {
  const m = String(ref || '').match(/(mt|mc|lc|jo|mateus|marcos|lucas|jo[aã]o|matthew|mark|luke|john)\.?\s*(\d+)\s*[,:]\s*(\d+)/i);
  if (!m) return null;
  return { b: LIVRO[m[1].toLowerCase()], c: +m[2], v: +m[3] };
}
const refPt = ref => String(ref || '').replace(/^(Matthew|Mark|Luke|John)\s+/i, (x, b) => LIVRO[b.toLowerCase()] + ' ').replace(/(\d+):(\d+)/g, '$1,$2');
function resumoDe(ref) {
  const r = parseRef(ref); if (!r || !PERI) return null;
  let best = null;
  for (const p of PERI) { if (p[0] !== r.b) continue; if (p[1] < r.c || (p[1] === r.c && p[2] <= r.v)) best = p; }
  return best ? { titulo: best[3], resumo: best[4], livro: NOME_LIVRO[r.b] } : null;
}
const EKEY = 'dcm_evg';
let EVC = {}; try { EVC = JSON.parse(localStorage.getItem(EKEY) || '{}'); } catch(e) {}
const salvarEvc = () => { try { const ks = Object.keys(EVC).sort(); while (ks.length > 60) delete EVC[ks.shift()]; localStorage.setItem(EKEY, JSON.stringify(EVC)); } catch(e) {} };
const tempo = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('tempo')), ms))]);
function acharEvangelho(o) {
  if (!o || typeof o !== 'object') return null;
  for (const k of Object.keys(o)) {
    const v = o[k];
    if (/^evangelho$/i.test(k)) { const x = Array.isArray(v) ? v[0] : v; if (x && (x.referencia || x.ref)) return x.referencia || x.ref; if (typeof x === 'string') return x; }
    if (v && typeof v === 'object') { const f = acharEvangelho(v); if (f) return f; }
  }
  return null;
}
async function buscarEvangelho(k) {
  if (C.evangelhoManual && C.evangelhoManual[k]) return { ref: C.evangelhoManual[k], dia: '', fonte: 'manual' };
  if (EVC[k]) return EVC[k];
  const [y, m, d] = k.split('-');
  const fontes = [
    async () => { const j = await (await fetch(`https://liturgia.up.railway.app/v2/?dia=${d}&mes=${m}&ano=${y}`)).json(); const ref = acharEvangelho(j); return ref && { ref, dia: j.liturgia || '' }; },
    async () => { const j = await (await fetch(`https://liturgia.up.railway.app/?dia=${d}&mes=${m}&ano=${y}`)).json(); const ref = acharEvangelho(j); return ref && { ref, dia: j.liturgia || '' }; },
    async () => { const j = await (await fetch(`https://cpbjr.github.io/catholic-readings-api/readings/${y}/${m}-${d}.json`)).json(); const g = j && j.readings && j.readings.gospel; return g && { ref: refPt(g), dia: '' }; }
  ];
  for (const f of fontes) { try { const r = await tempo(f(), 7000); if (r && parseRef(r.ref)) { r.ref = refPt(r.ref); EVC[k] = r; salvarEvc(); return r; } } catch(e) {} }
  return null;
}
const linkEvangelho = k => { const [y, m, d] = k.split('-'); return (C.evangelhoLink || '').replace('{ano}', y).replace('{mes}', m).replace('{dia}', d); };
function evangelhoHTML(k, e) {
  if (!e) return `<span class="eyebrow">Evangelho do dia</span><p class="small muted" style="margin:6px 0 0">Conecte-se à internet para ver o Evangelho de hoje.</p>`;
  const r = resumoDe(e.ref);
  return `<span class="eyebrow">Evangelho do dia · ${esc(e.ref)}</span>
    ${e.dia ? `<div class="small muted" style="margin-top:2px">${esc(e.dia)}</div>` : ''}
    <h3 style="font-size:1.35em;margin:6px 0 4px">${esc(r ? r.titulo : 'Evangelho segundo ' + (NOME_LIVRO[(parseRef(e.ref) || {}).b] || ''))}</h3>
    ${r ? `<p style="margin:0 0 10px">${esc(r.resumo)}</p>` : ''}
    <a class="small" style="color:var(--navy);font-weight:500" href="${esc(linkEvangelho(k))}" target="_blank" rel="noopener">Ler o Evangelho completo ›</a>`;
}
function preencherEvangelho(el, k) {
  if (!el) return;
  el.innerHTML = `<span class="eyebrow">Evangelho do dia</span><p class="small muted" style="margin:6px 0 0">Buscando o Evangelho…</p>`;
  Promise.all([carregarPeri(), buscarEvangelho(k)]).then(([, e]) => { el.innerHTML = evangelhoHTML(k, e); });
}

/* ---------- desenho do novelo (Desatadora dos Nós) ---------- */
function novelo(n) {
  const out = ['<path d="M4 26 C 30 6, 50 46, 80 26 S 130 6, 160 26 S 210 46, 240 26 S 290 6, 320 26 S 350 40, 356 26" fill="none" stroke="#C98B91" stroke-width="2.4" stroke-linecap="round"/>'];
  for (let i = 0; i < 9; i++) {
    const x = 20 + i * 40, y = 26;
    if (i < n) out.push(`<path transform="translate(${x} ${y})" d="M0-8 2.4-2.6 8-2.4 3.6 1.2 5 7 0 3.8-5 7-3.6 1.2-8-2.4-2.4-2.6Z" fill="#C49A4E"/>`);
    else out.push(`<g transform="translate(${x} ${y})" fill="none" stroke="#C98B91" stroke-width="2.2"><ellipse cx="-4" cy="0" rx="6" ry="5" fill="#FCF1EF"/><ellipse cx="4" cy="0" rx="6" ry="5" fill="#FCF1EF"/>${i === n ? '<circle r="12" stroke="rgba(201,139,145,.35)" stroke-width="3"/>' : ''}</g>`);
  }
  return `<svg viewBox="0 0 360 52" style="width:100%;height:auto;display:block;margin:10px 0 4px" aria-label="${n} de 9 nós desatados">${out.join('')}</svg>`;
}
const progressoNovena = (id, n) => NOV[id] && NOV[id].nos ? novelo(n) : beads(n);

/* ================= CAMADAS (telas cheias) ================= */
const stack = [];
const openSheet = (html, cls = '') => {
  Voz.stop();
  const el = document.createElement('div'); el.className = 'sheet ' + cls; el.innerHTML = `<div class="sheet-in">${html}</div>`;
  $layer.appendChild(el); stack.push(el); document.body.style.overflow = 'hidden';
  try { history.pushState({ s: stack.length }, ''); } catch(e) {}
  el.querySelectorAll('[data-close]').forEach(b => b.onclick = () => history.state && history.state.s ? history.back() : closeSheet());
  return el;
};
const closeSheet = () => { Voz.stop(); const el = stack.pop(); if (el) el.remove(); document.querySelectorAll('.dock').forEach(d => { if (!d.closest('.sheet')) d.remove(); }); if (!stack.length) { document.body.style.overflow = ''; render(); } };
window.addEventListener('popstate', () => { if (stack.length) closeSheet(); });
const sheetTop = (titulo, extra = '') => `<div class="sheet-top"><button class="iconbtn" data-close aria-label="Voltar">${I.back}</button><div class="ttl">${esc(titulo)}</div>${extra || '<span style="width:44px"></span>'}</div>`;
const modal = html => { const m = document.createElement('div'); m.className = 'modal'; m.innerHTML = `<div class="box">${html}</div>`; m.onclick = e => { if (e.target === m) m.remove(); }; document.body.appendChild(m); return m; };

/* ================= ACESSO ================= */
async function sha256(t) {
  if (window.crypto && crypto.subtle) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2,'0')).join(''); }
  return null;
}
function renderGate() {
  $app.innerHTML = `<div class="gate">
    <div class="halo"><img src="img/maria-gracas.jpg" alt="Nossa Senhora das Graças"></div>
    <div class="eyebrow">Bem-vinda</div>
    <h1>${esc(C.nomeApp)}</h1>
    <p>Digite o seu código de acesso para começar a caminhar com Maria todos os dias.</p>
    <form id="gf"><input id="gc" autocomplete="off" autocapitalize="characters" placeholder="SEU CÓDIGO" aria-label="Código de acesso">
    <div class="err" id="ge"></div><button class="btn btn-gold btn-block">Entrar</button></form></div>`;
  document.getElementById('gf').onsubmit = async e => {
    e.preventDefault();
    const code = document.getElementById('gc').value.trim().toUpperCase().replace(/\s+/g,'');
    if (!code) return;
    const h = await sha256(code);
    const ok = h ? C.codigos.find(c => c.hash === h) : null;
    if (!h) { document.getElementById('ge').textContent = 'Abra o app pelo endereço seguro (https) para validar o código.'; return; }
    if (!ok) { document.getElementById('ge').textContent = 'Código não encontrado. Confira e tente de novo.'; return; }
    S.unlocked = h; S.quem = ok.quem; save(); render();
  };
}
function renderNome() {
  $app.innerHTML = `<div class="gate">
    <div class="halo"><img src="img/maria-gracas.jpg" alt=""></div>
    <h1>Como podemos te chamar?</h1><p>Maria vai te cumprimentar pelo nome todos os dias.</p>
    <form id="nf"><input id="nn" style="text-transform:none;letter-spacing:0" placeholder="Seu nome" maxlength="30" aria-label="Seu nome">
    <div class="err"></div><button class="btn btn-gold btn-block">Começar</button></form></div>`;
  document.getElementById('nf').onsubmit = e => { e.preventDefault(); const n = document.getElementById('nn').value.trim(); if (!n) return; S.nome = n; save(); location.hash = 'hoje'; render(); };
}

/* ================= TELAS ================= */
const TABS = [['hoje','Hoje',I.hoje],['rezar','Rezar',I.rezar],['intencoes','Intenções',I.cad],['dias','Dias',I.cal]];
const tabAtual = () => { const h = location.hash.slice(1); return TABS.some(t => t[0] === h) ? h : 'hoje'; };

function shell(inner) {
  const t = tabAtual();
  $app.innerHTML = `<header class="topbar"><div class="brand"><img src="icons/icon-192.png" alt="">${esc(C.nomeApp)}</div><span class="sp"></span><button class="iconbtn" id="cfg" aria-label="Ajustes">${I.gear}</button></header>
  <main class="view">${inner}</main>
  <nav class="tabbar"><div class="in">${TABS.map(([id,l,ic]) => `<button data-tab="${id}" class="${id===t?'on':''}">${ic}${l}</button>`).join('')}</div></nav>`;
  $app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { location.hash = b.dataset.tab; });
  document.getElementById('cfg').onclick = openAjustes;
}

function render() {
  if (S.unlocked && !C.codigos.some(c => c.hash === S.unlocked)) { S.unlocked = null; save(); }
  if (!S.unlocked) return renderGate();
  if (!S.nome) return renderNome();
  if (stack.length) return;
  const t = tabAtual();
  if (t === 'hoje') return carregarDev().then(renderHoje);
  if (t === 'rezar') return renderRezar();
  if (t === 'intencoes') return renderIntencoes();
  if (t === 'dias') return carregarDev().then(renderDias);
}
window.addEventListener('hashchange', () => { if (!stack.length) render(); window.scrollTo(0,0); });

/* ---------- HOJE ---------- */
function novenaAtiva() { for (const id in S.novenas) { const n = S.novenas[id]; if (n && n.done.length < 9) return [id, n]; } return null; }
function renderHoje() {
  const k = hoje(), d = devDe(k), feito = S.log[k] && S.log[k].dev;
  const seq = sequencia(), mset = MIS[MISTERIO_DO_DIA[new Date().getDay()]];
  const dots = [...Array(7)].map((_, i) => { const kk = addDays(k, i - 6); const dd = fromKey(kk); return `<span class="${rezouDia(kk)?'on':''} ${kk===k?'today':''}">${'DSTQQSS'[dd.getDay()]}</span>`; }).join('');
  const na = novenaAtiva();
  const festa = FESTAS[k.slice(5)];
  shell(`
  <div class="hello"><div class="eyebrow">${esc(dataLonga(k))}${festa ? ' · ' + esc(festa) : ''}</div><h1>${saudacao()}, ${esc(S.nome)}</h1><p>Maria caminha com você hoje.</p></div>
  <article class="card hero"><div class="pic"><img src="img/maria-gracas.jpg" alt="Nossa Senhora das Graças">${feito ? '<span class="badge">✓ Rezado hoje</span>' : ''}</div>
    <div class="txt"><div class="eyebrow">Devocional do dia</div><h2>${esc(d.t)}</h2><p class="verse">${esc(d.v)}</p>
    <button class="btn btn-navy btn-block" id="ler">${feito ? 'Ler de novo' : 'Rezar o devocional'}</button></div></article>
  <div class="card" id="evg"></div>
  ${['05-03','09-14'].includes(k.slice(5)) ? `<div class="card navycard"><div class="eyebrow">Hoje · ${esc(FESTAS[k.slice(5)])}</div><h3>Devoção dos Mil Jesus</h3><p>20 voltas de 50 contas: mil vezes o nome de Jesus, unida à Santa Cruz.</p><button class="btn btn-gold btn-block" id="milh">Começar os Mil Jesus</button></div>` : ''}
  <div class="card"><div class="streak"><div class="flame">${I.flame}</div><div><b>${seq} ${seq===1?'dia seguido':'dias seguidos'}</b><span class="muted small">${seq ? 'Sua vela continua acesa.' : 'Acenda sua vela rezando hoje.'}</span></div></div><div class="dots">${dots}</div></div>
  <div class="card navycard"><div class="eyebrow">Terço de hoje · Mistérios ${esc(mset.nome)}</div><h3>${esc(mset.lista[0][0])}</h3><p>e mais quatro mistérios, com áudio conta a conta.</p><button class="btn btn-gold btn-block" id="terco">${I.play} Rezar o terço</button></div>
  ${na ? `<button class="card mini" id="nov" style="display:block;width:100%;text-align:left"><div class="row" style="justify-content:space-between"><span class="eyebrow">Em andamento</span><span class="small muted">Dia ${na[1].done.length+1} de 9</span></div><h3 style="font-size:1.35em;margin-top:4px">${esc(NOV[na[0]].titulo)}</h3>${progressoNovena(na[0], na[1].done.length)}${na[1].pedido ? `<div class="small muted">${NOV[na[0]].nos ? 'Seu nó' : 'Seu pedido'}: “${esc(na[1].pedido)}”</div>` : ''}</button>` : ''}
  <h2 class="sec">Orações de cada momento</h2>
  <div class="list">${ORD.map(o => `<button class="mini" data-or="${o.id}"><span class="ic">${o.letra}</span><span class="t"><b>${esc(o.titulo)}</b><span>com áudio · ${esc(o.sub)}</span></span><span class="chev">${I.next}</span></button>`).join('')}</div>
  ${!S.avisoInstalar && !matchMedia('(display-mode: standalone)').matches ? `<div class="card" id="inst"><b style="color:var(--navy)">Coloque o app na tela inicial</b><p class="small muted" style="margin:4px 0 10px">Assim ele abre como um aplicativo, até sem internet.</p><div class="row"><button class="btn btn-ghost" id="instc">Agora não</button><button class="btn btn-navy" id="instv">Como fazer</button></div></div>` : ''}
  `);
  document.getElementById('ler').onclick = () => openDevocional(k);
  preencherEvangelho(document.getElementById('evg'), k);
  const mh = document.getElementById('milh'); if (mh) mh.onclick = openMilJesus;
  document.getElementById('terco').onclick = () => openTerco();
  if (na) document.getElementById('nov').onclick = () => openNovena(na[0]);
  $app.querySelectorAll('[data-or]').forEach(b => b.onclick = () => openOracao(b.dataset.or));
  const ic = document.getElementById('instc'); if (ic) { ic.onclick = () => { S.avisoInstalar = true; save(); document.getElementById('inst').remove(); }; document.getElementById('instv').onclick = instalar; }
}
const beads = n => `<div class="beads">${[...Array(9)].map((_, i) => `${i ? '<i></i>' : ''}<b class="${i < n ? 'done' : i === n ? 'cur' : ''}">${i+1}</b>`).join('')}</div>`;

/* ---------- DEVOCIONAL ---------- */
function openDevocional(k) {
  carregarDev().then(() => {
    const d = devDe(k), festa = FESTAS[k.slice(5)], fut = k > hoje();
    const feito = S.log[k] && S.log[k].dev;
    const el = openSheet(`${sheetTop('Devocional', `<button class="iconbtn" id="dn" aria-label="Próximo dia">${I.next}</button>`)}
      <div class="eyebrow">${esc(dataLonga(k))}${festa ? ' · ' + esc(festa) : ''}</div>
      <h1>${esc(d.t)}</h1>
      <div class="verse-box">${esc(d.v)}<small>${esc(d.c)}</small></div>
      <div class="reading"><p>${esc(d.r)}</p></div>
      <div class="pray-box"><span class="eyebrow">Oração</span><p>${esc(d.o)}</p></div>
      <p class="small muted" style="text-align:center">Reze também uma Ave-Maria.</p>
      <div class="card" id="evd"></div>
      <p class="small muted" style="margin-top:18px">Fonte: meditação escrita para o Devocional com Maria a partir do calendário litúrgico${festa ? ' (' + esc(festa) + ')' : ''} e da passagem bíblica indicada (${esc(d.c)}).</p>`);
    const dock = document.createElement('div'); dock.className = 'dock';
    dock.innerHTML = `<div class="in">${playBtn('Ouvir')}${fut ? '' : `<button class="btn ${feito ? 'btn-ghost' : 'btn-navy'}" id="dz">${feito ? I.check + ' Rezado' : 'Rezei'}</button>`}</div>`;
    el.appendChild(dock);
    bindPlay(dock, () => `${d.t}. ${d.v}. ${d.r} Oração: ${d.o} Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.`);
    const dz = dock.querySelector('#dz'); if (dz && !feito) dz.onclick = () => { marcar('dev', k); dz.className = 'btn btn-ghost'; dz.innerHTML = I.check + ' Rezado'; dz.onclick = null; toast('Que Maria abençoe o seu dia.'); };
    el.querySelector('#dn').onclick = () => { closeSheetSilent(); openDevocional(addDays(k, 1)); };
    preencherEvangelho(el.querySelector('#evd'), k);
  });
}
const closeSheetSilent = () => { Voz.stop(); const el = stack.pop(); if (el) el.remove(); try { history.replaceState(null, ''); } catch(e) {} };

/* ---------- REZAR ---------- */
function renderRezar() {
  const mset = MIS[MISTERIO_DO_DIA[new Date().getDay()]];
  shell(`
  <div class="hello"><div class="eyebrow">Rezar com Maria</div><h1>Orações</h1><p>Escolha como quer rezar agora.</p></div>
  <div class="card navycard"><div class="eyebrow">Terço guiado com áudio</div><h3>Mistérios ${esc(mset.nome)}</h3><p>O terço de hoje, com contador de contas e leitura em voz.</p><button class="btn btn-gold btn-block" id="terco">${I.play} Rezar o terço · 20 min</button></div>
  <h2 class="sec">Novenas</h2>
  ${Object.values(NOV).map(n => { const p = S.novenas[n.id]; const k = p ? p.done.length : 0; return `<button class="card mini" data-nov="${n.id}" style="width:100%;display:block;text-align:left">
    <div class="row" style="justify-content:space-between"><span class="eyebrow">${p ? (k >= 9 ? 'Concluída' : 'Em andamento') : '9 dias'}</span>${p && k < 9 ? `<span class="small muted">Dia ${k+1} de 9</span>` : ''}</div>
    <h3 style="font-size:1.35em;margin-top:4px">${esc(n.titulo)}</h3>${p ? progressoNovena(n.id, k) : (n.nos ? novelo(0) : `<p class="small muted" style="margin:6px 0 0">${esc(n.epoca)}</p>`)}</button>`; }).join('')}
  <h2 class="sec">Devoção à Santa Cruz</h2>
  <button class="card mini" id="mil" style="width:100%;display:block;text-align:left"><div class="row" style="justify-content:space-between"><span class="eyebrow">3 de maio · 14 de setembro</span>${S.mil && S.mil.total ? `<span class="small muted">${S.mil.total} de 1000</span>` : ''}</div><h3 style="font-size:1.35em;margin-top:4px">Devoção dos Mil Jesus</h3><p class="small muted" style="margin:6px 0 0">20 voltas de 50 contas com contador. Pode ser rezada também em outros dias.</p></button>
  <h2 class="sec">Orações com áudio</h2>
  <div class="list">${ORD.map(o => `<button class="mini" data-or="${o.id}"><span class="ic">${o.letra}</span><span class="t"><b>${esc(o.titulo)}</b><span>${esc(o.sub)}</span></span><span class="chev">${I.next}</span></button>`).join('')}</div>
  <h2 class="sec">Orações do terço</h2>
  <div class="list">${[['painosso','Pai-Nosso'],['avemaria','Ave-Maria'],['gloria','Glória'],['credo','Creio'],['salverainha','Salve-Rainha'],['omeujesus','Ó meu Jesus']].map(([k,t]) => `<button class="mini" data-base="${k}"><span class="ic">${t[0]}</span><span class="t"><b>${t}</b></span><span class="chev">${I.next}</span></button>`).join('')}</div>`);
  document.getElementById('terco').onclick = () => openTerco();
  $app.querySelectorAll('[data-nov]').forEach(b => b.onclick = () => openNovena(b.dataset.nov));
  document.getElementById('mil').onclick = openMilJesus;
  $app.querySelectorAll('[data-or]').forEach(b => b.onclick = () => openOracao(b.dataset.or));
  $app.querySelectorAll('[data-base]').forEach(b => b.onclick = () => openTexto(b.querySelector('b').textContent, O[b.dataset.base], 'terco-' + b.dataset.base));
}

/* ---------- ORAÇÃO ---------- */
function openOracao(id) {
  const o = ORD.find(x => x.id === id);
  const el = openSheet(`${sheetTop('Oração')}<div class="eyebrow">${esc(o.sub)}</div><h1>${esc(o.titulo)}</h1><div class="card" style="padding:22px"><p class="prayer-text" style="margin:0">${esc(o.texto)}</p></div>`);
  const dock = document.createElement('div'); dock.className = 'dock';
  dock.innerHTML = `<div class="in">${playBtn('Ouvir a oração','btn btn-gold')}<button class="btn btn-navy" id="ok">Rezei</button></div>`;
  el.appendChild(dock);
  bindPlay(dock, () => o.texto, { key: 'oracao-' + o.id });
  dock.querySelector('#ok').onclick = () => { marcar('or'); toast('Oração registrada no seu calendário.'); history.back(); };
}
function openTexto(titulo, texto, key) {
  const el = openSheet(`${sheetTop('Oração')}<h1>${esc(titulo)}</h1><div class="card" style="padding:22px"><p class="prayer-text" style="margin:0">${esc(texto)}</p></div>`);
  const dock = document.createElement('div'); dock.className = 'dock'; dock.innerHTML = `<div class="in">${playBtn('Ouvir','btn btn-gold')}</div>`; el.appendChild(dock);
  bindPlay(dock, () => texto, { key });
}

/* ---------- TERÇO ---------- */
function passosTerco(setId) {
  const m = MIS[setId], P = [];
  P.push({ k:'sinal', t:'Sinal da Cruz', x:O.sinal, m:-1 });
  P.push({ k:'oferecimento', t:'Oferecimento', x:O.oferecimento, m:-1 });
  P.push({ k:'credo', t:'Creio', x:O.credo, m:-1 });
  P.push({ k:'painosso', t:'Pai-Nosso', x:O.painosso, m:-1 });
  ['pela fé','pela esperança','pela caridade'].forEach((v, i) => P.push({ k:'avemaria', t:'Ave-Maria', sub:`${i+1} de 3 · ${v}`, x:O.avemaria, m:-1, intro:i+1 }));
  P.push({ k:'gloria', t:'Glória', x:O.gloria, m:-1 });
  m.lista.forEach(([tit, med], mi) => {
    P.push({ k:'misterio', t:tit, med, x:`No ${ORDINAL[mi]} mistério ${m.nome.toLowerCase()}, contemplamos: ${tit}. ${med}`, m:mi, mis:true });
    P.push({ k:'painosso', t:'Pai-Nosso', x:O.painosso, m:mi, bead:0 });
    for (let a = 1; a <= 10; a++) P.push({ k:'avemaria', t:'Ave-Maria', x:O.avemaria, m:mi, bead:a });
    P.push({ k:'gloria', t:'Glória', x:O.gloria, m:mi, bead:11 });
    P.push({ k:'omeujesus', t:'Ó meu Jesus', x:O.omeujesus, m:mi, bead:11 });
  });
  P.push({ k:'agradecimento', t:'Agradecimento', x:O.agradecimento, m:5 });
  P.push({ k:'salverainha', t:'Salve-Rainha', x:O.salverainha, m:5, fim:true });
  return P;
}
function ringSVG(mi, bead) {
  const N = 55, R = 46, out = [];
  for (let i = 0; i < N; i++) {
    const dec = Math.floor(i / 11), pos = i % 11, ang = (i / N) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + R * Math.cos(ang), y = 50 + R * Math.sin(ang);
    const big = pos === 0;
    let done = false, cur = false;
    if (mi === 5) done = true;
    else if (mi >= 0) { if (dec < mi) done = true; else if (dec === mi) { const b = Math.min(bead, 10); if (pos < b) done = true; if (pos === b && bead <= 10) cur = true; if (bead === 11) done = true; } }
    out.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${big ? 2.6 : 1.7}" fill="${cur ? '#F7E2B0' : done ? '#C49A4E' : 'none'}" stroke="${done || cur ? '#E9D3A2' : 'rgba(255,255,255,.4)'}" stroke-width=".5"${cur ? ' style="filter:drop-shadow(0 0 2px #F2DEB0)"' : ''}/>`);
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${out.join('')}</svg>`;
}
function openTerco(setId) {
  setId = setId || MISTERIO_DO_DIA[new Date().getDay()];
  const hojeSet = MISTERIO_DO_DIA[new Date().getDay()];
  const P = passosTerco(setId); let i = 0, cont = false;
  const el = openSheet(`${sheetTop('Terço guiado')}<div class="tabs">${Object.entries(MIS).map(([id, m]) => `<button data-set="${id}" class="${id===setId?'on':''}">${m.nome}<small>${id===hojeSet?'HOJE':m.dias}</small></button>`).join('')}</div><div id="tz"></div>`, 'dark');
  const dock = document.createElement('div'); dock.className = 'dock dark';
  dock.innerHTML = `<div class="in"><button class="round" id="tp" aria-label="Anterior">${I.back}</button><button class="btn btn-gold" style="flex:1" id="tplay" data-label="Ouvir">${I.play}<span>Ouvir</span></button><button class="round" id="tn" aria-label="Próximo">${I.next}</button></div>`;
  el.appendChild(dock);
  const tz = el.querySelector('#tz'), bplay = dock.querySelector('#tplay');
  const draw = () => {
    const p = P[i], m = MIS[setId];
    let centro, topo;
    if (p.m >= 0 && p.m < 5) topo = `<div class="eyebrow">${p.m+1}º mistério ${esc(m.nome.toLowerCase().replace(/s$/,''))}</div><h2>${esc(m.lista[p.m][0])}</h2>`;
    else topo = `<div class="eyebrow">${p.m === 5 ? 'Encerramento' : 'Início do terço'}</div><h2>Mistérios ${esc(m.nome)}</h2>`;
    if (p.k === 'avemaria' && p.bead) centro = `<b>${p.bead}<small> de 10</small></b><span>Ave-Maria</span>`;
    else if (p.intro) centro = `<b>${p.intro}<small> de 3</small></b><span>Ave-Maria</span>`;
    else centro = `<b style="font-size:1.6em">${esc(p.t)}</b><span>passo ${i+1} de ${P.length}</span>`;
    tz.innerHTML = `<div class="myst">${topo}</div><div class="ring">${ringSVG(p.m, p.bead ?? -1)}<div class="c"><div>${centro}</div></div></div>
      <div class="tcard"><span class="eyebrow">${p.mis ? 'Contemplação' : esc(p.sub || (p.m >= 0 && p.m < 5 ? `${p.m+1}º mistério` : 'Oração'))}</span><h3>${esc(p.mis ? 'Anúncio do mistério' : p.t)}</h3>${p.mis ? `<p class="med">${esc(p.med)}</p>` : ''}<p>${esc(p.mis ? p.t : p.x)}</p></div>
      <label class="switch"><input type="checkbox" id="cont" ${cont ? 'checked' : ''}> Rezar seguido (avança sozinho)</label>`;
    tz.querySelector('#cont').onchange = e => { cont = e.target.checked; };
    dock.querySelector('#tn').innerHTML = p.fim ? I.check : I.next;
  };
  const falar = () => { const p = P[i]; Voz.speak(p.x, { btn: bplay, key: p.mis ? `terco-${setId}-${p.m+1}` : 'terco-' + p.k, onend: () => { if (cont && i < P.length - 1) { i++; draw(); falar(); } else if (cont && P[i].fim) concluir(); } }); };
  const concluir = () => { marcar('terco'); Voz.stop(); tz.innerHTML = `<div style="text-align:center;padding:40px 10px"><div class="flame" style="margin:0 auto 16px;width:76px;height:76px">${I.flame}</div><h2 style="color:#fff;font-size:2em">Terço concluído</h2><p style="color:#D6DAEC">Suas intenções foram entregues nas mãos de Maria. Ela intercede por você.</p><button class="btn btn-gold" data-close>Voltar</button></div>`; tz.querySelector('[data-close]').onclick = () => history.back(); dock.remove(); };
  bplay.onclick = () => { if (Voz.btn === bplay) return Voz.stop(); falar(); };
  dock.querySelector('#tn').onclick = () => { if (P[i].fim) return concluir(); i++; draw(); if (Voz.btn) falar(); };
  dock.querySelector('#tp').onclick = () => { if (i > 0) { i--; draw(); if (Voz.btn) falar(); } };
  el.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { closeSheetSilent(); dock.remove(); openTerco(b.dataset.set); });
  draw();
}

/* ---------- NOVENAS ---------- */
function openNovena(id) {
  const n = NOV[id], p = S.novenas[id];
  const k = p ? p.done.length : 0;
  const el = openSheet(`${sheetTop('Novena')}
    <div class="card hero" style="margin-top:0">${n.img ? `<div class="pic" style="height:220px;background:#E6E6E6"><img src="${n.img}" alt="${esc(n.curto)}" style="object-fit:contain;object-position:center"></div>` : ''}
    <div class="txt"><div class="eyebrow">9 dias</div><h2>${esc(n.titulo)}</h2><p class="small muted" style="margin:6px 0 0">${esc(n.epoca)}</p>${p || n.nos ? progressoNovena(id, k) : ''}${n.nos ? '<p class="small muted" style="margin:4px 0 0">A cada dia rezado, um nó do novelo se desata.</p>' : ''}</div></div>
    <label class="field"><span>${n.nos ? 'O meu nó (o que você entrega a Maria)' : 'Meu pedido nesta novena'}</span><input id="np" maxlength="80" placeholder="Ex.: a saúde do meu pai" value="${esc(p ? p.pedido : '')}"></label>
    <div id="nb"></div>
    <h2 class="sec">Os nove dias</h2>
    <div class="list">${n.dias.map((d, i) => `<button class="mini" data-dia="${i}"><span class="ic" style="${p && p.done.includes(i) ? 'background:var(--gold);color:#fff' : ''}">${p && p.done.includes(i) ? '✓' : i+1}</span><span class="t"><b>${esc(d[0])}</b><span>Dia ${i+1}${p && p.datas && p.datas[i] ? ' · rezado em ' + esc(dataCurta(p.datas[i])) : ''}</span></span><span class="chev">${I.next}</span></button>`).join('')}</div>`, 'rose');
  const nb = el.querySelector('#nb');
  const pedido = () => el.querySelector('#np').value.trim();
  if (!p) nb.innerHTML = `<button class="btn btn-navy btn-block" id="ini">Começar a novena</button>`;
  else if (k < 9) nb.innerHTML = `<button class="btn btn-navy btn-block" id="cont">Rezar o dia ${k+1}</button>`;
  else nb.innerHTML = `<div class="card grace" style="text-align:center"><b style="color:var(--navy)">Novena concluída!</b><p class="small muted" style="margin:4px 0 10px">Quando a graça chegar, registre no Caderno de intenções.</p><button class="btn btn-line" id="rec">Recomeçar a novena</button></div>`;
  el.querySelector('#np').onchange = () => { if (S.novenas[id]) { S.novenas[id].pedido = pedido(); save(); } };
  const ini = el.querySelector('#ini'); if (ini) ini.onclick = () => { S.novenas[id] = { pedido: pedido(), done: [], datas: {}, inicio: hoje() }; save(); closeSheetSilent(); openNovenaDia(id, 0); };
  const ct = el.querySelector('#cont'); if (ct) ct.onclick = () => { S.novenas[id].pedido = pedido(); save(); openNovenaDia(id, proximoDia(id)); };
  const rc = el.querySelector('#rec'); if (rc) rc.onclick = () => { S.novenas[id] = { pedido: pedido(), done: [], datas: {}, inicio: hoje() }; save(); closeSheetSilent(); openNovena(id); };
  el.querySelectorAll('[data-dia]').forEach(b => b.onclick = () => { if (!S.novenas[id]) { S.novenas[id] = { pedido: pedido(), done: [], datas: {}, inicio: hoje() }; save(); } openNovenaDia(id, +b.dataset.dia); });
}
const proximoDia = id => { const p = S.novenas[id]; for (let i = 0; i < 9; i++) if (!p.done.includes(i)) return i; return 8; };
function openNovenaDia(id, i) {
  const n = NOV[id], d = n.dias[i], p = S.novenas[id];
  const feito = p.done.includes(i);
  if (n.nos) return openDesatadoraDia(id, i);
  const el = openSheet(`${sheetTop(n.curto)}${beads(p.done.length)}
    <div class="eyebrow">Dia ${i+1} de 9</div><h1>${esc(d[0])}</h1>
    ${p.pedido ? `<div class="pray-box" style="background:#F9E1E0"><span class="eyebrow" style="color:var(--rose2)">O meu pedido</span><p style="font-style:italic">“${esc(p.pedido)}”</p></div>` : ''}
    <div class="step"><span class="n">1</span><div><h3>Sinal da Cruz</h3><p>${esc(O.sinal)}</p></div></div>
    <div class="step"><span class="n">2</span><div><h3>Meditação do dia</h3><p><i>${esc(d[1])}</i> — ${esc(d[2])}</p></div></div>
    <div class="step"><span class="n">3</span><div><h3>Oração da novena</h3><p>${esc(n.oracao)}</p></div></div>
    <div class="step"><span class="n">4</span><div><h3>Pai-Nosso, 3 Ave-Marias e Glória</h3><p>Reze pedindo a graça desta novena.</p></div></div>
    <div class="step"><span class="n">5</span><div><h3>Jaculatória (3 vezes)</h3><p>${esc(O.jaculatoria)}</p></div></div>`, 'rose');
  const dock = document.createElement('div'); dock.className = 'dock';
  dock.innerHTML = `<div class="in">${playBtn('Ouvir o dia ' + (i+1))}<button class="btn ${feito ? 'btn-ghost' : 'btn-navy'}" id="cz">${feito ? I.check + ' Feito' : 'Concluir dia ' + (i+1)}</button></div>`;
  el.appendChild(dock);
  const txt = `Dia ${i+1}. ${d[0]}. ${O.sinal} ${d[2]} ${n.oracao} ${O.painosso} ${O.avemaria} ${O.avemaria} ${O.avemaria} ${O.gloria} ${O.jaculatoria} ${O.jaculatoria} ${O.jaculatoria}`;
  bindPlay(dock, () => txt, { key: `novena-${id}-${i+1}` });
  if (!feito) dock.querySelector('#cz').onclick = () => concluirNovenaDia(id, i);
}

function concluirNovenaDia(id, i) {
  const p = S.novenas[id];
  p.done.push(i); p.datas = p.datas || {}; p.datas[i] = hoje(); save(); marcar('nov');
  toast(p.done.length >= 9 ? (NOV[id].nos ? 'Novena concluída! Seu nó está nas mãos de Maria.' : 'Novena concluída! Maria guarda o seu pedido.') : (NOV[id].nos ? `Um nó desatado. Até amanhã!` : `Dia ${i+1} concluído. Até amanhã!`));
  closeSheetSilent(); if (stack.length) closeSheetSilent(); openNovena(id);
}
function openDesatadoraDia(id, i) {
  const n = NOV[id], d = n.dias[i], p = S.novenas[id], feito = p.done.includes(i);
  const el = openSheet(`${sheetTop('Desatadora dos Nós')}${novelo(p.done.length)}
    <div class="eyebrow">Dia ${i+1} de 9</div><h1>${esc(d[0])}</h1>
    ${p.pedido ? `<div class="pray-box" style="background:#F9E1E0"><span class="eyebrow" style="color:var(--rose2)">O meu nó</span><p style="font-style:italic">“${esc(p.pedido)}”</p></div>` : ''}
    <div class="step"><span class="n">1</span><div><h3>Sinal da Cruz</h3><p>${esc(O.sinal)}</p></div></div>
    <div class="step"><span class="n">2</span><div><h3>Ato de Contrição</h3><p>${esc(O.contricao)}</p></div></div>
    <div class="step"><span class="n">3</span><div><h3>As três primeiras dezenas do terço</h3><p>Reze o Creio, o Pai-Nosso, as três Ave-Marias iniciais e as três primeiras dezenas.</p><button class="btn btn-line" style="margin-top:10px" id="t1">Abrir o terço guiado</button></div></div>
    <div class="step"><span class="n">4</span><div><h3>Meditação do dia</h3><p><i>${esc(d[1])}</i> — ${esc(d[2])}</p></div></div>
    <div class="step"><span class="n">5</span><div><h3>As duas últimas dezenas</h3><p>Continue o terço com a quarta e a quinta dezenas e a Salve-Rainha.</p></div></div>
    <div class="step"><span class="n">6</span><div><h3>Oração a Nossa Senhora Desatadora dos Nós</h3><p>${esc(n.oracao)}</p></div></div>
    <div class="step"><span class="n">7</span><div><h3>Jaculatória</h3><p>${esc(O.jacDesatadora)}</p></div></div>`, 'rose');
  const dock = document.createElement('div'); dock.className = 'dock';
  dock.innerHTML = `<div class="in">${playBtn('Ouvir o dia ' + (i+1))}<button class="btn ${feito ? 'btn-ghost' : 'btn-navy'}" id="cz">${feito ? I.check + ' Desatado' : 'Desatar o nó ' + (i+1)}</button></div>`;
  el.appendChild(dock);
  bindPlay(dock, () => `Dia ${i+1}. ${d[0]}. ${O.sinal} ${O.contricao} ${d[2]} ${n.oracao} ${O.jacDesatadora}`, { key: `novena-${id}-${i+1}` });
  el.querySelector('#t1').onclick = () => openTerco();
  if (!feito) dock.querySelector('#cz').onclick = () => concluirNovenaDia(id, i);
}

/* ---------- MIL JESUS ---------- */
function milRing(conta, big) {
  const out = [];
  for (let i = 0; i < 55; i++) {
    const dec = Math.floor(i / 11), pos = i % 11, ang = (i / 55) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + 46 * Math.cos(ang), y = 50 + 46 * Math.sin(ang);
    const idx = pos === 0 ? null : dec * 10 + pos;
    let fill = 'none', st = 'rgba(255,255,255,.4)';
    if (pos === 0) { const passou = conta > dec * 10 || (conta === dec * 10 && !big); const cur = big && conta === dec * 10; fill = cur ? '#F7E2B0' : passou ? '#C49A4E' : 'none'; st = passou || cur ? '#E9D3A2' : st; }
    else if (idx <= conta) { fill = idx === conta && !big ? '#F7E2B0' : '#C49A4E'; st = '#E9D3A2'; }
    out.push(`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${pos === 0 ? 2.8 : 1.7}" fill="${fill}" stroke="${st}" stroke-width=".5"/>`);
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${out.join('')}</svg>`;
}
function openMilJesus() {
  if (!S.mil || S.mil.fim) S.mil = { volta: 1, conta: 0, big: true, total: 0, inicio: hoje(), intencao: (S.mil && S.mil.intencao) || '', iniciado: false };
  const M = S.mil;
  const el = openSheet(`${sheetTop('Mil Jesus')}<div id="mz"></div>`, 'dark');
  const mz = el.querySelector('#mz');
  let voz = false;
  const intro = () => {
    mz.innerHTML = `<div class="eyebrow" style="color:var(--gold2)">3 de maio · 14 de setembro</div><h1>Devoção dos Mil Jesus</h1>
      <p style="color:#D6DAEC">Vinte voltas de um terço de 50 contas: em cada conta pequena diz-se <b style="color:#fff">“Jesus!”</b>, somando mil invocações do Santo Nome. Nas contas maiores reza-se a jaculatória da Santa Cruz.</p>
      <div class="tcard"><span class="eyebrow">Para começar</span><h3>Orações iniciais</h3>
      <p class="med">Sinal da Cruz, Creio, Pai-Nosso e três Ave-Marias, apresentando as intenções.</p>
      <label class="field"><span>Minhas intenções (opcional)</span><input id="mi" maxlength="80" value="${esc(M.intencao)}" placeholder="Ex.: pela minha família"></label>
      <div class="row">${playBtn('Ouvir as orações iniciais','btn btn-line')}</div></div>
      <div class="tcard" style="margin-top:12px"><span class="eyebrow">Jaculatória das contas maiores</span><p>${esc(O.jacCruz)}</p></div>
      <button class="btn btn-gold btn-block" style="margin-top:18px" id="mgo">${M.iniciado ? `Continuar · volta ${M.volta} de 20` : 'Começar a contar'}</button>
      ${M.iniciado ? '<button class="btn btn-block" style="color:#D6DAEC;margin-top:6px" id="mre">Recomeçar do zero</button>' : ''}`;
    mz.querySelector('#mi').onchange = e => { M.intencao = e.target.value.trim(); save(); };
    bindPlay(mz, () => `${O.sinal} ${O.credo} ${O.painosso} ${O.avemaria} ${O.avemaria} ${O.avemaria} ${O.milOferecimento}`);
    mz.querySelector('#mgo').onclick = () => { M.iniciado = true; save(); Voz.stop(); contador(); };
    const re = mz.querySelector('#mre'); if (re) re.onclick = () => { Object.assign(M, { volta: 1, conta: 0, big: true, total: 0, iniciado: false }); save(); intro(); };
  };
  const contador = () => {
    const dez = Math.floor(M.conta / 10) + (M.big ? 1 : 0);
    mz.innerHTML = `<div class="myst"><div class="eyebrow">Volta ${M.volta} de 20</div><h2>${M.big ? 'Conta maior' : 'Santo Nome de Jesus'}</h2></div>
      <div class="ring">${milRing(M.conta, M.big)}<div class="c"><div>${M.big ? `<b style="font-size:1.5em">Cruz</b><span>jaculatória ${dez} de 5</span>` : `<b>${M.conta}<small> de 50</small></b><span>Jesus!</span>`}</div></div></div>
      <div class="tcard" style="text-align:center">${M.big ? `<span class="eyebrow">Conta maior</span><p style="font-family:var(--serif);font-size:1.2em;color:var(--navy)">${esc(O.jacCruz)}</p>` : `<span class="eyebrow">Toque a cada invocação</span><p style="font-family:var(--serif);font-size:2em;color:var(--navy);margin:4px 0">Jesus!</p>`}</div>
      <button class="btn btn-gold btn-block" style="min-height:64px;font-size:1.15em;margin-top:14px" id="mt">${M.big ? 'Rezei a jaculatória' : 'Jesus!'}</button>
      <div class="row" style="justify-content:space-between;margin-top:12px;color:#D6DAEC;font-size:.85em"><span>${M.total} de 1000</span><label class="switch" style="margin:0"><input type="checkbox" id="mv" ${voz ? 'checked' : ''}> voz</label><button style="color:#D6DAEC;min-height:40px" id="mu">Desfazer</button></div>`;
    mz.querySelector('#mv').onchange = e => { voz = e.target.checked; };
    mz.querySelector('#mt').onclick = tocar;
    mz.querySelector('#mu').onclick = desfazer;
  };
  const tocar = () => {
    hist.push({ volta: M.volta, conta: M.conta, big: M.big, total: M.total }); if (hist.length > 60) hist.shift();
    try { navigator.vibrate && navigator.vibrate(12); } catch(e) {}
    if (M.big) { M.big = false; if (voz) Voz.speak(O.jacCruz); }
    else {
      M.conta++; M.total++; if (voz) Voz.speak('Jesus');
      if (M.conta % 10 === 0 && M.conta < 50) M.big = true;
      if (M.conta >= 50) {
        if (M.volta >= 20) { M.fim = true; save(); marcar('mil'); return fim(); }
        M.volta++; M.conta = 0; M.big = true; toast(`Volta ${M.volta - 1} concluída!`);
      }
    }
    save(); contador();
  };
  const hist = [];
  const desfazer = () => { const h = hist.pop(); if (!h) return; Object.assign(M, h); save(); contador(); };
  const fim = () => { Voz.stop(); mz.innerHTML = `<div style="text-align:center;padding:40px 10px"><div class="flame" style="margin:0 auto 16px;width:76px;height:76px">${I.flame}</div><h2 style="color:#fff;font-size:2em">Mil vezes Jesus!</h2><p style="color:#D6DAEC">Devoção concluída. Que a Santa Cruz seja sua força e proteção.</p><button class="btn btn-gold" data-close>Voltar</button></div>`; mz.querySelector('[data-close]').onclick = () => history.back(); };
  M.iniciado ? contador() : intro();
}

/* ---------- INTENÇÕES ---------- */
const CATS = ['Saúde','Família','Filhos','Trabalho','Finanças','Paz','Outro'];
function renderIntencoes() {
  const ativos = S.intents.filter(x => !x.graca), gracas = S.intents.filter(x => x.graca);
  const k = hoje();
  shell(`
  <div class="hello"><div class="eyebrow">Caderno de intenções</div><h1>Rezando por</h1><p>Seus pedidos guardados e as graças alcançadas.</p></div>
  <button class="btn btn-gold btn-block" id="add" style="margin-top:16px">${I.plus} Novo pedido</button>
  ${ativos.length ? ativos.map(x => `<div class="card intent"><h3>${esc(x.texto)}</h3><div class="meta">${x.para ? 'Por ' + esc(x.para) + ' · ' : ''}${esc(x.cat)} · desde ${esc(dataCurta(x.criado))} · rezada ${x.rezadas} ${x.rezadas===1?'vez':'vezes'}</div>
    <div class="acts"><button class="btn ${x.ultima===k?'btn-ghost':'btn-navy'}" data-rz="${x.id}">${x.ultima===k ? I.check + ' Rezei hoje' : 'Rezar hoje'}</button><button class="btn btn-line" data-gr="${x.id}">${I.star} Graça alcançada</button></div>
    <div class="rm"><span></span><button data-rm="${x.id}">Remover</button></div></div>`).join('')
  : `<div class="card empty">${I.cad}<p>Nenhum pedido ainda.<br>Anote aqui por quem e pelo que você reza.</p></div>`}
  <h2 class="sec">Graças alcançadas</h2>
  ${gracas.length ? gracas.map(x => `<div class="card intent grace"><h3>${esc(x.texto)}</h3><div class="meta">Graça alcançada em ${esc(dataCurta(x.graca))} · rezada ${x.rezadas} ${x.rezadas===1?'vez':'vezes'}${x.para ? ' · por ' + esc(x.para) : ''}</div><div class="rm"><button data-un="${x.id}">Voltar para pedidos</button><button data-rm="${x.id}">Remover</button></div></div>`).join('')
  : `<div class="card empty small">Quando uma graça chegar, toque em “Graça alcançada” e ela aparecerá aqui como testemunho do amor de Deus.</div>`}
  <p class="small muted" style="text-align:center;margin-top:18px">Suas intenções ficam guardadas só neste celular. Quando você reza o devocional ou o terço, cada intenção é rezada junto.</p>`);
  const find = id => S.intents.find(x => x.id === id);
  document.getElementById('add').onclick = novaIntencao;
  $app.querySelectorAll('[data-rz]').forEach(b => b.onclick = () => { const x = find(b.dataset.rz); if (x.ultima === k) return; x.rezadas++; x.ultima = k; marcar('int'); save(); renderIntencoes(); toast('Pedido entregue a Maria.'); });
  $app.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => { const x = find(b.dataset.gr); x.graca = k; save(); renderIntencoes(); toast('Graças a Deus! Registrado com alegria.'); });
  $app.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { find(b.dataset.un).graca = null; save(); renderIntencoes(); });
  $app.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
    const m = modal(`<h2>Remover este pedido?</h2><p class="muted">Ele sairá do seu caderno.</p><div class="row"><button class="btn btn-ghost" id="mn">Cancelar</button><button class="btn btn-navy" id="my">Remover</button></div>`);
    m.querySelector('#mn').onclick = () => m.remove(); m.querySelector('#my').onclick = () => { S.intents = S.intents.filter(x => x.id !== b.dataset.rm); save(); m.remove(); renderIntencoes(); };
  });
}
function novaIntencao() {
  let cat = 'Saúde';
  const m = modal(`<h2>Novo pedido</h2>
    <label class="field"><span>Pelo que você quer rezar?</span><input id="it" maxlength="90" placeholder="Ex.: pela cirurgia da minha mãe"></label>
    <label class="field"><span>Por quem? (opcional)</span><input id="ip" maxlength="40" placeholder="Ex.: minha mãe Lúcia"></label>
    <div class="field"><span>Tipo</span><div class="chips">${CATS.map(c => `<button data-c="${c}" class="${c===cat?'on':''}">${c}</button>`).join('')}</div></div>
    <div class="row" style="margin-top:16px"><button class="btn btn-ghost" id="mn">Cancelar</button><button class="btn btn-navy" id="my">Guardar</button></div>`);
  m.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; m.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); });
  m.querySelector('#mn').onclick = () => m.remove();
  m.querySelector('#my').onclick = () => { const t = m.querySelector('#it').value.trim(); if (!t) return m.querySelector('#it').focus(); S.intents.unshift({ id: Date.now().toString(36), texto: t, para: m.querySelector('#ip').value.trim(), cat, criado: hoje(), rezadas: 0, ultima: null, graca: null }); save(); m.remove(); renderIntencoes(); };
  setTimeout(() => m.querySelector('#it').focus(), 50);
}

/* ---------- CALENDÁRIO ---------- */
let calY = new Date().getFullYear(), calM = new Date().getMonth();
function renderDias() {
  const k = hoje(), first = new Date(calY, calM, 1), nd = new Date(calY, calM + 1, 0).getDate();
  const cells = []; for (let i = 0; i < first.getDay(); i++) cells.push('<span></span>');
  let mesDias = 0, terc = 0, devs = 0, novs = 0;
  for (let d = 1; d <= nd; d++) {
    const kk = `${calY}-${pad(calM+1)}-${pad(d)}`, on = rezouDia(kk), e = S.log[kk] || {};
    if (on) mesDias++; terc += e.terco || 0; devs += e.dev ? 1 : 0; novs += e.nov || 0;
    cells.push(`<button data-d="${kk}" class="${on?'on':''} ${kk===k?'today':''} ${kk>k?'fut':''} ${FESTAS[kk.slice(5)]?'feast':''}" aria-label="${d}${on?', rezado':''}">${d}</button>`);
  }
  const ano = Object.keys(S.log).filter(x => x.startsWith(String(calY)) && rezouDia(x)).length;
  const festasMes = Object.entries(FESTAS).filter(([md]) => +md.slice(0,2) === calM + 1);
  shell(`
  <div class="hello"><div class="eyebrow">Calendário de oração</div><h1>Dias rezados</h1><p>Cada dia dourado é um encontro com Maria.</p></div>
  <div class="stats"><div class="stat"><b>${sequencia()}</b><span>dias seguidos</span></div><div class="stat"><b>${maiorSeq()}</b><span>maior sequência</span></div><div class="stat"><b>${ano}</b><span>dias em ${calY}</span></div></div>
  <div class="card"><div class="cal-head"><button class="iconbtn" id="pm" aria-label="Mês anterior">${I.back}</button><h2>${MESES[calM]} ${calY}</h2><button class="iconbtn" id="nm" aria-label="Próximo mês">${I.next}</button></div>
  <div class="cal">${['D','S','T','Q','Q','S','S'].map(w => `<span class="wd">${w}</span>`).join('')}${cells.join('')}</div>
  <div class="legend"><span><i></i>dia rezado</span><span><i class="f"></i>festa de Maria</span></div></div>
  <div class="card"><b style="color:var(--navy)">Neste mês</b><p class="small muted" style="margin:6px 0 0">${mesDias} ${mesDias===1?'dia':'dias'} de oração · ${devs} devocionais · ${terc} ${terc===1?'terço':'terços'} · ${novs} dias de novena</p></div>
  ${festasMes.length ? `<h2 class="sec">Festas de Maria em ${MESES[calM]}</h2><div class="list">${festasMes.map(([md, n]) => `<button class="mini" data-d="${calY}-${md}"><span class="ic">${+md.slice(3)}</span><span class="t"><b>${esc(n)}</b><span>toque para ler o devocional</span></span><span class="chev">${I.next}</span></button>`).join('')}</div>` : ''}
  <p class="small muted" style="text-align:center;margin-top:16px">Toque em qualquer dia para ler o devocional daquela data.</p>`);
  document.getElementById('pm').onclick = () => { calM--; if (calM < 0) { calM = 11; calY--; } renderDias(); };
  document.getElementById('nm').onclick = () => { calM++; if (calM > 11) { calM = 0; calY++; } renderDias(); };
  $app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => openDevocional(b.dataset.d));
}

/* ---------- AJUSTES ---------- */
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
function instalar() {
  if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; }); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  modal(`<h2>Instalar na tela inicial</h2>${ios
    ? '<p>No iPhone, abra este endereço no <b>Safari</b>, toque no botão <b>Compartilhar</b> (quadrado com seta para cima) e escolha <b>Adicionar à Tela de Início</b>.</p>'
    : '<p>No Android, abra no <b>Chrome</b>, toque nos <b>três pontinhos</b> no canto de cima e escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</p>'}<button class="btn btn-navy btn-block" data-x>Entendi</button>`).querySelector('[data-x]').onclick = e => e.target.closest('.modal').remove();
}
function openAjustes() {
  const vozes = Voz.voices;
  const el = openSheet(`${sheetTop('Ajustes')}<h1>Ajustes</h1>
    <label class="field"><span>Seu nome</span><input id="an" value="${esc(S.nome)}" maxlength="30"></label>
    <div class="field"><span>Tamanho da letra</span><div class="seg">${[[16,'A'],[17,'A'],[19,'A'],[21,'A']].map(([v,l],i) => `<button data-fs="${v}" class="${S.fs===v?'on':''}" style="font-size:${15+i*3}px">${l}</button>`).join('')}</div></div>
    <p class="small muted" style="margin-top:-4px">Exemplo: <span style="font-family:var(--serif);font-size:1.15em;color:var(--navy)">Ave Maria, cheia de graça, o Senhor é convosco.</span></p>
    <div class="field"><span>Velocidade da voz: <b id="rv">${S.rate.toFixed(2).replace('.',',')}</b></span><input type="range" id="ar" min="0.7" max="1.2" step="0.05" value="${S.rate}"></div>
    ${vozes.length > 1 ? `<label class="field"><span>Voz</span><select id="av"><option value="">Automática</option>${vozes.map(v => `<option ${v.name===S.voice?'selected':''} value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>` : ''}
    <div class="row">${playBtn('Testar a voz')}</div>
    <h2 class="sec">Aplicativo</h2>
    <div class="list">
      <button class="mini" id="inst"><span class="ic">${I.plus.replace('<svg','<svg style="width:20px"')}</span><span class="t"><b>Instalar na tela inicial</b><span>Abre como app, funciona sem internet</span></span></button>
      <button class="mini" id="bk"><span class="ic">${I.book.replace('<svg','<svg style="width:20px"')}</span><span class="t"><b>Cópia de segurança</b><span>Levar intenções e calendário para outro celular</span></span></button>
      <button class="mini" id="lk"><span class="ic">${I.gear.replace('<svg','<svg style="width:20px"')}</span><span class="t"><b>Sair do acesso</b><span>Acesso de: ${esc(S.quem || '—')}</span></span></button>
    </div>
    <p class="small muted" style="text-align:center;margin-top:22px">${esc(C.nomeApp)} · versão 1.0<br>Orações tradicionais da Igreja; meditações escritas para este app.</p>`);
  el.querySelector('#an').onchange = e => { const v = e.target.value.trim(); if (v) { S.nome = v; save(); } };
  el.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { S.fs = +b.dataset.fs; save(); applyFs(); el.querySelectorAll('[data-fs]').forEach(x => x.classList.toggle('on', x === b)); });
  el.querySelector('#ar').oninput = e => { S.rate = +e.target.value; el.querySelector('#rv').textContent = S.rate.toFixed(2).replace('.',','); save(); };
  const av = el.querySelector('#av'); if (av) av.onchange = () => { S.voice = av.value; save(); };
  bindPlay(el, () => 'Ave Maria, cheia de graça, o Senhor é convosco. Maria caminha com você hoje.');
  el.querySelector('#inst').onclick = instalar;
  el.querySelector('#bk').onclick = () => {
    const dados = JSON.stringify({ nome: S.nome, log: S.log, intents: S.intents, novenas: S.novenas });
    const m = modal(`<h2>Cópia de segurança</h2><p class="small muted">Copie o texto abaixo e guarde (no WhatsApp para você mesma, por exemplo). No outro celular, cole aqui e toque em Restaurar.</p>
      <label class="field"><textarea id="bt">${esc(dados)}</textarea></label>
      <div class="row"><button class="btn btn-ghost" id="bc">Copiar</button><button class="btn btn-navy" id="br">Restaurar</button></div>`);
    m.querySelector('#bc').onclick = () => { navigator.clipboard && navigator.clipboard.writeText(m.querySelector('#bt').value).then(() => toast('Copiado!'), () => { m.querySelector('#bt').select(); toast('Selecione e copie o texto.'); }); };
    m.querySelector('#br').onclick = () => { try { const j = JSON.parse(m.querySelector('#bt').value); ['nome','log','intents','novenas'].forEach(k => { if (j[k]) S[k] = j[k]; }); save(); m.remove(); toast('Dados restaurados.'); } catch(e) { toast('Texto inválido. Cole a cópia completa.'); } };
  };
  el.querySelector('#lk').onclick = () => {
    const m = modal(`<h2>Sair do acesso?</h2><p class="muted">Suas intenções e seu calendário continuam guardados neste celular. Para entrar de novo, será preciso digitar o código.</p><div class="row"><button class="btn btn-ghost" id="mn">Cancelar</button><button class="btn btn-navy" id="my">Sair</button></div>`);
    m.querySelector('#mn').onclick = () => m.remove();
    m.querySelector('#my').onclick = () => { S.unlocked = null; save(); m.remove(); while (stack.length) { const x = stack.pop(); x.remove(); } document.body.style.overflow = ''; render(); };
  };
}

/* ---------- início ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') { navigator.serviceWorker.register('sw.js').catch(() => {}); }
render();
}
