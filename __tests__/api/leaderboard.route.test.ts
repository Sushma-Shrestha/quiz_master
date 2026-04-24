/** @jest-environment node */

import type { NextRequest } from 'next/server'

const createClientMock = jest.fn()

jest.mock('@/lib/supabase/server', () => ({
  createClient: () => createClientMock(),
}))

import { GET, POST } from '@/app/api/leaderboard/route'

afterEach(() => {
  jest.resetAllMocks()
})

test('POST returns 401 when user is null', async () => {
  createClientMock.mockResolvedValue({
    auth: {
      getUser: async () => ({ data: { user: null } }),
    },
  })

  const request = new Request('http://localhost/api/leaderboard', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ playerName: 'Alice', score: 10, topic: 'ml' }),
  }) as unknown as NextRequest

  const res = await POST(request)
  expect(res.status).toBe(401)
  expect(await res.json()).toEqual({ error: 'Unauthorized' })
})

test('GET applies topic filtering via eq(\"topic\", topic)', async () => {
  const queryResult = { data: [], error: null }

  type Builder = {
    select: jest.Mock
    order: jest.Mock
    limit: jest.Mock
    eq: jest.Mock
    then: Promise<typeof queryResult>['then']
  }

  const builder = {
    select: jest.fn(() => builder),
    order: jest.fn(() => builder),
    limit: jest.fn(() => builder),
    eq: jest.fn(() => builder),
    then: (resolve: (v: typeof queryResult) => void, reject?: (e: unknown) => void) =>
      Promise.resolve(queryResult).then(resolve, reject),
  } satisfies Builder

  createClientMock.mockResolvedValue({
    from: () => builder,
  })

  const req = new Request('http://localhost/api/leaderboard?topic=ml') as unknown as NextRequest
  await GET(req)

  expect(builder.eq).toHaveBeenCalledWith('topic', 'ml')
})
