'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import QuizCard from '@/app/components/QuizCard'
import Timer from '@/app/components/Timer'
import { createClient } from '@/lib/supabase/client'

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
  const [playerName, setPlayerName] = useState('')
  const [scoreSaved, setScoreSaved] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [hasExistingScore, setHasExistingScore] = useState(false)
  
  const supabase = createClient()

  const topicNames: Record<string, string> = {
    ml: 'Machine Learning',
    cs: 'Computer Science'
    }

  useEffect(() => {
    // Load saved player name from localStorage
    const savedName = localStorage.getItem('quizPlayerName')
    if (savedName) {
      setPlayerName(savedName)
      setHasExistingScore(true)
    }
    
    fetchQuestions()
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    setUser(user)
  }

  const fetchQuestions = async () => {
    const response = await fetch(`/api/questions?topic=${topic}`)
    const data = await response.json()
    
    if (data.questions) {
      // Shuffle questions and take 5
      const shuffled = data.questions.sort(() => Math.random() - 0.5).slice(0, 10)
      setQuestions(shuffled)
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

  const handleTimeUp = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setTimerKey(prev => prev + 1)
    } else {
      setQuizFinished(true)
    }
  }

  const saveScore = async () => {
    if (!user || !playerName.trim() || scoreSaved) return

    // Save player name to localStorage for future quizzes
    localStorage.setItem('quizPlayerName', playerName.trim())

    const response = await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        playerName: playerName.trim(),
        score,
        topic
      })
    })

    const data = await response.json()
    
    if (data.success) {
      setScoreSaved(true)
    }
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayerName(e.target.value)
  }

  const playAgain = () => {
    setCurrentIndex(0)
    setScore(0)
    setQuizFinished(false)
    setTimerKey(prev => prev + 1)
    setScoreSaved(false)
    fetchQuestions()
  }

  const updatePlayerName = () => {
    localStorage.setItem('quizPlayerName', playerName.trim())
    setHasExistingScore(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    )
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">
                {percentage >= 80 ? '🏆' : percentage >= 50 ? '👍' : '📚'}
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
              <p className="text-gray-600">{topicNames[topic]} Quiz</p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-8">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">Your Score</p>
                <p className="text-5xl font-bold text-blue-600 mb-2">{score} / {questions.length}</p>
                <p className="text-lg text-gray-700">{percentage}%</p>
              </div>
            </div>

            {user ? (
              // User is logged in - show name input or auto-save option
              <div className="mb-6">
                {!scoreSaved ? (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter your name for the leaderboard:
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={playerName}
                        onChange={handleNameChange}
                        placeholder="Your name"
                        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={saveScore}
                        disabled={!playerName.trim()}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
                      >
                        Save Score
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Your name will be remembered for future quizzes
                    </p>
                  </>
                ) : (
                  <div className="p-4 bg-green-100 text-green-800 rounded-lg text-center">
                    ✅ Score saved to leaderboard!
                  </div>
                )}
              </div>
            ) : (
              // User is not logged in
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
                <p className="text-yellow-800 mb-2">
                  👤 Login to save your score and appear on the leaderboard!
                </p>
                <button
                  onClick={() => router.push('/')}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Go to Home to Login
                </button>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={playAgain}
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
              <button
                onClick={() => router.push('/leaderboard')}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium"
              >
                Leaderboard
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
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => router.push('/')}
            className="text-gray-600 hover:text-gray-800 transition"
          >
            ← Back to Home
          </button>
          <div className="text-center">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              {topicNames[topic]}
            </span>
          </div>
          <div className="w-20"></div>
        </div>

        {/* Score Display */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Current Score:</span>
            <span className="text-2xl font-bold text-blue-600">{score}</span>
          </div>
        </div>

        {/* Timer */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <Timer 
            seconds={30} 
            onTimeUp={handleTimeUp} 
            resetKey={timerKey}
          />
        </div>

        {/* Quiz Card */}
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