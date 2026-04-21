'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import QuizCard from '@/app/components/QuizCard'
import Timer from '@/app/components/Timer'

interface Question {
  id: number
  question: string
  options: string[]
  correct_answer: string
  topic: string
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const topic = params.topic as string
  
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [loading, setLoading] = useState(true)
  const [timerKey, setTimerKey] = useState(0)

  const topicNames: Record<string, string> = {
    math: 'Mathematics',
    history: 'History'
  }

  useEffect(() => {
    fetchQuestions()
  }, [])

  const fetchQuestions = async () => {
    const response = await fetch(`/api/questions?topic=${topic}`)
    const data = await response.json()
    
    if (data.questions) {
      setQuestions(data.questions)
    }
    
    setLoading(false)
  }

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1)
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setTimerKey(prev => prev + 1)
    } else {
      setQuizFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setScore(0)
    setQuizFinished(false)
    fetchQuestions()
  }

  const handleTimeUp = () => {
  if (currentIndex < questions.length - 1) {
    setCurrentIndex(prev => prev + 1)
  } else {
    setQuizFinished(true)
  }
}

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
            <div className="text-6xl mb-4">
              {percentage >= 80 ? '🏆' : percentage >= 50 ? '👍' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
            <p className="text-gray-600">{topicNames[topic]} Quiz</p>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 my-6">
              <p className="text-sm text-gray-600 mb-2">Your Score</p>
              <p className="text-5xl font-bold text-blue-600">{score} / {questions.length}</p>
              <p className="text-lg text-gray-700 mt-2">{percentage}%</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={restartQuiz}
                className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Play Again
              </button>
              <button
                onClick={() => router.push('/')}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
              >
                Home
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-gray-600 hover:text-gray-800 transition"
          >
            ← Back to Home
          </button>
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            {topicNames[topic]}
          </span>
          <div className="w-20"></div>
        </div>

        {/* Timer Component */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-4 border border-gray-100">
          <Timer 
            seconds={30} 
            onTimeUp={handleTimeUp} 
            resetKey={timerKey}
          />
        </div>

        {/* Score Display */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Current Score:</span>
            <span className="text-2xl font-bold text-blue-600">{score}</span>
          </div>
        </div>

        <QuizCard
          question={questions[currentIndex].question}
          options={questions[currentIndex].options}
          correctAnswer={questions[currentIndex].correct_answer}
          onAnswer={handleAnswer}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
        />
      </div>
    </div>
  )
}