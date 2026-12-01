import logoUrl from "../assets/afluentes-logo.webp";
import posterUrl from "../assets/retrato-amazonia-mobile.webp";

export const LETTERS = ["a", "b", "c", "d"];

/** Substitua pelos caminhos reais dos seus assets. */
export const ASSETS = {
  video: "/assets/intro-loop.mp4",
  poster: posterUrl,
  logo: logoUrl,
};

/** Fotos das perguntas em /public/quiz-assets (pacote quiz-assets.zip). */
const QUIZ_ASSETS = "/quiz-assets";

/**
 * O service worker guarda as fotos por URL por 1 ano (CacheFirst): ao trocar uma foto
 * mantendo o nome do arquivo, aumente este número para os aparelhos baixarem a nova.
 */
const QUIZ_ASSETS_VERSION = 4;

/*
 * Opções: foto ("cover"), bandeira ("flag": moldura 3:2 igual para todas, com legenda), logotipo
 * (inteiro sobre fundo branco) ou um número/texto grande. Textos no formato { pt, en } (ver src/i18n).
 * `alt` é o nome lido pelo leitor de tela; a legenda aparece na tela.
 */
const img = (file, pt, en, extra = {}) => ({
  kind: "image",
  src: `${QUIZ_ASSETS}/${file}?v=${QUIZ_ASSETS_VERSION}`,
  alt: { pt, en },
  fit: "cover",
  ...extra,
});
const flag = (file, pt, en) => img(file, pt, en, { fit: "flag", caption: { pt, en } });
const logo = (file, pt, en) => img(file, pt, en, { fit: "contain", plate: true });
const num = (n) => ({ kind: "text", text: n, alt: n });

/** Português: documento "quiz-portugues". Índice da correta: 0 = a, 1 = b, 2 = c, 3 = d. */
export const DEFAULT_QUESTIONS = [
  {
    id: "estados",
    prompt: {
      pt: "Nove estados brasileiros integram a Amazônia Legal. Qual desses faz parte da região?",
      en: "Nine Brazilian states make up the Legal Amazon. Which of these is part of the region?",
    },
    options: [
      flag("q01-a.png", "Goiás", "Goiás"),
      flag("q01-b.png", "Bahia", "Bahia"),
      flag("q01-c.png", "Maranhão", "Maranhão"),
      flag("q01-d.png", "Mato Grosso do Sul", "Mato Grosso do Sul"),
    ],
    correct: 2,
  },
  {
    id: "ccpi",
    prompt: {
      pt: "O Centro de Cooperação Policial Internacional da Amazônia reúne 9 países para proteger a região de ameaças como o garimpo ilegal e o tráfico. Qual desses não faz parte?",
      en: "The Amazon International Police Cooperation Centre brings together nine countries to protect the region from threats such as illegal gold mining and trafficking. Which of these countries is not part of it?",
    },
    options: [
      flag("q02-a.png", "México", "Mexico"),
      flag("q02-b.png", "Suriname", "Suriname"),
      flag("q02-c.png", "Peru", "Peru"),
      flag("q02-d.png", "Colômbia", "Colombia"),
    ],
    correct: 0,
  },
  {
    id: "territorio",
    prompt: {
      pt: "A Amazônia é a maior floresta tropical do mundo. Quanto do território brasileiro é ocupado por ela?",
      en: "The Amazon is the largest tropical forest in the world. How much of Brazil's territory does it cover?",
    },
    // 59% = área da Amazônia Legal sobre o território nacional
    options: [num("11%"), num("30%"), num("59%"), num("80%")],
    correct: 2,
  },
  {
    id: "gestor",
    prompt: {
      pt: "Quem administra o Fundo Amazônia desde sua criação em 2008?",
      en: "Who has managed the Amazon Fund since it was created in 2008?",
    },
    options: [
      logo("q04-a.png", "BNDES", "BNDES (Brazilian Development Bank)"),
      logo("q04-b.png", "Petrobras", "Petrobras"),
      logo("q04-c.png", "Banco do Brasil", "Banco do Brasil"),
      logo("q04-d.jpg", "PNUMA – Programa das Nações Unidas para o Meio Ambiente", "UNEP – United Nations Environment Programme"),
    ],
    correct: 0,
  },
  {
    id: "acai",
    prompt: {
      pt: "Na Amazônia, o açaí costuma ser comido com peixe e farinha de mandioca. Você sabe como é o fruto do açaí?",
      en: "In the Amazon, açaí is often eaten with fish and cassava flour. Do you know what the açaí fruit looks like?",
    },
    options: [
      img("q05-a.jpg", "Mãos sobre frutinhas roxo-escuras", "Hands over small, dark purple fruits"),
      img("q05-b.jpg", "Mão segurando sementes vermelhas e pretas", "Hand holding red and black seeds"),
      img("q05-c.jpg", "Tigela com grãos brancos", "Bowl of white grains"),
      img("q05-d.jpg", "Sementes marrons brilhantes", "Shiny brown seeds"),
    ],
    correct: 0,
  },
  {
    id: "borracha",
    prompt: {
      pt: "Qual imagem mostra uma etapa da produção da borracha?",
      en: "Which picture shows a step in rubber production?",
    },
    options: [
      img("q06-a.jpg", "Mãos abrindo uma castanha", "Hands opening a nut"),
      img("q06-b.jpg", "Seringueira com corte no tronco e uma cuia coletando látex", "Rubber tree with a cut in the bark and a cup collecting latex"),
      img("q06-c.jpg", "Trabalhadoras selecionando castanhas numa fábrica", "Workers sorting nuts in a factory"),
      img("q06-d.jpg", "Mulher mostrando grãos escuros secando ao sol", "Woman showing dark beans drying in the sun"),
    ],
    correct: 1,
  },
  {
    id: "povos",
    prompt: {
      pt: "A Amazônia tem mais de 180 povos indígenas. Qual desses povos não vive na Amazônia?",
      en: "The Amazon is home to more than 180 Indigenous peoples. Which of these peoples does not live in the Amazon?",
    },
    options: [
      img("q07-a.jpg", "Homens com cocares coloridos e pintura corporal", "Men with colourful feather headdresses and body paint"),
      img("q07-b.jpg", "Três mulheres sentadas num piso de madeira", "Three women sitting on a wooden floor"),
      img("q07-c.jpg", "Família em frente a uma casa de madeira", "Family in front of a wooden house"),
      img("q07-d.jpg", "Grupo com roupas vermelhas e chapéus de penas brancas", "Group in red costumes and white feather hats"),
    ],
    correct: 3,
  },
  {
    id: "babacu",
    prompt: {
      pt: "O babaçu é um fruto usado para fazer óleo, farinha, carvão, entre outros produtos. Qual foto mostra alguém quebrando o coco babaçu?",
      en: "Babassu is a fruit used to make oil, flour and charcoal, among other products. Which picture shows someone cracking a babassu nut?",
    },
    options: [
      img("q08-a.jpg", "Mãos segurando um chumaço de algodão", "Hands holding a tuft of cotton"),
      img("q08-b.jpg", "Mãos quebrando um coco na lâmina de um machado", "Hands cracking a nut on an axe blade"),
      img("q08-c.jpg", "Mão separando sementes numa peneira", "Hand sorting seeds in a sieve"),
      img("q08-d.jpg", "Mulher mexendo farinha num tacho grande", "Woman stirring flour in a large pan"),
    ],
    correct: 1,
  },
  {
    id: "barcos",
    prompt: {
      pt: "Para se navegar pelos afluentes amazônicos, a população utiliza vários tipos de embarcações. Qual desses barcos não é típico da região?",
      en: "People use many types of boats to travel along the Amazon's tributaries. Which of these boats is not typical of the region?",
    },
    options: [
      img("q09-a.jpg", "Barco de passageiros de dois andares num rio", "Two-deck passenger boat on a river"),
      img("q09-b.jpg", "Canoa a motor num rio largo", "Motorised canoe on a wide river"),
      img("q09-c.jpg", "Barco verde visto de cima num rio escuro", "Green boat seen from above on a dark river"),
      img("q09-d.jpg", "Canoa longa de madeira entalhada sobre a grama", "Long carved wooden canoe on the grass"),
    ],
    correct: 3,
  },
  {
    id: "giz",
    prompt: {
      pt: "Qual país apoia o Fundo Amazônia desde o início da operação e atua no Brasil por meio da GIZ?",
      en: "Which country has supported the Amazon Fund since it began operating and works in Brazil through GIZ?",
    },
    options: [
      flag("q10-a.png", "Alemanha", "Germany"),
      flag("q10-b.png", "Japão", "Japan"),
      flag("q10-c.png", "Suíça", "Switzerland"),
      flag("q10-d.png", "Reino Unido", "United Kingdom"),
    ],
    correct: 0,
  },
];

/** Faixas de resultado (0–4 / 5–7 / 8–10), da maior pontuação mínima para a menor. */
export const RESULT_TIERS = [
  {
    min: 8,
    title: { pt: "Você está pronto para proteger a Amazônia!", en: "You're ready to protect the Amazon!" },
    message: {
      pt: "Visite a exposição e descubra ainda mais sobre a Amazônia e as histórias de quem cuida da floresta.",
      en: "Visit the exhibition and discover even more about the Amazon and the stories of those who care for the forest.",
    },
  },
  {
    min: 5,
    title: { pt: "Quase lá!", en: "Almost there!" },
    message: {
      pt: "Visite a exposição e fique pronto para ser um guardião da Amazônia!",
      en: "Visit the exhibition and get ready to become a Guardian of the Amazon!",
    },
  },
  {
    min: 0,
    title: { pt: "Todo guardião começa por algum lugar!", en: "Every guardian starts somewhere!" },
    message: {
      pt: "Visite a exposição e aprenda mais sobre a Amazônia!",
      en: "Visit the exhibition and learn more about the Amazon!",
    },
  },
];

export const tierFor = (score) => RESULT_TIERS.find((t) => score >= t.min) ?? RESULT_TIERS.at(-1);

/** Faixa mais alta: ganha fanfarra e destaque no título. */
export const isTopTier = (score) => tierFor(score) === RESULT_TIERS[0];
