'use client'

import { useState } from 'react'

const questionsData = [
  {
    id: 1,
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"]
  },
  {
    id: 2,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"]
  },
  {
    id: 3,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"]
  }
]

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleOptionClick = () => {
    if (currentIndex < questionsData.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }

  return (<div className="min-h-screen flex items-center justify-center"> <div className="max-w-xl w-full p-6 bg-white shadow rounded"> <h2 className="text-xl font-bold mb-4">
    {questionsData[currentIndex].question} </h2>

    <div className="space-y-2">
      {questionsData[currentIndex].options.map((option, index) => (
        <button
          key={index}
          onClick={handleOptionClick}
          className="w-full p-3 border rounded hover:bg-gray-100"
        >
          {option}
        </button>
      ))}
    </div>
  </div>
  </div>

  )
}
