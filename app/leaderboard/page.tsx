"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LeaderboardTable from "@/app/components/LeaderboardTable";
import { TOPICS } from "@/lib/quiz/topics";

export default function LeaderboardPage() {
  const router = useRouter();
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [refreshKey, setRefreshKey] = useState(0);

  const topics = [
    { id: "", name: "All Topics" },
    ...TOPICS.map(({ id, name }) => ({ id, name })),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            🏆 Leaderboard
          </h1>
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>
      </header>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic.id)}
              className={`px-6 py-2 rounded-full font-medium transition cursor-pointer ${
                selectedTopic === topic.id
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              {topic.name}
            </button>
          ))}
          <button
            onClick={() => setRefreshKey((prev) => prev + 1)}
            className="ml-auto px-4 py-2 text-blue-600 hover:text-blue-700 transition cursor-pointer"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Leaderboard Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <LeaderboardTable
            topic={selectedTopic || undefined}
            refreshKey={refreshKey}
          />
        </div>
      </section>
    </div>
  );
}
