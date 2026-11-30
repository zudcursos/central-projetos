# Devocional com Maria — guia rápido

## O que tem no app
- 365 devocionais (um por dia, com as festas de Maria nas datas certas; 29/02 usa o de 28/02)
- Terço guiado com áudio (mistérios do dia automáticos, contador de contas, modo "rezar seguido")
- Novenas: Imaculada Conceição, Nossa Senhora das Graças e Nossa Senhora Desatadora dos Nós (novelo com nós que se desatam)
- Evangelho do dia (referência buscada na internet + resumo da passagem)
- Devoção dos Mil Jesus (3/maio e 14/set), com contador de 20 voltas de 50 contas
- 5 orações com áudio: manhã, noite, filhos, família, saúde (+ orações do terço)
- Caderno de intenções: pedidos, "rezei hoje", graça alcançada
- Calendário de dias rezados, sequência de dias e festas marianas
- Ajuste do tamanho da letra e da velocidade/voz
- Acesso por código, funciona offline e instala na tela inicial (Android e iPhone)

## Códigos de acesso
- Você: ZU-MARIA-8421
- Segunda pessoa: MARIA-AMIGA-5937
Para criar ou trocar códigos: abra `gerar-codigo.html`, gere a linha e cole em `js/config.js`.
Para cortar o acesso de alguém, apague a linha dela em `js/config.js` e publique de novo.

## Publicar no GitHub Pages
1. Crie um repositório novo (ex.: `devocional-com-maria`), público.
2. "Add file" → "Upload files" → arraste TODO o conteúdo desta pasta (não a pasta em si) → Commit.
3. Settings → Pages → Branch: `main` / pasta `/ (root)` → Save.
4. Em 1–2 minutos o app fica em `https://SEU-USUARIO.github.io/devocional-com-maria/`.
5. Abra no celular, digite o código e instale (Android: Chrome ⋮ → Instalar app; iPhone: Safari → Compartilhar → Adicionar à Tela de Início).

Ao atualizar arquivos, mude o número em `CACHE = 'com-maria-v2'` (v3, v4…) em `sw.js` para os celulares baixarem a versão nova.

## Áudio
Sem arquivos gravados, o app lê os textos com a voz em português do próprio celular (funciona offline na maioria dos aparelhos).
Para usar sua voz ou uma voz profissional: grave MP3, coloque na pasta `audio/` e registre em `js/config.js`, em `audios`
(ex.: `"oracao-manha": "audio/oracao-manha.mp3"`). Chaves: oracao-manha, oracao-noite, oracao-filhos, oracao-familia,
oracao-saude, terco-painosso, terco-avemaria, terco-gloria, terco-credo, terco-salverainha, terco-sinal, terco-oferecimento,
terco-omeujesus, terco-agradecimento, mistérios: terco-gozosos-1 … terco-gloriosos-5, novena-conceicao-1 … novena-conceicao-9, novena-gracas-1 … novena-gracas-9.

## Observações
- Os dados (intenções, calendário) ficam no celular de cada pessoa. Use Ajustes → Cópia de segurança para trocar de aparelho.
- O código de acesso é uma barreira simples (sem servidor). Para controle real por pessoa/compra, o próximo passo é Firebase.
- Para publicar na Play Store, o app pode ser empacotado com o PWABuilder (pwabuilder.com) a partir do endereço do GitHub Pages.
