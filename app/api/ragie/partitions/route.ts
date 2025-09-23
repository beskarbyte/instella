import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const response = await fetch('https://api.ragie.ai/partitions', {
      method: 'GET',
      headers: {
        'authorization': `Bearer ${process.env.RAGIE_BEARER_TOKEN}`
      }
    })

    if (!response.ok) {
      throw new Error(`Ragie API error: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json({ 
      success: true, 
      data 
    })

  } catch (error) {
    console.error('Ragie partitions API error:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch partitions',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json()
    
    if (!name) {
      return NextResponse.json({ error: 'Partition name is required' }, { status: 400 })
    }

    const response = await fetch('https://api.ragie.ai/partitions', {
      method: 'POST',
      headers: {
        'authorization': `Bearer ${process.env.RAGIE_BEARER_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name })
    })

    if (!response.ok) {
      throw new Error(`Ragie API error: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json({ 
      success: true, 
      data 
    })

  } catch (error) {
    console.error('Ragie create partition API error:', error)
    return NextResponse.json({ 
      error: 'Failed to create partition',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}