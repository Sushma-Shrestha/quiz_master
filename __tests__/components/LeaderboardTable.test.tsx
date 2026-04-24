import { render, screen } from '@testing-library/react'
import LeaderboardTable from '@/app/components/LeaderboardTable'

afterEach(() => {
  jest.restoreAllMocks()
})

test('renders leaderboard rows and includes Topic column when no topic prop', async () => {
  const fetchMock = jest.fn().mockResolvedValue({
    json: async () => ({
      leaderboard: [
        {
          id: 1,
          player_name: 'Alice',
          score: 9,
          topic: 'ml',
          created_at: '2026-04-24T00:00:00.000Z',
        },
      ],
    }),
  } as Response)
  globalThis.fetch = fetchMock as unknown as typeof fetch

  render(<LeaderboardTable />)

  expect(await screen.findByText('Alice')).toBeInTheDocument()
  expect(screen.getByText('Topic')).toBeInTheDocument()
  expect(globalThis.fetch).toHaveBeenCalledWith('/api/leaderboard')
})

test('uses topic filter URL and hides Topic column when topic prop is set', async () => {
  const fetchMock = jest.fn().mockResolvedValue({
    json: async () => ({
      leaderboard: [
        {
          id: 1,
          player_name: 'Bob',
          score: 7,
          topic: 'cs',
          created_at: '2026-04-24T00:00:00.000Z',
        },
      ],
    }),
  } as Response)
  globalThis.fetch = fetchMock as unknown as typeof fetch

  render(<LeaderboardTable topic="cs" />)

  expect(await screen.findByText('Bob')).toBeInTheDocument()
  expect(screen.queryByText('Topic')).not.toBeInTheDocument()
  expect(globalThis.fetch).toHaveBeenCalledWith('/api/leaderboard?topic=cs')
})
