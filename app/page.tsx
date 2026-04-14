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
  const [score, setScore] = useState(0)  // ← From score-tracker branch
  const [quizFinished, setQuizFinished] = useState(false)

  const handleAnswer = (isCorrect: boolean) => {
    // ← From score-tracker branch
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
    
    if (currentIndex < questionsData.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      setQuizFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setScore(0) 
    setQuizFinished(false)
  }

  if (quizFinished) {
    const percentage = Math.round((score / questionsData.length) * 100)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
            <div className="text-6xl mb-4">
              {score >= 4 ? '🏆' : score >= 2 ? '👍' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
            
            {/* ← Score display from score-tracker */}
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
        
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Current Score:</span>
            <span className="text-2xl font-bold text-blue-600">{score}</span>
          </div>
        </div>
        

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