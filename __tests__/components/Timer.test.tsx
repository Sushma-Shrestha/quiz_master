import { act, render, screen } from '@testing-library/react'
import Timer from '@/app/components/Timer'

afterEach(() => {
  jest.useRealTimers()
})

test('calls onTimeUp once even if time advances past 0', () => {
  jest.useFakeTimers()
  const onTimeUp = jest.fn()

  render(<Timer seconds={3} onTimeUp={onTimeUp} />)

  act(() => {
    jest.advanceTimersByTime(10_000)
  })

  expect(onTimeUp).toHaveBeenCalledTimes(1)
})

test('shows warning styling when timeLeft <= 5', () => {
  jest.useFakeTimers()
  const onTimeUp = jest.fn()

  render(<Timer seconds={6} onTimeUp={onTimeUp} />)

  const counter = screen.getByText('6s')
  expect(counter).toHaveClass('text-blue-600')

  act(() => {
    jest.advanceTimersByTime(1000)
  })

  expect(screen.getByText('5s')).toHaveClass('text-red-500')
})

