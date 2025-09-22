import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { userMessage, retrievalText } = await request.json()
    
    if (!userMessage) {
      return NextResponse.json({ error: 'User message is required' }, { status: 400 })
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer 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'
      },
      body: JSON.stringify({
        model: "openai/gpt-5",
        messages: [
          {
            role: "system",
            content: "Use the provided context to answer questions clearly and very concisely, with as minimum words?"
          },
          {
            role: "user",
            content: `${retrievalText}\n\n${userMessage}`
          }
        ],
        temperature: 0
      })
    })

    const result = await response.json()
    
    return NextResponse.json({ 
      success: true, 
      result 
    })

  } catch (error) {
    console.error('OpenRouter API error:', error)
    return NextResponse.json({ 
      error: 'Chat API failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
