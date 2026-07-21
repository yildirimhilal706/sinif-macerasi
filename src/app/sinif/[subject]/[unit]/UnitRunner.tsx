"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { FillBlankQuestion, QuizQuestion, Subject, Unit } from "@/lib/content";
import { TeacherPortrait } from "@/components/TeacherPortrait";
import { QuizActivity } from "@/components/activities/QuizActivity";
import { FillBlankActivity } from "@/components/activities/FillBlankActivity";
import { MatchActivity } from "@/components/activities/MatchActivity";
import { completeUnit } from "./actions";

type Result = { correct: number; total: number };
type Step = "topic" | number | "review-quiz" | "review-fillblank" | "summary";

export function UnitRunner({ subject, unit }: { subject: Subject; unit: Unit }) {
  const [step, setStep] = useState<Step>("topic");
  const [results, setResults] = useState<Result[]>([]);
  const [wrongQuiz, setWrongQuiz] = useState<QuizQuestion[]>([]);
  const [wrongFillblank, setWrongFillblank] = useState<FillBlankQuestion[]>([]);
  const saved = useRef(false);

  const topic = unit.topic!;
  const activities = unit.activities;

  function goToNextActivityOrReview(nextWrongQuiz: QuizQuestion[], nextWrongFillblank: FillBlankQuestion[]) {
    const currentIndex = typeof step === "number" ? step : 0;
    if (currentIndex + 1 < activities.length) {
      setStep(currentIndex + 1);
    } else if (nextWrongQuiz.length > 0) {
      setStep("review-quiz");
    } else if (nextWrongFillblank.length > 0) {
      setStep("review-fillblank");
    } else {
      setStep("summary");
    }
  }

  function handleQuizComplete(correct: number, total: number, wrong: QuizQuestion[]) {
    setResults((prev) => [...prev, { correct, total }]);
    const nextWrongQuiz = [...wrongQuiz, ...wrong];
    setWrongQuiz(nextWrongQuiz);
    goToNextActivityOrReview(nextWrongQuiz, wrongFillblank);
  }

  function handleFillblankComplete(correct: number, total: number, wrong: FillBlankQuestion[]) {
    setResults((prev) => [...prev, { correct, total }]);
    const nextWrongFillblank = [...wrongFillblank, ...wrong];
    setWrongFillblank(nextWrongFillblank);
    goToNextActivityOrReview(wrongQuiz, nextWrongFillblank);
  }

  function handleMatchComplete(correct: number, total: number) {
    setResults((prev) => [...prev, { correct, total }]);
    goToNextActivityOrReview(wrongQuiz, wrongFillblank);
  }

  const totals = results.reduce(
    (acc, r) => ({ correct: acc.correct + r.correct, total: acc.total + r.total }),
    { correct: 0, total: 0 }
  );
  const pct = totals.total > 0 ? totals.correct / totals.total : 0;
  const stars = pct >= 0.85 ? 3 : pct >= 0.6 ? 2 : 1;

  useEffect(() => {
    if (step === "summary" && !saved.current) {
      saved.current = true;
      completeUnit(subject.slug, unit.number, stars);
    }
  }, [step, subject.slug, unit.number, stars]);

  function restart() {
    saved.current = false;
    setResults([]);
    setWrongQuiz([]);
    setWrongFillblank([]);
    setStep("topic");
  }

  return (
    <div className="flex flex-1 flex-col items-center px-4 py-10 sm:px-8">
      {step === "topic" && (
        <div className="w-full max-w-xl animate-pop rounded-3xl bg-white/90 p-6 shadow-lg sm:p-8">
          <div className="mb-4 flex items-center gap-4">
            <TeacherPortrait teacher={subject.teacher} variant={subject.slug} size={80} />
            <div>
              <p className="text-sm font-semibold uppercase text-sky-600">{subject.name}</p>
              <h1 className="text-xl font-extrabold text-sky-950">{unit.title}</h1>
            </div>
          </div>

          <p className="mb-4 rounded-2xl bg-sky-50 p-4 italic text-sky-900">{topic.intro}</p>

          <div className="mb-6 flex flex-col gap-3 text-lg leading-relaxed text-slate-700">
            {topic.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStep(0)}
            className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
          >
            Etkinliklere Geç
          </button>
        </div>
      )}

      {typeof step === "number" && activities[step].type === "quiz" && (
        <QuizActivity
          title={activities[step].title}
          questions={activities[step].questions}
          onComplete={handleQuizComplete}
        />
      )}
      {typeof step === "number" && activities[step].type === "fillblank" && (
        <FillBlankActivity
          title={activities[step].title}
          questions={activities[step].questions}
          onComplete={handleFillblankComplete}
        />
      )}
      {typeof step === "number" && activities[step].type === "match" && (
        <MatchActivity
          title={activities[step].title}
          pairs={activities[step].pairs}
          onComplete={handleMatchComplete}
        />
      )}

      {step === "review-quiz" && (
        <div className="w-full max-w-xl">
          <p className="mb-3 text-center font-semibold text-orange-700">
            🔁 Az önce karıştırdığın soruları tekrar deneyelim
          </p>
          <QuizActivity
            title="Tekrar Kutusu"
            questions={wrongQuiz}
            onComplete={() => {
              setStep(wrongFillblank.length > 0 ? "review-fillblank" : "summary");
            }}
          />
        </div>
      )}

      {step === "review-fillblank" && (
        <div className="w-full max-w-xl">
          <p className="mb-3 text-center font-semibold text-orange-700">
            🔁 Az önce karıştırdığın soruları tekrar deneyelim
          </p>
          <FillBlankActivity title="Tekrar Kutusu" questions={wrongFillblank} onComplete={() => setStep("summary")} />
        </div>
      )}

      {step === "summary" && (
        <div className="w-full max-w-xl animate-pop rounded-3xl bg-white/90 p-8 text-center shadow-lg">
          <h2 className="text-2xl font-extrabold text-sky-950">Üniteyi Tamamladın! 🎉</h2>
          <p className="mt-2 text-slate-600">
            {totals.correct} / {totals.total} doğru cevap verdin.
          </p>
          <div className="my-6 text-5xl">
            {[1, 2, 3].map((i) => (
              <span key={i} className={i <= stars ? "text-amber-400" : "text-slate-200"}>
                ★
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={restart}
              className="flex-1 cursor-pointer rounded-xl border-2 border-sky-500 py-3 text-lg font-bold text-sky-700 transition-transform hover:scale-[1.02]"
            >
              Tekrar Çöz
            </button>
            <Link
              href={`/sinif/${subject.slug}`}
              className="flex-1 rounded-xl bg-sky-500 py-3 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
            >
              Ünitelere Dön
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
