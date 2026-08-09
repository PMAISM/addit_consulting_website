import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const data = await req.json()
  const url = process.env.GOOGLE_SHEET_URL

  if (!url) {
    return NextResponse.json({ error: 'Not configured' }, { status: 500 })
  }

  const res = await fetch(url, {
    method: 'POST',
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Sheet error' }, { status: 502 })
  }

  return NextResponse.json({ success: true })
}
