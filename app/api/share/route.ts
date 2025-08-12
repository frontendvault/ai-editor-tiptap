import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'
import { sendShareEmail } from '@/lib/sendEmail'


type Permission = {
  email: string
  access: 'read' | 'write'
}


export async function POST(req: NextRequest) {
  await connectDB()

  try {
    const { docId, email: rawEmail, access, action, content, userEmail, title } = await req.json()
    const email = rawEmail?.trim().toLowerCase()

    if (!docId) {
      return NextResponse.json({ success: false, message: 'Missing document ID' }, { status: 400 })
    }

    const doc = await EditorContent.findById(docId)
    if (!doc) {
      return NextResponse.json({ success: false, message: 'Document not found' }, { status: 404 })
    }

    //  ACTION: Share Document
    if (action === 'share') {
      if (!email || !['read', 'write'].includes(access)) {
        return NextResponse.json({ success: false, message: 'Invalid email or access level' }, { status: 400 })
      }

      const existing = doc.permissions.find(
        (p: Permission) => p.email.toLowerCase() === email
      )

      if (!existing) {
        doc.permissions.push({ email, access })
        await doc.save()
        await sendShareEmail({ to: email, docId, access })

        return NextResponse.json({ success: true, message: 'Document shared successfully' })
      }

      return NextResponse.json({ success: false, message: 'User already has access' }, { status: 409 })
    }

    // ✏️ ACTION: Update Document Content
    if (action === 'update') {
      const requesterEmail = userEmail?.trim().toLowerCase()
      if (!requesterEmail || !content) {
        return NextResponse.json({ success: false, message: 'Missing userEmail or content' }, { status: 400 })
      }

      const hasWriteAccess =
        doc.userId === requesterEmail ||
        doc.permissions.some(
          (p: Permission) =>
            p.email.toLowerCase() === requesterEmail && p.access === 'write'
        )

      if (!hasWriteAccess) {
        return NextResponse.json(
          { success: false, message: 'You have read-only access' },
          { status: 403 }
        )
      }

      doc.content = content
      if (title) doc.title = title 
      await doc.save()

      const isOwner = doc.userId === requesterEmail

      return NextResponse.json({
        success: true,
        message: 'Document updated',
        data: doc,
        isOwner 
      })
      
    }

    return NextResponse.json({ success: false, message: 'Invalid action' }, { status: 400 })
  } catch (err: any) {
    console.error('Error in /api/share:', err)
    return NextResponse.json(
      { success: false, message: 'Server error', error: err.message },
      { status: 500 }
    )
  }
}



