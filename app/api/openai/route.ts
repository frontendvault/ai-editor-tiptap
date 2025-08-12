  import { NextRequest, NextResponse } from "next/server"

  export async function POST(req: NextRequest) {
    try {
      const { prompt } = await req.json()

      if (!prompt) {
        return NextResponse.json({ success: false, message: 'Prompt is required' }, { status: 400 })
      }

      // console.log(' Prompt received:', prompt)

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama3-70b-8192',
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7
        })
      })

      const data = await response.json()
      // console.log(' Groq API raw response:', data)

      if (!data || !data.choices || !data.choices[0]) {
        return NextResponse.json(
          { success: false, message: 'Invalid response from Groq', full: data },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        result: data.choices[0].message.content
      })
    } catch (err: any) {
      console.error(' Groq error:', err)
      return NextResponse.json(
        { success: false, message: 'Groq API Error', error: err.message },
        { status: 500 }
      )
    }
  }

