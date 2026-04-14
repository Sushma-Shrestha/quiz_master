'use client'

import { useState } from 'react'

// Hardcoded questions for Version 1
const questionsData = [
  {
    id: 1,
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    correct_answer: "12"
  },
  {
    id: 2,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correct_answer: "Paris"
  },
  {
    id: 3,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct_answer: "Mars"
  },
  {
    id: 4,
    question: "What is 8 × 3?",
    options: ["21", "24", "28", "32"],
    correct_answer: "24"
  },
  {
    id: 5,
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Da Vinci", "Picasso", "Rembrandt"],
    correct_answer: "Da Vinci"
  }
]

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)  // ← DEVELOPER 2 ADDS THIS
  const [quizFinished, setQuizFinished] = useState(false)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [hasAnswered, setHasAnswered] = useState(false)

  const handleOptionClick = (option: string) => {
    if (hasAnswered) return

    setSelectedOption(option)
    setHasAnswered(true)

    const isCorrect = option === questionsData[currentIndex].correct_answer

    // ← DEVELOPER 2 ADDS THIS SCORE INCREMENT
    if (isCorrect) {
      setScore(prev => prev + 1)
    }

    setTimeout(() => {
      if (currentIndex < questionsData.length - 1) {
        setCurrentIndex(prev => prev + 1)
        setSelectedOption(null)
        setHasAnswered(false)
      } else {
        setQuizFinished(true)
      }
    }, 800)
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setScore(0)  // ← DEVELOPER 2 ADDS THIS
    setQuizFinished(false)
    setSelectedOption(null)
    setHasAnswered(false)
  }

  const getButtonClass = (option: string) => {
    if (!hasAnswered) {
      return 'w-full p-4 text-left border-2 border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all'
    }

    if (option === questionsData[currentIndex].correct_answer) {
      return 'w-full p-4 text-left border-2 border-green-500 bg-green-100 rounded-xl text-green-800'
    }

    if (option === selectedOption && option !== questionsData[currentIndex].correct_answer) {
      return 'w-full p-4 text-left border-2 border-red-500 bg-red-100 rounded-xl text-red-800'
    }

    return 'w-full p-4 text-left border-2 border-gray-200 rounded-xl opacity-50'
  }

  if (quizFinished) {
    // ← DEVELOPER 2 ADDS SCORE DISPLAY HERE
    const percentage = Math.round((score / questionsData.length) * 100)

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
            <div className="text-6xl mb-4">
              {score >= 4 ? '🏆' : score >= 2 ? '👍' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>

            {/* DEVELOPER 2 ADDS THIS SCORE DISPLAY SECTION */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 my-6">
              <p className="text-sm text-gray-600 mb-2">Your Score</p>
              <p className="text-5xl font-bold text-blue-600">{score} / {questionsData.length}</p>
              <p className="text-lg text-gray-700 mt-2">{percentage}%</p>
            </div>

            <button
              onClick={restartQuiz}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Play Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          📝 Quiz Master
        </h1>

        {/* DEVELOPER 2 ADDS THIS SCORE DISPLAY */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Current Score:</span>
            <span className="text-2xl font-bold text-blue-600">{score}</span>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <span className="text-sm font-medium text-gray-500">
              Question {currentIndex + 1} of {questionsData.length}
            </span>
            <div className="w-full bg-gray-200 h-1 mt-2 rounded-full">
              <div
                className="bg-blue-600 h-1 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questionsData.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">
              {questionsData[currentIndex].question}
            </h2>

            <div className="space-y-3">
              {questionsData[currentIndex].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleOptionClick(option)}
                  className={getButtonClass(option)}
                  disabled={hasAnswered}
                >
                  <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                </button>
              ))}
            </div>

            {hasAnswered && (
              <div className={`mt-4 p-4 rounded-lg text-center font-medium ${selectedOption === questionsData[currentIndex].correct_answer
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
                }`}>
                {selectedOption === questionsData[currentIndex].correct_answer
                  ? '✅ Correct!'
                  : `❌ Incorrect. The correct answer is: ${questionsData[currentIndex].correct_answer}`
                }
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
