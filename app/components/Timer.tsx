'use client'

import { useEffect, useState } from 'react'

interface TimerProps {
    seconds: number
    onTimeUp: () => void
    resetKey?: number
}

export default function Timer({ seconds, onTimeUp, resetKey }: TimerProps) {
    const [timeLeft, setTimeLeft] = useState(seconds)

    useEffect(() => {
        setTimeLeft(seconds)
    }, [seconds, resetKey])

    useEffect(() => {
        if (timeLeft <= 0) {
            onTimeUp()
            return
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1)
        }, 1000)

        return () => clearInterval(timer)
    }, [timeLeft, onTimeUp])

    const percentage = (timeLeft / seconds) * 100
    const isWarning = timeLeft <= 5

    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-600">Time Remaining</span>
                <span className={`text-2xl font-bold ${isWarning ? 'text-red-500 animate-pulse' : 'text-blue-600'}`}>
                    {timeLeft}s
                </span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className={`h-full transition-all duration-1000 ${isWarning ? 'bg-red-500' : 'bg-blue-600'
                        }`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}
