import { NextRequest, NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const result = await ragie.documents.create({
      file: file,
    });
    
    console.log(result);
    
    return NextResponse.json({ 
      success: true, 
      result 
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ 
      error: 'Upload failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
