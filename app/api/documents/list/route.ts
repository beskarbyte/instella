import { NextRequest, NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const partition = searchParams.get('partition') || '';

    const result:any = await ragie.documents.list({partition: partition});

    const documents:any = []

    for await (const page of result?.result?.documents) {
        documents.push(page);
    }
    return NextResponse.json({ 
      success: true, 
      data: documents 
    })

  } catch (error) {
    console.error('List documents error:', error)
    return NextResponse.json({ 
      error: 'Failed to list documents',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
