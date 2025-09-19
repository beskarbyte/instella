import { NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function GET() {
  try {
    const result:any = await ragie.documents.list();

    const documents:any = []
    console.log(1, result)
    for await (const page of result?.result?.documents) {
        documents.push(page);
    }
    return NextResponse.json({ 
      success: true, 
      documents 
    })

  } catch (error) {
    console.error('List documents error:', error)
    return NextResponse.json({ 
      error: 'Failed to list documents',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
