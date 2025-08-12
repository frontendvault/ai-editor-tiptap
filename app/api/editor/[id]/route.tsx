import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export async function PUT(req: NextRequest, context: { params: { id: string } }) {
  const { id } = context.params

  await connectDB()

  try {
    const session = await getServerSession(authOptions)
    const userEmail = session?.user?.email?.toLowerCase()

    if (!userEmail) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const existingDoc = await EditorContent.findById(id)
    if (!existingDoc) {
      return NextResponse.json(
        { success: false, message: 'Document not found' },
        { status: 404 }
      )
    }

    // FIX: Compare existingDoc.userId with userEmail for consistency
    const isOwner = existingDoc.userId === userEmail
    const hasWriteAccess = existingDoc.permissions.some(
      (p: any) => p.email.toLowerCase() === userEmail && p.access === 'write'
    )

    if (!isOwner && !hasWriteAccess) {
      return NextResponse.json(
        { success: false, message: 'Forbidden: Read-only access' },
        { status: 403 }
      )
    }

    const body = await req.json()

    // Validate title
    if (!body.title || typeof body.title !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Invalid title' },
        { status: 400 }
      )
    }

    // Validate content
    if (!body.content || typeof body.content !== 'object' || Array.isArray(body.content)) {
      return NextResponse.json(
        { success: false, message: 'Invalid content' },
        { status: 400 }
      )
    }

    const updatePayload: any = {
      title: body.title.trim().slice(0, 100),
      content: body.content
    }

    if (Array.isArray(body.permissions)) {
      updatePayload.permissions = body.permissions
    }

    if (Array.isArray(body.explanations)) {
      updatePayload.explanations = body.explanations
    }

    if (Array.isArray(body.aiChats)) {
      updatePayload.aiChats = body.aiChats
    }

    const updated = await EditorContent.findByIdAndUpdate(id, updatePayload, {
      new: true
    })

    return NextResponse.json({ success: true, data: updated })
  } catch (err: any) {
    console.error('PUT error:', err.message)
    return NextResponse.json(
      { success: false, message: 'Update failed', error: err.message },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest, context: { params: { id: string } }) {
  const { id } = context.params

  await connectDB()

  try {
    const session = await getServerSession(authOptions)
    const userEmail = session?.user?.email?.toLowerCase()
    // const userId = session?.user?.id // Not directly used for isOwner if userId in DB is email

    const doc = await EditorContent.findById(id)

    if (!doc) {
      return NextResponse.json(
        { success: false, message: 'Document not found' },
        { status: 404 }
      )
    }

    // FIX: Compare doc.userId with userEmail for consistency
    const isOwner = doc.userId === userEmail
    const hasReadOrWriteAccess = doc.permissions.some(
      (p: any) => p.email.toLowerCase() === userEmail && ['read', 'write'].includes(p.access)
    )

    // Only allow access if user is owner or has explicit permission
    if (!isOwner && !hasReadOrWriteAccess) {
      return NextResponse.json(
        { success: false, message: 'You do not have permission to view this document.' },
        { status: 403 }
      )
    }

    const editable = isOwner || doc.permissions.some(
      (p: any) => p.email.toLowerCase() === userEmail && p.access === 'write'
    )

    return NextResponse.json({
      success: true,
      data: {
        _id: doc._id,
        title: doc.title,
        content: doc.content,
        explanations: doc.explanations || [],
        permissions: doc.permissions || [],
        aiChats: doc.aiChats || [],
        editable,
        isOwner 
      }
    })
  } catch (err: any) {
    console.error('GET error:', err.message)
    return NextResponse.json(
      { success: false, message: 'Fetch failed', error: err.message },
      { status: 500 }
    )
  }
}
