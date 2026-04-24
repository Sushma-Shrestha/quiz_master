'use client'

import { useEffect, useState } from 'react'

interface LeaderboardEntry {
  id: number
  player_name: string
  score: number
  topic: string
  created_at: string
}

interface LeaderboardTableProps {
  topic?: string
  refreshKey?: number
}

export default function LeaderboardTable({ topic, refreshKey }: LeaderboardTableProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function fetchLeaderboard() {
      setLoading(true)
      try {
        const url = topic ? `/api/leaderboard?topic=${topic}` : '/api/leaderboard'
        const response = await fetch(url)
        const data: { leaderboard?: LeaderboardEntry[] } = await response.json()

        if (!cancelled && data.leaderboard) {
          setEntries(data.leaderboard)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void fetchLeaderboard()
    return () => {
      cancelled = true
    }
  }, [topic, refreshKey])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No scores yet. Be the first to play!
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Rank</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Player</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Score</th>
            {!topic && <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Topic</th>}
            <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Date</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => (
            <tr key={entry.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
              <td className="py-3 px-4">
                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
              </td>
              <td className="py-3 px-4 font-medium text-gray-800">{entry.player_name}</td>
              <td className="py-3 px-4">
                <span className="font-semibold text-blue-600">{entry.score}</span>
              </td>
              {!topic && (
                <td className="py-3 px-4">
                  <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">
                    {entry.topic}
                  </span>
                </td>
              )}
              <td className="py-3 px-4 text-sm text-gray-500">{formatDate(entry.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
