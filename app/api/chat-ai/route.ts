import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({ message: ' Chat AI route is working!' })
}

export async function POST(req: NextRequest) {
  try {
    const { content, query } = await req.json()

    if (!query || !content) {
      return NextResponse.json({ success: false, message: 'Missing input' }, { status: 400 })
    }

    // Check for missing API key
    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { success: false, message: 'Missing GROQ_API_KEY in environment variables' },
        { status: 500 }
      )
    }

    const systemPrompt = `You are an assistant. Help the user answer questions based on the following content:\n\n"${content}"\n\nNow answer: ${query}`

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }, // added proper separation for clarity
        ],
        temperature: 0.7,
      }),
    })

    // Log if Groq fails
    if (!response.ok) {
      const error = await response.text()
      console.error('Groq API Error:', error)
      return NextResponse.json({ message: 'Failed to fetch from Groq.' }, { status: 500 })
    }

    const data = await response.json()

    return NextResponse.json({
      result: data?.choices?.[0]?.message?.content || 'No response from AI.',
    })
    
  } catch (err: any) {
    console.error('Chat AI Error:', err)
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}



