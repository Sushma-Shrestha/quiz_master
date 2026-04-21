'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface LeaderboardEntry {
  id: number
  player_name: string
  score: number
  topic: string
  created_at: string
}

export default function LeaderboardPage() {
  const router = useRouter()
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTopic, setSelectedTopic] = useState('All')

  useEffect(() => {
    fetchLeaderboard()
  }, [selectedTopic])

  const fetchLeaderboard = async () => {
    setLoading(true)
    const url = selectedTopic === 'All' 
      ? '/api/leaderboard' 
      : `/api/leaderboard?topic=${selectedTopic.toLowerCase()}`
    
    const response = await fetch(url)
    const data = await response.json()
    
    if (data.leaderboard) {
      setEntries(data.leaderboard)
    }
    setLoading(false)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🏆 Leaderboard
          </h1>
          <button onClick={() => router.push('/')} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
            ← Back to Home
          </button>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 py-8">
        {/* Topic Filter */}
        <div className="flex gap-2 mb-6">
          {['All', 'Math', 'History'].map(topic => (
            <button key={topic} onClick={() => setSelectedTopic(topic)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedTopic === topic ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}>
              {topic}
            </button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            </div>
          ) : entries.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No scores yet. Be the first!</div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="py-3 px-4 text-left">Rank</th>
                  <th className="py-3 px-4 text-left">Player</th>
                  <th className="py-3 px-4 text-left">Score</th>
                  <th className="py-3 px-4 text-left">Topic</th>
                  <th className="py-3 px-4 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                    </td>
                    <td className="py-3 px-4 font-medium">{entry.player_name}</td>
                    <td className="py-3 px-4 font-semibold text-purple-600">{entry.score}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">{entry.topic}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{formatDate(entry.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </main>
  )
}