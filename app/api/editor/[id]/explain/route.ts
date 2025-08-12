import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'
import { NextRequest, NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB()

  const resolvedParams = await params
  const docId = resolvedParams.id

  const body = await req.json()
  const { originalText, explanation, startIndex, endIndex } = body

  if (
    !originalText ||
    !explanation ||
    typeof startIndex !== 'number' ||
    typeof endIndex !== 'number'
  ) {
    return NextResponse.json(
      { success: false, message: 'Invalid data: Missing required fields or incorrect types' },
      { status: 400 }
    )
  }

  if (!mongoose.Types.ObjectId.isValid(docId)) {
    return NextResponse.json(
      { success: false, message: 'Invalid document ID format' },
      { status: 400 }
    )
  }

  try {
    const session = await getServerSession(authOptions)
    const userEmail = session?.user?.email?.toLowerCase()

    if (!session || !userEmail) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const doc = await EditorContent.findById(docId)

    if (!doc) {
      return NextResponse.json({ success: false, message: 'Document not found' }, { status: 404 })
    }

    const isOwner = doc.userId === userEmail
    const hasWriteAccess = doc.permissions.some(
      (p: any) => p.email.toLowerCase() === userEmail && p.access === 'write'
    )

    if (!isOwner && !hasWriteAccess) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Write access required' },
        { status: 403 }
      )
    }

    const updated = await EditorContent.findByIdAndUpdate(
      docId,
      {
        $push: {
          explanations: {
            originalText,
            explanation,
            startIndex,
            endIndex,
            createdBy: userEmail,
          },
        },
      },
      { new: true }
    )

    if (!updated) {
      return NextResponse.json(
        { success: false, message: 'Update failed after permission check' },
        { status: 500 }
      )
    }

    const newExplanation = updated.explanations[updated.explanations.length - 1]
    return NextResponse.json({
      success: true,
      data: {
        ...newExplanation.toObject(),
        _id: newExplanation._id.toString(), // ✅ fix serialization
      }
    })
    
  } catch (error) {
    console.error('Error adding explanation:', error)
    return NextResponse.json(
      { success: false, message: 'Server error while saving explanation' },
      { status: 500 }
    )
  }
}
