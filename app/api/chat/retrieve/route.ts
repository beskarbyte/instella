import { NextRequest, NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function POST(request: NextRequest) {
  try {
    const { query, partition } = await request.json()
    
    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 })
    }

    const retrieveParams: any = {
      query: query,
    }

    // Add partition if provided
    if (partition) {
      retrieveParams.partition = partition
    }

    const result = await ragie.retrievals.retrieve(retrieveParams);

    console.log(result);
    
    return NextResponse.json({ 
      success: true, 
      result 
    })

  } catch (error) {
    console.error('Retrieval error:', error)
    return NextResponse.json({ 
      error: 'Retrieval failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
