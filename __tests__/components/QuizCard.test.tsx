import { act, fireEvent, render, screen } from '@testing-library/react'
import QuizCard from '@/app/components/QuizCard'

const baseProps = {
  question: 'What is the capital of France?',
  options: ['Paris', 'Berlin', 'Rome', 'Madrid'],
  correctAnswer: 'Paris',
  questionNumber: 1,
  totalQuestions: 10,
}

afterEach(() => {
  jest.useRealTimers()
})

test('calls onAnswer(true) for correct answer after 800ms', () => {
  jest.useFakeTimers()
  const onAnswer = jest.fn()

  render(<QuizCard {...baseProps} onAnswer={onAnswer} />)

  fireEvent.click(screen.getByRole('button', { name: /Paris/i }))
  expect(screen.getByText('✅ Correct!')).toBeInTheDocument()
  expect(onAnswer).not.toHaveBeenCalled()

  act(() => {
    jest.advanceTimersByTime(800)
  })

  expect(onAnswer).toHaveBeenCalledWith(true)
})

test('shows incorrect message and calls onAnswer(false) after 800ms', () => {
  jest.useFakeTimers()
  const onAnswer = jest.fn()

  render(<QuizCard {...baseProps} onAnswer={onAnswer} />)

  fireEvent.click(screen.getByRole('button', { name: /Berlin/i }))
  expect(screen.getByText(/Incorrect\. The correct answer is: Paris/i)).toBeInTheDocument()
  expect(onAnswer).not.toHaveBeenCalled()

  act(() => {
    jest.advanceTimersByTime(800)
  })

  expect(onAnswer).toHaveBeenCalledWith(false)
})

test('prevents double answers while hasAnswered', () => {
  jest.useFakeTimers()
  const onAnswer = jest.fn()

  render(<QuizCard {...baseProps} onAnswer={onAnswer} />)

  fireEvent.click(screen.getByRole('button', { name: /Paris/i }))
  expect(screen.getByRole('button', { name: /Berlin/i })).toBeDisabled()

  fireEvent.click(screen.getByRole('button', { name: /Berlin/i }))

  act(() => {
    jest.advanceTimersByTime(800)
  })

  expect(onAnswer).toHaveBeenCalledTimes(1)
  expect(onAnswer).toHaveBeenCalledWith(true)
})

