import { NextRequest, NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const documentId = searchParams.get('documentId')
    const partition = searchParams.get('partition')
    
    if (!documentId) {
      return NextResponse.json({ error: 'Document ID is required' }, { status: 400 })
    }

    const result = await ragie.documents.delete({
      documentId: documentId,
      partition: partition || undefined,
    });

    console.log(result);
    
    return NextResponse.json({ 
      success: true, 
      result 
    })

  } catch (error) {
    console.error('Delete document error:', error)
    return NextResponse.json({ 
      error: 'Failed to delete document',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
