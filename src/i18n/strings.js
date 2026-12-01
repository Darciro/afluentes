/* Idiomas do quiz: português (padrão) e inglês. */

export const LANGS = ["pt", "en"];

export const DEFAULT_LANG = "pt";

export const LANG_META = {
  pt: { name: "Português", short: "PT", htmlLang: "pt-BR" },
  en: { name: "English", short: "EN", htmlLang: "en" },
};

/** Rótulo do seletor nas duas línguas: quem procura o seletor ainda não escolheu. */
export const LANG_GROUP_LABEL = "Idioma / Language";

/** Textos da interface (documento "quiz-portugues"). */
export const UI = {
  pt: {
    docTitle: "Afluentes — Venha ser um guardião da Amazônia",
    tagline: "Afluentes – Caminhos e histórias do Fundo Amazônia",
    startTitle: "Venha ser um guardião da Amazônia",
    startSub: "Responda o quiz e veja se está preparado.",
    play: "Jogar",
    playAgain: "Jogar de novo",
    counter: (n, total) => `Pergunta ${n} de ${total}`,
    hint: "Toque na resposta que você acha correta.",
    options: "Alternativas",
    correct: "Acertou!",
    wrong: "Não foi dessa vez",
    next: "Próxima",
    seeResult: "Ver resultado",
    isCorrect: "resposta certa",
    yourAnswer: "sua resposta",
    scoreA: "Você acertou",
    scoreB: (score, total) => `${score} de ${total}`,
    soundOn: "Ligar o som",
    soundOff: "Desligar o som",
  },
  en: {
    docTitle: "Afluentes — Become a Guardian of the Amazon",
    tagline: "Tributaries – Paths and stories of the Amazon Fund",
    startTitle: "Become a Guardian of the Amazon!",
    startSub: "Take the quiz and see if you're ready.",
    play: "Play",
    playAgain: "Play again",
    counter: (n, total) => `Question ${n} of ${total}`,
    hint: "Tap the answer you think is right.",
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
 * Idioma inicial: ?lang=pt|en na URL → `fallback` (português).
 * A escolha não é salva: no totem, cada visitante começa em português.
 */
export function detectLang(fallback = DEFAULT_LANG) {
  if (typeof window === "undefined") return fallback;
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  return isLang(fromUrl) ? fromUrl : fallback;
}
