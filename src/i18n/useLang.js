import { createContext, useContext } from "react";
import { DEFAULT_LANG, UI } from "./strings";

export const LangContext = createContext(null);

/**
 * `t`: textos da interface no idioma atual.
 * `tx`: escolhe o idioma de um texto do conteúdo ({ pt, en }); strings simples passam direto.
 */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const tx = (v) => (v == null || typeof v === "string" ? v : (v[lang] ?? v[DEFAULT_LANG]));
  return { lang, setLang, t: UI[lang], tx };
}
