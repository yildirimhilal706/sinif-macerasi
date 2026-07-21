"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/content";

export function QuizActivity({
  title,
  questions,
  onComplete,
}: {
  title: string;
  questions: QuizQuestion[];
  onComplete: (correct: number, total: number, wrong: QuizQuestion[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongQuestions, setWrongQuestions] = useState<QuizQuestion[]>([]);

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const answered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  function choose(i: number) {
    if (answered) return;
    setSelected(i);
    if (i === question.correctIndex) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongQuestions((w) => [...w, question]);
    }
  }

  function next() {
    if (isLast) {
      onComplete(correctCount, questions.length, wrongQuestions);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  return (
    <div className="w-full max-w-xl animate-pop rounded-3xl bg-white/90 p-6 shadow-lg sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-sky-950">{title}</h3>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          Soru {index + 1} / {questions.length}
        </span>
      </div>

      <p className="mb-5 text-xl font-semibold text-sky-950">{question.question}</p>

      <div className="mb-5 flex flex-col gap-3">
        {question.options.map((option, i) => {
          let style = "border-slate-200 bg-white hover:border-sky-300";
          if (answered) {
            if (i === question.correctIndex) style = "border-green-400 bg-green-50";
            else if (i === selected) style = "border-red-400 bg-red-50";
            else style = "border-slate-200 bg-white opacity-60";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => choose(i)}
              className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-left text-lg font-medium text-sky-950 transition-colors disabled:cursor-default ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="mb-4">
          <p className={`font-bold ${isCorrect ? "text-green-600" : "text-red-600"}`}>
            {isCorrect ? "Harika, doğru cevap! 🎉" : `Doğru cevap: ${question.options[question.correctIndex]}`}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={next}
        disabled={!answered}
        className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isLast ? "Etkinliği Bitir" : "Devam Et"}
      </button>
    </div>
  );
}
