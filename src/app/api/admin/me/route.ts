import { NextResponse } from 'next/server'

export async function GET() {
  try {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
  } catch (error) {
    console.error('Admin me error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
