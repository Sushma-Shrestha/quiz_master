import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const topic = searchParams.get('topic')
  
  const supabase = await createClient()
  
  let query = supabase.from('questions').select('*')
  
  if (topic) {
    query = query.eq('topic', topic)
  }
  
  const { data, error } = await query
  
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  
  // Shuffle questions and return 5
  const shuffled = data.sort(() => Math.random() - 0.5).slice(0, 5)
  
  return NextResponse.json({ questions: shuffled })
}