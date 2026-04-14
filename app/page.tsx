'use client'

import { useState } from 'react'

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
}
]

export default function Home() {
const [currentIndex, setCurrentIndex] = useState(0)
const [score, setScore] = useState(0)
const [selectedOption, setSelectedOption] = useState<string | null>(null)
const [hasAnswered, setHasAnswered] = useState(false)

const handleOptionClick = (option: string) => {
if (hasAnswered) return

setSelectedOption(option)
setHasAnswered(true)

const isCorrect = option === questionsData[currentIndex].correct_answer

if (isCorrect) {
  setScore(prev => prev + 1)
}

setTimeout(() => {
  if (currentIndex < questionsData.length - 1) {
    setCurrentIndex(prev => prev + 1)
    setSelectedOption(null)
    setHasAnswered(false)
  }
}, 800)

}

return ( <div className="min-h-screen flex items-center justify-center"> <div className="max-w-xl w-full p-6 bg-white shadow rounded">

    <div className="mb-4 flex justify-between">
      <span>Question {currentIndex + 1}</span>
      <span>Score: {score}</span>
    </div>

    <h2 className="text-xl font-bold mb-4">
      {questionsData[currentIndex].question}
    </h2>

    <div className="space-y-2">
      {questionsData[currentIndex].options.map((option, index) => (
        <button
          key={index}
          onClick={() => handleOptionClick(option)}
          disabled={hasAnswered}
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
