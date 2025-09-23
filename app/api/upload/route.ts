import { NextRequest, NextResponse } from 'next/server'
import { ragie } from '@/lib/ragie'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const partition = formData.get('partition') as string
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const result = await ragie.documents.create({
      file: file,
      partition: partition, // Pass the partition to the Ragie API
    });
    
    console.log('Upload result:', result);
    console.log('Partition:', partition);
    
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
