import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'
import { NextRequest, NextResponse } from 'next/server'
import mongoose from 'mongoose'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; explanationId: string }> }
) {
  await connectDB()

  const { id: docId, explanationId } = await params

  if (
    !mongoose.Types.ObjectId.isValid(docId) ||
    !mongoose.Types.ObjectId.isValid(explanationId)
  ) {
    return NextResponse.json(
      { success: false, message: 'Invalid document or explanation ID' },
      { status: 400 }
    )
  }

  try {
    const doc = await EditorContent.findById(docId)
    if (!doc) {
      return NextResponse.json({ success: false, message: 'Document not found' }, { status: 404 })
    }

    const explanation = doc.explanations.find(
      (exp: any) => exp._id.toString() === explanationId
    )

    if (!explanation) {
      return NextResponse.json({ success: false, message: 'Explanation not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true, explanation })
  } catch (err) {
    console.error('[API] Failed to fetch explanation:', err)
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 })
  }
}
