import { NextRequest, NextResponse } from 'next/server'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    
    if (!id) {
      return NextResponse.json({ error: 'Partition ID is required' }, { status: 400 })
    }

    const response = await fetch(`https://api.ragie.ai/partitions/${id}`, {
      method: 'DELETE',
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
    console.error('Ragie delete partition API error:', error)
    return NextResponse.json({ 
      error: 'Failed to delete partition',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
