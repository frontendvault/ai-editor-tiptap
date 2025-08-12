
import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const deleted = await EditorContent.findByIdAndDelete(params.id)

    if (!deleted) {
      return NextResponse.json(
        { success: false, message: 'Document not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('DELETE error:', err.message)
    return NextResponse.json(
      { success: false, message: 'Delete failed', error: err.message },
      { status: 500 }
    )
  }
}
