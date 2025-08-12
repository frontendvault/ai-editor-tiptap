

import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { NextRequest, NextResponse } from 'next/server';
import EditorContent from '@/models/EditorContent';
import connectDB from '@/lib/dbConnect';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const session = await getServerSession({ req, ...authOptions });

    if (!session?.user?.email) {
      return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 });
    }

    const docs = await EditorContent.find({
      $or: [
        { userId: session.user.email.toLowerCase() }, 
        { 'permissions.email': session.user.email.toLowerCase() },
      ],
    })
    
      .sort({ createdAt: -1 })
      .select('_id title');


    return NextResponse.json({ success: true, data: docs });
  } catch (err) {
    console.error('GET /api/docs error:', err);
    return NextResponse.json({ success: false, message: 'Failed to fetch docs' }, { status: 500 });
  }
}

