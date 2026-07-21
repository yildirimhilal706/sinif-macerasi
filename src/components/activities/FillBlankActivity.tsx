"use client";

import { useState } from "react";
import type { FillBlankQuestion } from "@/lib/content";

function normalize(text: string) {
  return text
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/[.,!?]/g, "");
}

export function FillBlankActivity({
  title,
  questions,
  onComplete,
}: {
  title: string;
  questions: FillBlankQuestion[];
  onComplete: (correct: number, total: number, wrong: FillBlankQuestion[]) => void;
}) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongQuestions, setWrongQuestions] = useState<FillBlankQuestion[]>([]);

  const question = questions[index];
  const isLast = index === questions.length - 1;
  const isCorrect = checked && normalize(value) === normalize(question.answer);
  const parts = question.sentence.split("___");

  function check() {
    if (checked || !value.trim()) return;
    setChecked(true);
    if (normalize(value) === normalize(question.answer)) {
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
    setValue("");
    setChecked(false);
  }

  return (
    <div className="w-full max-w-xl animate-pop rounded-3xl bg-white/90 p-6 shadow-lg sm:p-8">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-sky-950">{title}</h3>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          Soru {index + 1} / {questions.length}
        </span>
      </div>

      <p className="mb-5 text-xl font-semibold leading-relaxed text-sky-950">
        {parts[0]}
        <input
          type="text"
          value={value}
          disabled={checked}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && check()}
          className={`mx-1 w-32 rounded-lg border-2 px-2 py-1 text-center text-lg font-bold outline-none ${
            checked
              ? isCorrect
                ? "border-green-400 bg-green-50 text-green-700"
                : "border-red-400 bg-red-50 text-red-700"
              : "border-sky-300 bg-sky-50 text-sky-900 focus:border-sky-500"
          }`}
          placeholder="..."
        />
        {parts[1]}
      </p>

      {checked && !isCorrect && (
        <p className="mb-4 font-bold text-red-600">Doğru cevap: {question.answer}</p>
      )}
      {checked && isCorrect && <p className="mb-4 font-bold text-green-600">Harika, doğru! 🎉</p>}

      {!checked ? (
        <button
          type="button"
          onClick={check}
          disabled={!value.trim()}
          className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Kontrol Et
        </button>
      ) : (
        <button
          type="button"
          onClick={next}
          className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          {isLast ? "Etkinliği Bitir" : "Devam Et"}
        </button>
      )}
    </div>
  );
}
