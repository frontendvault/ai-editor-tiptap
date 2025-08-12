import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect()

    const { id } = await context.params
    const { role, message } = await req.json()

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ message: 'Invalid document ID' }, { status: 400 })
    }

    if (!role || !['user', 'assistant'].includes(role)) {
      return NextResponse.json({ message: 'Invalid role' }, { status: 400 })
    }

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ message: 'Message must be a string' }, { status: 400 })
    }

    const doc = await EditorContent.findById(id)
    if (!doc) {
      return NextResponse.json({ message: 'Document not found' }, { status: 404 })
    }

    doc.aiChats.push({ role, message })
    await doc.save()

    console.log('[✅ Chat Saved]', { role, message })
    return NextResponse.json({ success: true, message: 'Chat saved successfully' })
  } catch (error) {
    console.error('[Chat Save Error]', error)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect()

    const { id } = await context.params

    if (!id || typeof id !== 'string') {
      return NextResponse.json({ message: 'Invalid document ID' }, { status: 400 })
    }

    const doc = await EditorContent.findById(id).select('aiChats')

    if (!doc) {
      return NextResponse.json({ message: 'Document not found' }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: doc.aiChats || [] })
  } catch (error) {
    console.error('[Chat Load Error]', error)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}



