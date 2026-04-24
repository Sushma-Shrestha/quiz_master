"use client";

import { useEffect, useRef, useState } from "react";

interface QuizCardProps {
  question: string;
  options: string[];
  correctAnswer: string;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuizCard({
  question,
  options,
  correctAnswer,
  onAnswer,
  questionNumber,
  totalQuestions,
}: QuizCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleOptionClick = (option: string) => {
    if (hasAnswered) return;

    setSelectedOption(option);
    setHasAnswered(true);

    const isCorrect = option === correctAnswer;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      onAnswer(isCorrect);
      setSelectedOption(null);
      setHasAnswered(false);
    }, 800);
  };

  const getButtonClass = (option: string) => {
    if (!hasAnswered) {
      return "w-full p-4 text-left border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer";
    }

    if (option === correctAnswer) {
      return "w-full p-4 text-left border-2 border-green-500 bg-green-100 rounded-xl text-green-800";
    }

    if (option === selectedOption && option !== correctAnswer) {
      return "w-full p-4 text-left border-2 border-red-500 bg-red-100 rounded-xl text-red-800";
    }

    return "w-full p-4 text-left border-2 border-gray-200 rounded-xl opacity-50";
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <span className="text-sm font-medium text-gray-500">
          Question {questionNumber} of {totalQuestions}
        </span>
        <div className="w-full bg-gray-200 h-1 mt-2 rounded-full">
          <div
            className="bg-blue-600 h-1 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-8">{question}</h2>

      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleOptionClick(option)}
            className={getButtonClass(option)}
            disabled={hasAnswered}
          >
            <span className="font-medium">
              {String.fromCharCode(65 + index)}.
            </span>{" "}
            {option}
          </button>
        ))}
      </div>

      {hasAnswered && (
        <div
          className={`mt-4 p-4 rounded-lg text-center font-medium ${
            selectedOption === correctAnswer
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {selectedOption === correctAnswer
            ? "✅ Correct!"
            : `❌ Incorrect. The correct answer is: ${correctAnswer}`}
        </div>
      )}
    </div>
  );
}
