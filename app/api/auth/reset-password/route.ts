

import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/dbConnect'
import { User } from '@/models/User'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  await connectDB()

  const { token, newPassword } = await req.json()

  if (!token || !newPassword) {
    return NextResponse.json(
      { message: 'Token and new password are required' },
      { status: 400 }
    )
  }

  try {
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    })

    if (!user) {
      return NextResponse.json(
        { message: 'Invalid or expired password reset token.' },
        { status: 400 }
      )
    }

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(newPassword, salt)
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    await user.save()

    return NextResponse.json({ message: 'Password has been reset successfully!' })
  } catch (error) {
    console.error('Reset password error:', error)
    return NextResponse.json(
      { message: 'Server error. Please try again.' },
      { status: 500 }
    )
  }
}

