"use client";

import { useState } from "react";
import type { MatchPair } from "@/lib/content";

function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchActivity({
  title,
  pairs,
  onComplete,
}: {
  title: string;
  pairs: MatchPair[];
  onComplete: (correct: number, total: number) => void;
}) {
  const [rightItems] = useState(() =>
    shuffled(pairs.map((p, pairIndex) => ({ text: p.right, pairIndex })))
  );
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongFlash, setWrongFlash] = useState<{ left: number; rightPairIndex: number } | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const done = matched.size === pairs.length;

  function clickLeft(i: number) {
    if (matched.has(i) || wrongFlash) return;
    setSelectedLeft(i);
  }

  function clickRight(rightPairIndex: number) {
    if (selectedLeft === null || matched.has(rightPairIndex) || wrongFlash) return;

    if (selectedLeft === rightPairIndex) {
      setMatched((prev) => new Set(prev).add(selectedLeft));
      setSelectedLeft(null);
    } else {
      setWrongFlash({ left: selectedLeft, rightPairIndex });
      setWrongAttempts((w) => w + 1);
      setTimeout(() => {
        setWrongFlash(null);
        setSelectedLeft(null);
      }, 500);
    }
  }

  function finish() {
    const correct = Math.max(pairs.length - wrongAttempts, 0);
    onComplete(correct, pairs.length);
  }

  return (
    <div className="w-full max-w-xl animate-pop rounded-3xl bg-white/90 p-6 shadow-lg sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-lg font-bold text-sky-950">{title}</h3>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          {matched.size} / {pairs.length} eşleşti
        </span>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-3">
          {pairs.map((pair, i) => {
            const isMatched = matched.has(i);
            const isSelected = selectedLeft === i;
            const isWrong = wrongFlash?.left === i;
            return (
              <button
                key={i}
                type="button"
                disabled={isMatched}
                onClick={() => clickLeft(i)}
                className={`cursor-pointer rounded-xl border-2 px-3 py-3 text-center font-semibold transition-colors disabled:cursor-default ${
                  isMatched
                    ? "border-green-400 bg-green-50 text-green-700 opacity-70"
                    : isWrong
                      ? "border-red-400 bg-red-50 text-red-700"
                      : isSelected
                        ? "border-sky-500 bg-sky-100 text-sky-900"
                        : "border-slate-200 bg-white text-sky-950 hover:border-sky-300"
                }`}
              >
                {pair.left}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-3">
          {rightItems.map((item) => {
            const isMatched = matched.has(item.pairIndex);
            const isWrong = wrongFlash?.rightPairIndex === item.pairIndex;
            return (
              <button
                key={item.pairIndex}
                type="button"
                disabled={isMatched}
                onClick={() => clickRight(item.pairIndex)}
                className={`cursor-pointer rounded-xl border-2 px-3 py-3 text-center font-semibold transition-colors disabled:cursor-default ${
                  isMatched
                    ? "border-green-400 bg-green-50 text-green-700 opacity-70"
                    : isWrong
                      ? "border-red-400 bg-red-50 text-red-700"
                      : "border-slate-200 bg-white text-sky-950 hover:border-sky-300"
                }`}
              >
                {item.text}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={finish}
        disabled={!done}
        className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Etkinliği Bitir
      </button>
    </div>
  );
}
