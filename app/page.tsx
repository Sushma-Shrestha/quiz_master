'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import AuthButton from '../app/components/AuthButton'
import { createClient } from '@/lib/supabase/client'
import { useState, useEffect } from 'react'

export default function Home() {

  const [user, setUser] = useState<object | null>(null)
  const [playerName, setPlayerName] = useState('')
  const [scoreSaved, setScoreSaved] = useState(false)
  const supabase = createClient()

  const router = useRouter()

  const topics = [
    { 
      id: 'ml', 
      name: 'Machine Learning', 
      emoji: '🤖', 
      color: 'from-purple-500 to-pink-600',
      description: 'Test your knowledge of AI, neural networks, and ML concepts!'
    },
    { 
      id: 'cs', 
      name: 'Computer Science', 
      emoji: '💻', 
      color: 'from-blue-500 to-cyan-600',
      description: 'Core CS fundamentals: algorithms, data structures, and programming!'
    }
  ]

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
    })
    // fetchQuestions()
  }, [])





  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🎯 Quiz Master
          </h1>
          <AuthButton />
        </div>
        <Link href="/leaderboard" className="text-blue-600 hover:underline">
          View Leaderboard →
        </Link>
      </header>

      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Choose Your Topic
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Select a topic below to start your quiz!
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => router.push(`/quiz/${topic.id}`)}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-105"
            >
              <div className={`h-2 bg-gradient-to-r ${topic.color}`} />
              <div className="p-8">
                <div className="text-6xl mb-4">{topic.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{topic.name}</h3>
                <p className="text-gray-600">{topic.description}</p>
                <div className="mt-6 inline-flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform">
                  Start Quiz →
                </div>
              </div>
            </button>
          ))}
          


          {!user && (
            <p className="text-gray-500 mb-4">Login to save your score!</p>
          )}

        </div>
      </section>
    </main>
  )
}