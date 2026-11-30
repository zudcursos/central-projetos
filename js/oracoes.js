/* Textos de oração do app: orações do terço (tradicionais), mistérios, novenas e orações do dia. */
window.ORACOES = {
  sinal: "Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos. Em nome do Pai, do Filho e do Espírito Santo. Amém.",
  oferecimento: "Divino Jesus, nós vos oferecemos este terço que vamos rezar, meditando nos mistérios da nossa redenção. Concedei-nos, pela intercessão da Virgem Maria, Mãe de Deus e nossa Mãe, as virtudes que nos são necessárias para bem rezá-lo e a graça de ganharmos as indulgências desta santa devoção.",
  credo: "Creio em Deus Pai todo-poderoso, criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne, na vida eterna. Amém.",
  painosso: "Pai nosso, que estais nos céus, santificado seja o vosso nome; venha a nós o vosso reino; seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
  avemaria: "Ave Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.",
  gloria: "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.",
  omeujesus: "Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.",
  agradecimento: "Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos agora e para sempre tomar-nos debaixo do vosso poderoso amparo e, para mais vos obrigar, vos saudamos com uma Salve Rainha.",
  salverainha: "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria. Rogai por nós, santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.",
  jaculatoria: "Ó Maria concebida sem pecado, rogai por nós que recorremos a vós.",
  contricao: "Senhor meu Jesus Cristo, Deus e homem verdadeiro, Criador e Redentor meu, por serdes vós quem sois, sumamente bom e digno de ser amado sobre todas as coisas, e porque vos amo e estimo, pesa-me, Senhor, de todo o meu coração, de vos ter ofendido. Pesa-me também por ter perdido o céu e merecido o inferno. E proponho firmemente, ajudado com o auxílio da vossa divina graça, emendar-me e nunca mais vos tornar a ofender. Espero alcançar o perdão das minhas culpas pela vossa infinita misericórdia. Amém.",
  jacDesatadora: "Santa Maria, Desatadora dos Nós, rogai por nós.",
  /* Mil Jesus — a jaculatória das contas maiores varia de região para região; edite aqui se a sua for outra. */
  jacCruz: "Nós vos adoramos, Senhor Jesus Cristo, e vos bendizemos, porque pela vossa santa cruz remistes o mundo.",
  milOferecimento: "Senhor Jesus, nesta devoção dos Mil Jesus, unida à vossa Santa Cruz, eu vos apresento as minhas intenções e as de todos os que me pediram oração. Cada vez que eu disser o vosso nome, recebei-o como um ato de amor e de confiança. Amém."
};

/* Mistérios: dia da semana JS (0=domingo) */
window.MISTERIOS = {
  gozosos: { nome: "Gozosos", dias: "seg · sáb", lista: [
    ["A Anunciação do Anjo a Maria", "Maria diz sim ao plano de Deus. Peçamos a humildade."],
    ["A Visitação de Maria a Isabel", "Maria vai às pressas servir a prima. Peçamos a caridade com o próximo."],
    ["O Nascimento de Jesus em Belém", "Deus se faz menino na pobreza da gruta. Peçamos o desapego."],
    ["A Apresentação de Jesus no Templo", "Maria e José oferecem o Filho a Deus. Peçamos a obediência."],
    ["A Perda e o Encontro de Jesus no Templo", "Depois de três dias, encontram Jesus na casa do Pai. Peçamos a graça de buscar sempre a Jesus."]
  ]},
  luminosos: { nome: "Luminosos", dias: "quinta", lista: [
    ["O Batismo de Jesus no Jordão", "O Pai declara: Este é o meu Filho amado. Peçamos a fidelidade ao nosso Batismo."],
    ["As Bodas de Caná", "Maria intercede: Fazei tudo o que Ele vos disser. Peçamos a confiança na intercessão de Maria."],
    ["O Anúncio do Reino de Deus", "Jesus chama à conversão. Peçamos um coração convertido."],
    ["A Transfiguração de Jesus", "Jesus mostra sua glória no monte. Peçamos a graça de escutar o Filho amado."],
    ["A Instituição da Eucaristia", "Jesus se dá a nós como alimento. Peçamos amor à Eucaristia."]
  ]},
  dolorosos: { nome: "Dolorosos", dias: "ter · sex", lista: [
    ["A Agonia de Jesus no Horto", "Jesus reza: Seja feita a vossa vontade. Peçamos a conformidade com a vontade de Deus."],
    ["A Flagelação de Jesus", "Jesus é açoitado por nossos pecados. Peçamos a pureza e a mortificação."],
    ["A Coroação de Espinhos", "Jesus é humilhado como rei de zombaria. Peçamos a humildade diante das ofensas."],
    ["Jesus carrega a Cruz até o Calvário", "Jesus cai e se levanta por amor. Peçamos paciência nas nossas cruzes."],
    ["A Crucificação e Morte de Jesus", "Jesus entrega tudo e nos dá Maria como Mãe. Peçamos amor à cruz e a perseverança."]
  ]},
  gloriosos: { nome: "Gloriosos", dias: "qua · dom", lista: [
    ["A Ressurreição de Jesus", "Jesus vence a morte. Peçamos uma fé viva."],
    ["A Ascensão de Jesus ao Céu", "Jesus sobe ao Pai e nos prepara um lugar. Peçamos a esperança do céu."],
    ["A Vinda do Espírito Santo", "O Espírito desce sobre Maria e os apóstolos. Peçamos os dons do Espírito Santo."],
    ["A Assunção de Maria ao Céu", "Maria é levada ao céu de corpo e alma. Peçamos a graça de uma boa morte."],
    ["A Coroação de Maria, Rainha do Céu e da Terra", "Maria é coroada Rainha. Peçamos a perseverança e confiança na sua proteção."]
  ]}
};
window.MISTERIO_DO_DIA = ["gloriosos","gozosos","dolorosos","gloriosos","luminosos","dolorosos","gozosos"];

/* Novenas */
window.NOVENAS = {
  conceicao: {
    id: "conceicao",
    titulo: "Novena à Imaculada Conceição",
    curto: "Imaculada Conceição",
    epoca: "Tradicionalmente de 29 de novembro a 7 de dezembro, para a festa de 8 de dezembro. Pode ser rezada em qualquer época.",
    img: "img/maria-conceicao.jpg",
    oracao: "Ó Virgem Imaculada, Mãe de Deus e minha Mãe, escolhida desde sempre e preservada de toda mancha de pecado, eu me coloco diante de vós com confiança de filha. Vós sois toda bela e em vós o Senhor fez maravilhas. Olhai para a minha vida, para as minhas fraquezas e para a minha família. Purificai o meu coração, afastai de mim tudo o que me separa de Deus e alcançai-me a graça que hoje vos peço, se for para a glória de Deus e o bem da minha alma. Amém.",
    dias: [
      ["Escolhida desde sempre", "Ef 1,4", "Deus pensou em Maria antes da criação do mundo e a preparou com amor para ser a Mãe do seu Filho. Ele também pensou em você. Nenhuma vida é acaso: você foi querida por Deus. Comece esta novena agradecendo pelo dom da sua vida e entregando o seu pedido nas mãos da Imaculada."],
      ["Toda bela", "Ct 4,7", "Tu és toda bela e em ti não há mancha. A beleza de Maria é a beleza da graça, que nenhum pecado ofuscou. Hoje, peça a Deus que limpe o que está manchado em você: uma mágoa, um vício, uma palavra dura. A graça embeleza a alma."],
      ["A mulher que vence o mal", "Gn 3,15", "Desde o começo, Deus prometeu uma mulher que esmagaria a cabeça da serpente. Maria é sinal de que o mal não tem a última palavra. Entregue a ela hoje aquilo que parece mais forte que você."],
      ["Cheia de graça", "Lc 1,28", "O anjo não chamou Maria pelo nome, mas de cheia de graça. Esse é o nome que Deus lhe deu. Pelo Batismo, você também recebeu a graça. Agradeça hoje pelo seu Batismo e renove suas promessas."],
      ["O sim da Imaculada", "Lc 1,38", "Porque era toda de Deus, Maria pôde dizer um sim inteiro. O pecado nos divide; a graça nos unifica. Peça hoje um coração inteiro, sem divisões, para dizer sim a Deus nas pequenas coisas."],
      ["Pureza de coração", "Mt 5,8", "Felizes os puros de coração, porque verão a Deus. Pureza é olhar o mundo com os olhos de Deus. Cuide hoje do que você vê, ouve e fala, oferecendo esse cuidado à Imaculada."],
      ["Refúgio dos pecadores", "Rm 5,20", "Onde abundou o pecado, superabundou a graça. Maria, sem pecado, é a mais próxima dos pecadores. Se puder, procure a confissão nestes dias. Ela te leva pela mão até o abraço do Pai."],
      ["A Imaculada e a família", "Jo 19,27", "Desde aquela hora o discípulo a recebeu em sua casa. Convide hoje a Imaculada para morar na sua casa. Reze por cada pessoa da sua família, chamando-a pelo nome."],
      ["Eu sou a Imaculada Conceição", "Lc 1,49", "Em Lourdes, Maria se apresentou com esse nome. O Poderoso fez nela grandes coisas, e quer fazer em você também. Conclua a novena agradecendo, confiante de que seu pedido está no coração da Mãe."]
    ]
  },
  gracas: {
    id: "gracas",
    titulo: "Novena a Nossa Senhora das Graças",
    curto: "Nossa Senhora das Graças",
    epoca: "Tradicionalmente de 18 a 26 de novembro, para a festa da Medalha Milagrosa em 27 de novembro. Pode ser rezada em qualquer época.",
    img: "img/maria-gracas.jpg",
    oracao: "Ó Nossa Senhora das Graças, Mãe amorosa que mostrastes a Santa Catarina Labouré as vossas mãos cheias de luz, derramai sobre mim e sobre a minha família as graças de que precisamos. Vós dissestes que os raios eram as graças que derramais sobre quem as pede. Eu venho pedir com confiança: olhai para a minha necessidade, intercedei junto a vosso Filho Jesus e alcançai-me a graça que vos apresento, se for para a glória de Deus e o bem da minha alma. Amém.",
    dias: [
      ["A Mãe que se mostra", "Lc 1,30", "Em 1830, Maria apareceu a uma jovem irmã em Paris. Ela continua vindo ao encontro dos filhos. Comece esta novena sabendo que a Mãe vê você e ouve seu pedido."],
      ["As mãos cheias de graça", "Jo 1,16", "Dos anéis nas mãos de Maria saíam raios de luz: as graças que ela distribui. Alguns anéis não brilhavam, eram as graças que ninguém pede. Peça hoje sem medo."],
      ["Concebida sem pecado", "Lc 1,28", "Em volta da imagem estava escrito: Ó Maria concebida sem pecado, rogai por nós que recorremos a vós. Reze hoje essa jaculatória muitas vezes ao longo do dia."],
      ["A medalha como sinal", "Is 7,14", "Maria pediu que se cunhasse uma medalha e prometeu graças a quem a usasse com confiança. A medalha não é amuleto, é sinal de amor e de fé. Use-a ou abençoe uma para presentear."],
      ["O globo nas mãos de Maria", "Sl 24,1", "Na aparição, Maria segurava o mundo e o oferecia a Deus. Ela intercede pelo mundo inteiro e por cada pessoa. Ofereça hoje o mundo, sua cidade e sua família a Deus por meio dela."],
      ["A Mãe que esmaga o mal", "Gn 3,15", "Na medalha, Maria pisa a serpente. O mal é vencido pela humildade. Entregue a ela hoje uma luta interior e peça a vitória."],
      ["Os dois corações", "Lc 2,35", "No verso da medalha estão o Coração de Jesus coroado de espinhos e o Coração de Maria traspassado pela espada. O amor deles caminha junto. Una hoje seu coração ao deles."],
      ["A cruz e o M", "Jo 19,25", "A letra M unida à cruz mostra Maria ao pé da cruz, unida ao Filho na salvação. Nas suas cruzes, Maria está de pé ao seu lado."],
      ["Graça alcançada", "Lc 1,46", "A minha alma engrandece o Senhor. Conclua a novena com um Magnificat de gratidão, pelas graças já recebidas e pela que está a caminho. Registre no Caderno de intenções quando ela chegar."]
    ]
  }
};

NOVENAS.desatadora = {
  id: "desatadora",
  titulo: "Novena a Nossa Senhora Desatadora dos Nós",
  curto: "Desatadora dos Nós",
  epoca: "Pode ser rezada em qualquer época, por nove dias seguidos, entregando a Maria um nó da sua vida.",
  nos: true,
  oracao: "Virgem Maria, Mãe que nunca deixa de socorrer um filho aflito, Mãe cujas mãos trabalham sem descanso pelos filhos tão amados, olhai com misericórdia para o nó que hoje vos entrego. Vós conheceis o meu desespero e a minha dor, e sabeis o quanto este nó me prende. Com a mesma paciência com que desatais os nós da humanidade, desatai também este, pela graça de Deus e pela intercessão de vosso Filho Jesus. Que eu volte a caminhar livre, confiante e em paz. Amém.",
  dias: [
    ["Entregar o nó", "Lc 1,38", "Comece contando a Maria, com simplicidade, qual é o nó que você carrega. Nomeie a situação sem medo. Ela não se assusta com nossas confusões: suas mãos são pacientes e sabem desatar com delicadeza, fio por fio."],
    ["Os nós que não dependem de mim", "Mt 6,34", "Muitos nós estão fora do nosso controle: a saúde, as escolhas dos outros, o tempo. Hoje, entregue a Maria aquilo que você não consegue resolver e peça a paz de quem confia."],
    ["Os nós da mágoa e do perdão", "Mt 18,21-22", "A mágoa é um nó apertado no coração. Peça a graça de começar a perdoar, mesmo que ainda doa. Perdoar não é esquecer: é deixar de carregar sozinha o peso da ofensa."],
    ["Os nós da família", "Jo 2,1-5", "Em Caná, Maria percebeu que faltava vinho na festa de uma família. Ela percebe também o que falta na sua casa. Entregue os desentendimentos, os silêncios e as distâncias entre os seus."],
    ["Os nós do medo", "Is 41,10", "O medo paralisa e aperta. Diga a Maria do que você tem medo. O anjo disse a ela: Não temas. Deixe essa palavra ecoar em você hoje."],
    ["Os nós do desânimo", "Gl 6,9", "Quando a resposta demora, o desânimo vem. Maria esperou trinta anos em Nazaré e permaneceu firme na cruz. Peça perseverança para continuar rezando."],
    ["Os nós do pecado", "1Jo 1,9", "Há nós que nós mesmos amarramos. Reconheça com humildade o que precisa mudar e, se puder, procure a confissão. A misericórdia de Deus desata o que parecia impossível."],
    ["Os nós da saúde e do trabalho", "Mt 11,28", "Entregue os nós do corpo, da mente, do trabalho e das finanças. Maria cuida também das necessidades concretas, como cuidou da casa de Nazaré."],
    ["O nó desatado", "Lc 1,46-49", "Agradeça desde já, com confiança de filha. Talvez o nó já esteja se soltando de um jeito que você ainda não vê. Termine a novena cantando com Maria: o Poderoso fez em mim maravilhas."]
  ]
};

/* Orações com áudio */
window.ORACOES_DIA = [
  { id: "manha", letra: "M", titulo: "Oração da manhã", sub: "ao acordar", texto: "Maria, minha Mãe, neste novo dia que começa, eu vos consagro meus pensamentos, minhas palavras e minhas ações. Obrigada pelo descanso desta noite e pela vida que recebo de novo. Tomai-me pela mão e conduzi-me a Jesus em cada momento. Abençoai o meu trabalho, as pessoas que vou encontrar e as tarefas que me esperam. Livrai-me de todo mal, da impaciência e do desânimo. Que eu seja sinal do amor de Deus por onde eu passar. Sob o vosso manto, eu começo o meu dia em paz. Amém." },
  { id: "noite", letra: "N", titulo: "Oração da noite", sub: "antes de dormir", texto: "Senhor, ao terminar este dia, eu vos agradeço por tudo o que vivi: pelas alegrias, pelos aprendizados e até pelas dificuldades. Perdoai-me pelas faltas que cometi, pelas palavras que feriram e pelo bem que deixei de fazer. Maria, Mãe querida, cobri-me com o vosso manto durante esta noite. Guardai o meu sono, a minha casa e a minha família. Entrego em vossas mãos as minhas preocupações, para que eu descanse em paz. Que os santos anjos velem por nós até o amanhecer. Amém." },
  { id: "filhos", letra: "F", titulo: "Oração pelos filhos", sub: "pela proteção deles", texto: "Maria, Mãe de Jesus e minha Mãe, eu vos entrego os meus filhos. Vós que cuidastes do Menino em Nazaré, cuidai deles também. Protegei-os de todo perigo do corpo e da alma, das más companhias e dos caminhos que afastam de Deus. Dai-lhes saúde, sabedoria nos estudos e no trabalho, e um coração bom. Quando eu não puder estar perto, estai vós. Onde eu não alcançar, alcançai vós. Fazei crescer neles a fé, a pureza e o amor ao próximo, e guardai-os sempre no vosso Imaculado Coração. Amém." },
  { id: "familia", letra: "F", titulo: "Oração pela família", sub: "pela união do lar", texto: "Jesus, Maria e José, Sagrada Família de Nazaré, eu vos consagro a minha família. Fazei da nossa casa um lugar de paz, de perdão e de oração. Uni os nossos corações, curai as feridas entre nós e afastai toda discórdia. Abençoai os casais, os filhos, os avós e todos os que moram conosco. Que nunca falte o pão em nossa mesa nem o amor em nosso lar. Maria, Rainha das famílias, cobri-nos com o vosso manto e conduzi-nos todos juntos para Deus. Amém." },
  { id: "saude", letra: "S", titulo: "Oração pela saúde", sub: "pelos doentes", texto: "Maria, Saúde dos enfermos, eu venho até vós com confiança. Vós que estivestes ao lado de Jesus na dor, olhai para quem está doente. Apresento-vos hoje a minha saúde e a das pessoas que amo. Aliviai as dores, fortalecei os corpos cansados e dai paz aos corações aflitos. Iluminai os médicos, enfermeiros e cuidadores. Se for da vontade de Deus, alcançai-nos a cura; e em todo caso, dai-nos força, paciência e esperança. Em vossas mãos maternas eu deposito esta intenção. Amém." }
];
