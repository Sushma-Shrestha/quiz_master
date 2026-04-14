'use client'

import { useState } from 'react'
import QuizCard from './components/QuizCard'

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
  const [quizFinished, setQuizFinished] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleAnswer = (isCorrect: boolean) => {
    if (currentIndex < questionsData.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setQuizFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setQuizFinished(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Quiz Complete!</h2>
            <p className="text-gray-600 mb-6">You've completed all questions!</p>
            <button
              onClick={restartQuiz}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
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
        
        <QuizCard
          question={questionsData[currentIndex].question}
          options={questionsData[currentIndex].options}
          correctAnswer={questionsData[currentIndex].correct_answer}
          onAnswer={handleAnswer}
          questionNumber={currentIndex + 1}
          totalQuestions={questionsData.length}
        />
      </div>
    </div>
  )
}