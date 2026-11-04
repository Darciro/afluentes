import { useEffect, useState } from "react";
import { DEFAULT_LANG, detectLang, LANG_META, UI } from "./strings";
import { LangContext } from "./useLang";

/** Guarda o idioma atual; trocar no meio do quiz mantém progresso e respostas, só o texto muda. */
export default function LangProvider({ defaultLang = DEFAULT_LANG, children }) {
  const [lang, setLang] = useState(() => detectLang(defaultLang));

  useEffect(() => {
    document.documentElement.lang = LANG_META[lang].htmlLang;
    document.title = UI[lang].docTitle;
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}
