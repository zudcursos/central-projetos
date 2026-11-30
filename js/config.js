/* ===== CONFIGURAÇÕES DO APP — edite aqui ===== */
window.CONFIG = {
  nomeApp: "Devocional com Maria",

  /* Códigos de acesso (guardados como "impressão digital" SHA-256, nunca o código em si).
     Para criar um código novo, abra gerar-codigo.html, digite o código e cole a linha aqui. */
  codigos: [
    { quem: "Zu (administradora)", hash: "2056db23066dbb6a5837281ca02015621688a50dd129d301680edcd77bb377ea" },
    { quem: "Segunda pessoa",      hash: "1c19957e7fe6302ac7f452df81ea5dfce4793bceea8f214bcc4261c3d41270e3" }
  ],

  /* Áudios gravados (opcional). Sem arquivo, o app lê o texto com a voz do celular.
     Grave um MP3, coloque na pasta audio/ e escreva o nome aqui. Exemplo:
     "oracao-manha": "audio/oracao-manha.mp3"
     Chaves possíveis: oracao-manha, oracao-noite, oracao-filhos, oracao-familia, oracao-saude,
     devocional (lido sempre por voz), terco-pai-nosso, terco-ave-maria, terco-gloria... */
  audios: {
  },

  /* Evangelho do dia: o app busca a referência na internet e mostra um resumo da passagem.
     Se alguma data vier errada ou faltar, corrija aqui. Exemplo: "2026-11-30": "Mt 4,18-22" */
  evangelhoManual: {
  },
  /* Link para ler o Evangelho completo (Vatican News, por data) */
  evangelhoLink: "https://www.vaticannews.va/pt/palavra-do-dia/{ano}/{mes}/{dia}.html"
};
