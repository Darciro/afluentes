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
const QUIZ_ASSETS_VERSION = 3;

/*
 * Opções: foto ("cover"), mapa/bandeira ("contain", inteira, sem corte, com legenda opcional)
 * ou um número/texto grande. Textos no formato { no, en } (ver src/i18n).
 * `alt` é o nome lido pelo leitor de tela; a legenda aparece na tela.
 */
const img = (file, no, en, extra = {}) => ({
  kind: "image",
  src: `${QUIZ_ASSETS}/${file}?v=${QUIZ_ASSETS_VERSION}`,
  alt: { no, en },
  fit: "cover",
  ...extra,
});
const map = (file, no, en) => img(file, no, en, { fit: "contain" });
const flag = (file, no, en) => img(file, no, en, { fit: "contain", caption: { no, en } });
const num = (n) => ({ kind: "text", text: n, alt: n });

/** Norueguês: documento "quiz-noruegues". Índice da correta: 0 = a, 1 = b, 2 = c, 3 = d. */
export const DEFAULT_QUESTIONS = [
  {
    id: "mapa",
    prompt: {
      no: "Omtrent 60 % av Amazonas ligger i Brasil. Vet du hvor Amazonas ligger på kartet?",
      en: "About 60% of the Amazon is in Brazil. Do you know where the Amazon is on the map?",
    },
    options: [
      map("q01-a.png", "Kart med markering i Sentral-Afrika", "Map highlighting Central Africa"),
      map("q01-b.png", "Kart med markering i Sørøst-Asia", "Map highlighting Southeast Asia"),
      map("q01-c.png", "Kart med markering nord i Sør-Amerika", "Map highlighting northern South America"),
      map("q01-d.png", "Kart med markering i Australia", "Map highlighting Australia"),
    ],
    correct: 2,
  },
  {
    id: "ccpi",
    prompt: {
      no: "Senteret for internasjonalt politisamarbeid i Amazonas samler ni land for å beskytte regionen mot trusler som ulovlig gullutvinning og smugling. Hvilket av disse landene er ikke med?",
      en: "The Amazon International Police Cooperation Centre brings together nine countries to protect the region from threats such as illegal gold mining and trafficking. Which of these countries is not part of it?",
    },
    options: [
      flag("q02-a.png", "Mexico", "Mexico"),
      flag("q02-b.png", "Surinam", "Suriname"),
      flag("q02-c.png", "Peru", "Peru"),
      flag("q02-d.png", "Colombia", "Colombia"),
    ],
    correct: 0,
  },
  {
    id: "noruegas",
    prompt: {
      no: "Amazonas er verdens største tropiske skog. Hvor mange ganger får Norges areal plass i Brasils Amazônia Legal?",
      en: "The Amazon is the largest tropical forest in the world. How many times would Norway fit inside Brazil's Legal Amazon?",
    },
    options: [num("2"), num("3"), num("13"), num("33")],
    correct: 2,
  },
  {
    id: "arara",
    prompt: {
      no: "Araer flyr gjerne parvis. Arter som finnes i Amazonas, kan bli opptil 90 cm lange. Hvilket av disse dyrene er en araen?",
      en: "Macaws usually fly in pairs. Species found in the Amazon can grow up to 90 cm long. Which of these animals is the macaw?",
    },
    options: [
      img("q04-a.jpg", "Rød fugl med blå og grønne vinger på en trestubbe", "Red bird with blue and green wings on a tree stump"),
      img("q04-b.jpg", "Grønn papegøye med gult hode", "Green parrot with a yellow head"),
      img("q04-c.jpg", "Hvit hegre blant vannplanter", "White heron among water plants"),
      img("q04-d.jpg", "Hegre med blått nebb i vannet", "Heron with a blue beak in the water"),
    ],
    correct: 0,
  },
  {
    id: "acai",
    prompt: {
      no: "I Amazonas spises açaí gjerne sammen med fisk og kassavamel. Vet du hvordan açaífrukten ser ut?",
      en: "In the Amazon, açaí is often eaten with fish and cassava flour. Do you know what the açaí fruit looks like?",
    },
    options: [
      img("q05-a.jpg", "Hender over små, mørk lilla frukter", "Hands over small, dark purple fruits"),
      img("q05-b.jpg", "Hånd med røde og svarte frø", "Hand holding red and black seeds"),
      img("q05-c.jpg", "Bolle med hvite korn", "Bowl of white grains"),
      img("q05-d.jpg", "Blanke brune frø", "Shiny brown seeds"),
    ],
    correct: 0,
  },
  {
    id: "apex",
    prompt: {
      no: "ApexBrasil støtter bedrifter og samvirker i Amazonas slik at de kan eksportere produktene sine til hele verden. Hvilket av disse produktene er ikke produsert av en brasiliansk bedrift?",
      en: "ApexBrasil supports companies and cooperatives in the Amazon so they can export their products all over the world. Which of these products is not made by a Brazilian company?",
    },
    options: [
      img("q06-a.jpg", "Pose med ristede açaífrø fra Raízes do Açaí", "Bag of roasted açaí seeds from Raízes do Açaí"),
      img("q06-b.jpg", "Pose med tapiokagranola fra Manioca", "Bag of tapioca granola from Manioca"),
      img("q06-c.jpg", "Eske med frosne torskestykker fra Riberalves", "Box of frozen cod pieces from Riberalves"),
      img("q06-d.jpg", "Pose med kaffe fra Harufo ved siden av en kaffekopp", "Bag of Harufo coffee next to a coffee cup"),
    ],
    // Riberalves (bacalhau) é um produto de Portugal; os demais são de empresas brasileiras
    correct: 2,
  },
  {
    id: "povos",
    prompt: {
      no: "Amazonas har over 180 urfolk. Hvilket av disse urfolkene lever ikke i Amazonas?",
      en: "The Amazon is home to more than 180 Indigenous peoples. Which of these peoples does not live in the Amazon?",
    },
    options: [
      img("q07-a.jpg", "Menn med fargerike fjærpryder og kroppsmaling", "Men with colourful feather headdresses and body paint"),
      img("q07-b.jpg", "Tre kvinner som sitter på et tregulv", "Three women sitting on a wooden floor"),
      img("q07-c.jpg", "Familie foran et trehus", "Family in front of a wooden house"),
      img("q07-d.jpg", "Gruppe i røde drakter og hvite fjærhatter", "Group in red costumes and white feather hats"),
    ],
    correct: 3,
  },
  {
    id: "babacu",
    prompt: {
      no: "Babassu er en frukt som blant annet brukes til å lage olje, mel og trekull. Hvilket bilde viser noen som knekker en babassunøtt?",
      en: "Babassu is a fruit used to make oil, flour and charcoal, among other products. Which picture shows someone cracking a babassu nut?",
    },
    options: [
      img("q08-a.jpg", "Hender som holder en bomullsdott", "Hands holding a tuft of cotton"),
      img("q08-b.jpg", "Hender som knekker en nøtt mot et økseblad", "Hands cracking a nut on an axe blade"),
      img("q08-c.jpg", "Hånd som sorterer frø i en sil", "Hand sorting seeds in a sieve"),
      img("q08-d.jpg", "Kvinne som rører mel i en stor panne", "Woman stirring flour in a large pan"),
    ],
    correct: 1,
  },
  {
    id: "barcos",
    prompt: {
      no: "Folk bruker ulike typer båter for å ferdes på sideelvene i Amazonas. Hvilken av disse båtene er ikke typisk for regionen?",
      en: "People use many types of boats to travel along the Amazon's tributaries. Which of these boats is not typical of the region?",
    },
    options: [
      img("q09-a.jpg", "Passasjerbåt i to etasjer på en elv", "Two-deck passenger boat on a river"),
      img("q09-b.jpg", "Kano med motor på en bred elv", "Motorised canoe on a wide river"),
      img("q09-c.jpg", "Grønn båt sett ovenfra på en mørk elv", "Green boat seen from above on a dark river"),
      img("q09-d.jpg", "Lang, utskåret trekano på gresset", "Long carved wooden canoe on the grass"),
    ],
    correct: 3,
  },
  {
    id: "fundo",
    prompt: {
      no: "Alle landene nedenfor er givere til Amazonasfondet og støtter bevaringen av skogen. Men hvilket av dem har gitt mest penger?",
      en: "All the countries below are donors to the Amazon Fund, supporting the conservation of the forest. But which of them has given the most money?",
    },
    options: [
      flag("q10-a.png", "Tyskland", "Germany"),
      flag("q10-b.png", "Storbritannia", "United Kingdom"),
      flag("q10-c.png", "Norge", "Norway"),
      flag("q10-d.png", "Japan", "Japan"),
    ],
    correct: 2,
  },
];

/** Faixas de resultado (0–4 / 5–7 / 8–10), da maior pontuação mínima para a menor. */
export const RESULT_TIERS = [
  {
    min: 8,
    title: { no: "Du er klar til å beskytte Amazonas!", en: "You're ready to protect the Amazon!" },
    message: {
      no: "Besøk utstillingen og oppdag enda mer om Amazonas og historiene til dem som tar vare på skogen.",
      en: "Visit the exhibition and discover even more about the Amazon and the stories of those who care for the forest.",
    },
  },
  {
    min: 5,
    title: { no: "Nesten i mål!", en: "Almost there!" },
    message: {
      no: "Besøk utstillingen og bli klar til å bli en vokter av Amazonas!",
      en: "Visit the exhibition and get ready to become a Guardian of the Amazon!",
    },
  },
  {
    min: 0,
    title: { no: "Alle voktere må begynne et sted!", en: "Every guardian starts somewhere!" },
    message: {
      no: "Besøk utstillingen og lær mer om Amazonas!",
      en: "Visit the exhibition and learn more about the Amazon!",
    },
  },
];

export const tierFor = (score) => RESULT_TIERS.find((t) => score >= t.min) ?? RESULT_TIERS.at(-1);

/** Faixa mais alta: ganha fanfarra e destaque no título. */
export const isTopTier = (score) => tierFor(score) === RESULT_TIERS[0];
