// pages/api/editor/[id]/ai-chat.ts

import { NextApiRequest, NextApiResponse } from 'next'
import dbConnect from '@/lib/dbConnect'
import EditorContent from '@/models/EditorContent'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' })
  }

  try {
    await dbConnect()

    const { id } = req.query
    const { role, message } = req.body

    if (!id || typeof id !== 'string') {
      return res.status(400).json({ message: 'Invalid document ID' })
    }

    const doc = await EditorContent.findById(id)
    if (!doc) {
      return res.status(404).json({ message: 'Document not found' })
    }

    doc.aiChats.push({ role, message })
    await doc.save()

    console.log('[✅ Chat Saved]', { role, message })
    return res.status(200).json({ success: true, message: 'Chat saved successfully' })
  } catch (error) {
    console.error('[❌ Chat Save Error]', error)
    return res.status(500).json({ message: 'Server error' })
  }
}

