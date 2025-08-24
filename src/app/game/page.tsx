"use client";

import { useEffect, useMemo, useState } from "react";

type Scenario = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "grocery-inventory",
    prompt:
      "Your kitchen runs low on rice. You check prices, compare stores, and buy more to restock. Which SAP area is this most like?",
    options: ["SD – Sales & Distribution", "MM – Materials Management", "FI – Finance", "PP – Production Planning"],
    correctIndex: 1,
    explanation:
      "Materials Management (MM) covers purchasing, vendor comparison, and keeping stock at the right level.",
  },
  {
    id: "bill-payment",
    prompt:
      "You receive your monthly electricity bill, verify the amount, and pay on time. Which SAP area is this most like?",
    options: ["FI – Finance", "PP – Production Planning", "QM – Quality Management", "HCM – Human Resources"],
    correctIndex: 0,
    explanation:
      "Finance (FI) deals with payables, invoices, and keeping financial records accurate and on time.",
  },
  {
    id: "online-order",
    prompt:
      "You order a phone case online, get a confirmation, track delivery, and receive an invoice. Which SAP area is this most like?",
    options: ["SD – Sales & Distribution", "MM – Materials Management", "PM – Plant Maintenance", "BW – Business Warehouse"],
    correctIndex: 0,
    explanation:
      "Sales & Distribution (SD) manages customer orders, delivery, and billing — just like your online order flow.",
  },
  {
    id: "meal-planning",
    prompt:
      "You plan a week of meals, list ingredients, and schedule when to cook what. Which SAP area is this most like?",
    options: ["PP – Production Planning", "FI – Finance", "SD – Sales & Distribution", "HCM – Human Resources"],
    correctIndex: 0,
    explanation:
      "Production Planning (PP) aligns demand with a plan and schedules the steps to produce on time.",
  },
];

type GameState = {
  currentIndex: number;
  score: number;
  completed: boolean;
};

const STORAGE_KEY = "sap-game-progress-v1";

export default function GamePage() {
  const [state, setState] = useState<GameState>({ currentIndex: 0, score: 0, completed: false });
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Load from localStorage on first render
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as GameState;
        setState(parsed);
      }
    } catch {}
  }, []);

  // Save progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const current = useMemo(() => SCENARIOS[state.currentIndex], [state.currentIndex]);

  function onSubmit() {
    if (selected === null) return;
    setShowResult(true);
    const isCorrect = selected === current.correctIndex;
    setTimeout(() => {
      const atLast = state.currentIndex >= SCENARIOS.length - 1;
      setState((prev) => ({
        currentIndex: atLast ? prev.currentIndex : prev.currentIndex + 1,
        score: prev.score + (isCorrect ? 1 : 0),
        completed: atLast,
      }));
      setSelected(null);
      setShowResult(false);
    }, 900);
  }

  function onReset() {
    setState({ currentIndex: 0, score: 0, completed: false });
    setSelected(null);
    setShowResult(false);
  }

  if (state.completed) {
    const total = SCENARIOS.length;
    const pct = Math.round((state.score / total) * 100);
    return (
      <main className="max-w-xl mx-auto p-8 text-center space-y-6">
        <h1 className="text-3xl font-bold">Great job!</h1>
        <p className="text-lg">You scored {state.score} / {SCENARIOS.length} ({pct}%).</p>
        <p className="text-gray-600 dark:text-gray-300">
          Each scenario mirrors a common SAP process. Replaying helps reinforce the mapping.
        </p>
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
        >
          Play again
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto p-8 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Round {state.currentIndex + 1} / {SCENARIOS.length}</h1>
        <div className="text-sm text-gray-600 dark:text-gray-300">Score: {state.score}</div>
      </header>

      <section className="space-y-4">
        <p className="text-lg font-medium">{current.prompt}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {current.options.map((opt, idx) => {
            const isSelected = selected === idx;
            const isCorrect = idx === current.correctIndex;
            const show = showResult && isSelected;
            return (
              <button
                key={idx}
                onClick={() => setSelected(idx)}
                className={
                  "rounded-md border px-4 py-3 text-left transition-colors " +
                  (isSelected ? "border-black dark:border-white bg-gray-50 dark:bg-gray-900" : "hover:bg-gray-50 dark:hover:bg-gray-900")
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <span>{opt}</span>
                  {show && (
                    <span className={`text-sm font-medium ${isCorrect ? "text-green-600" : "text-red-600"}`}>
                      {isCorrect ? "Correct" : "Try again"}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onSubmit}
            disabled={selected === null}
            className="inline-flex items-center justify-center rounded-md bg-black text-white px-6 py-3 text-base font-medium hover:bg-gray-800 disabled:opacity-40 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Submit
          </button>
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-600 px-6 py-3 text-base font-medium hover:bg-gray-50 dark:hover:bg-gray-900"
          >
            Reset
          </button>
        </div>
        {showResult && (
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {current.explanation}
          </p>
        )}
      </section>
    </main>
  );
}


