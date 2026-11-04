/* Idiomas do quiz: norueguês (bokmål, padrão) e inglês. */

export const LANGS = ["no", "en"];

export const DEFAULT_LANG = "no";

export const LANG_META = {
  no: { name: "Norsk", short: "NO", htmlLang: "nb" },
  en: { name: "English", short: "EN", htmlLang: "en" },
};

/** Rótulo do seletor nas duas línguas: quem procura o seletor ainda não escolheu. */
export const LANG_GROUP_LABEL = "Språk / Language";

/** Textos da interface. */
export const UI = {
  no: {
    docTitle: "Afluentes — Bli en vokter av Amazonas",
    tagline: "Sideelver – Amazonasfondets veier og historier",
    startTitle: "Bli en vokter av Amazonas!",
    startSub: "Ta quizen og se om du er klar.",
    play: "Spill",
    playAgain: "Spill igjen",
    counter: (n, total) => `Spørsmål ${n} av ${total}`,
    hint: "Trykk på bildet du tror er riktig.",
    options: "Svaralternativer",
    correct: "Riktig!",
    wrong: "Feil svar",
    next: "Neste",
    seeResult: "Se resultatet",
    isCorrect: "riktig svar",
    yourAnswer: "ditt svar",
    scoreA: "Du fikk",
    scoreB: (score, total) => `${score} av ${total}`,
    soundOn: "Slå på lyd",
    soundOff: "Slå av lyd",
  },
  en: {
    docTitle: "Afluentes — Become a Guardian of the Amazon",
    tagline: "Tributaries – Paths and stories of the Amazon Fund",
    startTitle: "Become a Guardian of the Amazon!",
    startSub: "Take the quiz and see if you're ready.",
    play: "Play",
    playAgain: "Play again",
    counter: (n, total) => `Question ${n} of ${total}`,
    hint: "Tap the picture you think is right.",
    options: "Answer options",
    correct: "Correct!",
    wrong: "Wrong answer",
    next: "Next",
    seeResult: "See result",
    isCorrect: "correct answer",
    yourAnswer: "your answer",
    scoreA: "You got",
    scoreB: (score, total) => `${score} of ${total}`,
    soundOn: "Turn sound on",
    soundOff: "Turn sound off",
  },
};

const isLang = (l) => LANGS.includes(l);

/**
 * Idioma inicial: ?lang=no|en na URL → `fallback` (norueguês).
 * A escolha não é salva: no totem, cada visitante começa em norueguês.
 */
export function detectLang(fallback = DEFAULT_LANG) {
  if (typeof window === "undefined") return fallback;
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  return isLang(fromUrl) ? fromUrl : fallback;
}
