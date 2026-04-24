/** @jest-environment node */

import type { NextRequest } from 'next/server'

type BuilderResult = { data: unknown; error: null | { message: string } }

function makeThenableBuilder(result: BuilderResult) {
  type Builder = {
    select: jest.Mock
    eq: jest.Mock
    then: Promise<BuilderResult>['then']
  }

  const builder = {
    select: jest.fn(() => builder),
    eq: jest.fn(() => builder),
    then: (resolve: (v: BuilderResult) => void, reject?: (e: unknown) => void) =>
      Promise.resolve(result).then(resolve, reject),
  } satisfies Builder

  return builder as Builder
}

const createClientMock = jest.fn()

jest.mock('@/lib/supabase/server', () => ({
  createClient: () => createClientMock(),
}))

import { GET } from '@/app/api/questions/route'

afterEach(() => {
  jest.resetAllMocks()
})

test('GET returns 500 when query returns { error }', async () => {
  const builder = makeThenableBuilder({ data: null, error: { message: 'boom' } })
  createClientMock.mockResolvedValue({
    from: () => builder,
  })

  const req = new Request('http://localhost/api/questions?topic=ml') as unknown as NextRequest
  const res = await GET(req)

  expect(res.status).toBe(500)
  expect(await res.json()).toEqual({ error: 'boom' })
})

test('GET applies topic filtering via eq(\"topic\", topic)', async () => {
  const builder = makeThenableBuilder({ data: [], error: null })
  createClientMock.mockResolvedValue({
    from: () => builder,
  })

  const req = new Request('http://localhost/api/questions?topic=cs') as unknown as NextRequest
  await GET(req)

  expect(builder.eq).toHaveBeenCalledWith('topic', 'cs')
})
