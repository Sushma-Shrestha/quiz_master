'use client'

import { useEffect, useState } from 'react'

interface TimerProps {
seconds: number
onTimeUp: () => void
}

export default function Timer({ seconds, onTimeUp }: TimerProps) {
const [timeLeft, setTimeLeft] = useState(seconds)

useEffect(() => {
setTimeLeft(seconds)
}, [seconds])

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

return ( <div className="mb-4 text-center"> <span className="text-2xl font-bold text-blue-600">
{timeLeft}s </span> </div>
)
}
