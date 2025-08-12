import connectDB from '../../../lib/dbConnect'
import EditorContent from '../../../models/EditorContent'
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth' 
import { authOptions } from '@/app/api/auth/[...nextauth]/route' 


export async function GET(req: NextRequest) {
  try {
    await connectDB()

    const data = await EditorContent.find().sort({ createdAt: -1 })
    return NextResponse.json({ success: true, data })
  } catch (err: any) {
    console.error('GET /api/editor error:', err)
    return NextResponse.json(
      { success: false, message: 'Server error', error: err.message },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB()


    const session = await getServerSession(authOptions)
    const userEmail = session?.user?.email?.toLowerCase()

    if (!userEmail) {

      return NextResponse.json({ success: false, message: 'Unauthorized: User not logged in' }, { status: 401 })
    }

    const body = await req.json()


    if (!body.content || typeof body.content !== 'object') {
      return NextResponse.json({ success: false, message: 'Invalid content' }, { status: 400 })
    }


    const doc = await EditorContent.create({
      userId: userEmail, 
      title: body.title || 'Untitled', 
      content: body.content,
      permissions: body.permissions || [], 
      explanations: body.explanations || [], 
      aiChats: body.aiChats || [] 
    })

    return NextResponse.json({ success: true, data: doc }, { status: 201 })
  } catch (err: any) {
    console.error('POST /api/editor error:', err.message)
    return NextResponse.json(
      { success: false, message: 'Document creation failed', error: err.message },
      { status: 500 }
    )
  }
}
