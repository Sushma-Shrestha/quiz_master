"use client";

import type { User } from "@supabase/supabase-js";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import AuthButton from "./components/AuthButton";
import LeaderboardTable from "./components/LeaderboardTable";
import { createClient } from "@/lib/supabase/client";
import { TOPICS } from "@/lib/quiz/topics";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [personalBest, setPersonalBest] = useState<Record<string, number>>({});
  const supabase = useMemo(() => createClient(), []);

  const fetchPersonalBest = useCallback(async () => {
    const response = await fetch("/api/personal-best");
    const data: { personalBest?: Record<string, number> } =
      await response.json();
    setPersonalBest(data.personalBest ?? {});
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        void fetchPersonalBest();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        void fetchPersonalBest();
      } else {
        setPersonalBest({});
      }
    });

    return () => subscription.unsubscribe();
  }, [fetchPersonalBest, supabase]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🎯 QuizMaster
          </h1>
          <AuthButton />
        </div>
      </header>

      {user && (
        <section className="max-w-4xl mx-auto px-4 pt-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🏅</span>
              <h3 className="text-xl font-bold text-gray-800">
                Your Personal Best
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {TOPICS.map((topic) => {
                const bg =
                  topic.id === "ml"
                    ? "from-purple-50 to-pink-50"
                    : topic.id === "cs"
                      ? "from-blue-50 to-cyan-50"
                      : "from-gray-50 to-gray-100";

                const text =
                  topic.id === "ml"
                    ? "text-purple-600"
                    : topic.id === "cs"
                      ? "text-blue-600"
                      : "text-gray-700";

                return (
                  <div
                    key={topic.id}
                    className={`bg-gradient-to-r ${bg} rounded-xl p-4`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{topic.emoji}</span>
                      <span className="font-medium text-gray-700">
                        {topic.name}
                      </span>
                    </div>
                    <p className={`text-3xl font-bold ${text}`}>
                      {personalBest[topic.id] ?? 0}
                      <span className="text-sm text-gray-500 ml-1">/10</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Choose Your Challenge
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Select a topic below to start your quiz journey!
        </p>

        {/* Topic Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {TOPICS.map((topic) => (
            <Link key={topic.id} href={`/quiz/${topic.id}`}>
              <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-105 cursor-pointer">
                <div className={`h-2 bg-gradient-to-r ${topic.color}`} />
                <div className="p-8">
                  <div className="text-6xl mb-4">{topic.emoji}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {topic.name}
                  </h3>
                  <p className="text-gray-600">{topic.description}</p>
                  <div className="mt-6 inline-flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform">
                    Start Quiz →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Leaderboard Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-800">
              🏆 Global Leaderboard
            </h3>
            <Link
              href="/leaderboard"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View All →
            </Link>
          </div>
          <LeaderboardTable />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>QuizMaster - Test your knowledge across multiple topics!</p>
      </footer>
    </main>
  );
}
