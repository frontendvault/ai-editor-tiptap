import { NextResponse } from 'next/server'
import connectDB from '@/lib/dbConnect'
import { User } from '@/models/User'
import crypto from 'crypto'
import nodemailer from 'nodemailer'

export async function POST (req: Request) {
  try {
    await connectDB()
    const { email } = await req.json()

    if (!email) {
      return NextResponse.json(
        { message: 'Email is required' },
        { status: 400 }
      )
    }

    const user = await User.findOne({ email })

    if (!user) {
      return NextResponse.json(
        {
          message:
            'If an account with that email exists, a password reset link has been sent.'
        },
        { status: 200 }
      )
    }

    const resetToken = crypto.randomBytes(32).toString('hex')
    const passwordResetToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex')
    const passwordResetExpires = Date.now() + 3600000 // 1 hour

    user.passwordResetToken = passwordResetToken
    user.passwordResetExpires = new Date(passwordResetExpires)
    await user.save()

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: user.email,
      subject: 'Password Reset Request',
      html: `
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <p><a href="${resetUrl}">Reset My Password</a></p>
        <p>This link is valid for 1 hour.</p>
        <p>If you did not request a password reset, please ignore this email.</p>
      `,
      text: `Reset your password using this link: ${resetUrl}`
    })

    return NextResponse.json({
      message:
        'If an account with that email exists, a password reset link has been sent to your email.'
    })
  } catch (error) {
    console.error('Forgot password API error:', error)
    return NextResponse.json(
      { message: 'Server error. Please try again.' },
      { status: 500 }
    )
  }
}
