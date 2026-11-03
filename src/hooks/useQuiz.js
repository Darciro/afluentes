import { useEffect, useState } from "react";
import { isTopTier } from "../data/questions";
import { trackAnswer, trackFinish, trackStart } from "../lib/tracking";

const preload = (question) =>
  question?.options.forEach((o) => {
    if (o.kind === "image") new Image().src = o.src;
  });

/** Estado e transições do quiz: início → perguntas → resultado. */
export function useQuiz(questions, sfx) {
  const [phase, setPhase] = useState("start");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);

  const question = questions[index];
  const score = answers.filter(Boolean).length;

  // Pré-carrega as imagens da pergunta atual (na tela inicial) e da próxima
  useEffect(() => {
    preload(questions[phase === "start" ? index : index + 1]);
  }, [phase, index, questions]);

  const start = () => {
    sfx.unlock();
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setPhase("question");
    trackStart(questions.length);
  };

  /** Volta para a tela inicial (o próximo "Jogar" reinicia o quiz). */
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setPhase("start");
  };

  const choose = (i) => {
    if (picked !== null) return;
    const ok = i === question.correct;
    const nextAnswers = [...answers, ok];
    setPicked(i);
    setAnswers(nextAnswers);
    trackAnswer(nextAnswers);
    if (ok) {
      sfx.correct();
    } else {
      sfx.wrong();
      navigator.vibrate?.(60);
    }
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    setPhase("result");
    trackFinish(answers);
    if (isTopTier(score)) sfx.fanfare();
  };

  return { phase, index, question, picked, answers, score, start, restart, choose, next };
}
