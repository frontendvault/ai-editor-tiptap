import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import connectDB from '@/lib/dbConnect'
import { User } from '@/models/User'


export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ success: false, message: 'Not authenticated' }, { status: 401 })
  }

  const { name, email } = await req.json()
  if (!name || !email) {
    return NextResponse.json({ success: false, message: 'Missing name or email' }, { status: 400 })
  }

  try {
    await connectDB()
    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { name, email },
      { new: true }
    )
    return NextResponse.json({ success: true, user })
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 })
  }
}
