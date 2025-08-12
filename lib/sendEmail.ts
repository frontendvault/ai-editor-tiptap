import nodemailer from 'nodemailer'

interface ShareEmailProps {
  to: string
  docId: string
  access: 'read' | 'write'
}

export async function sendShareEmail({ to, docId, access }: ShareEmailProps) {
  const baseUrl =
    process.env.NODE_ENV === 'production'
      ? process.env.NEXT_PUBLIC_DOMAIN
      : 'http://localhost:3000'

  const link = `${baseUrl}/editor/${docId}?access=${access}`

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    const info = await transporter.sendMail({
      from: `"Tiptap Docs" <${process.env.SMTP_USER}>`, // ✅ MATCH THIS TO YOUR SMTP_USER
      to,
      subject: 'Document Share Access',
      text: `You have been granted ${access.toUpperCase()} access to a document. Open it here: ${link}`,
      html: `<p>You have been granted <strong>${access.toUpperCase()}</strong> access to a document.</p>
             <p>Open it here: <a href="${link}">${link}</a></p>`,
    })

    console.log('Email sent:', info.messageId)
    return info
  } catch (error) {
    console.error('Email send failed:', error)
    throw new Error('Failed to send email')
  }
}


// import nodemailer from 'nodemailer'

// interface ShareEmailProps {
//   to: string
//   docId: string
//   access: 'read' | 'write'
// }

// export async function sendShareEmail({ to, docId, access }: ShareEmailProps) {
//   // Use localhost in development, your domain in production
//   const baseUrl =
//     process.env.NODE_ENV === 'production'
//       ? process.env.NEXT_PUBLIC_DOMAIN // e.g. https://learnza
//       : 'http://localhost:3000'

//   const link = `${baseUrl}/editor/${docId}?access=${access}`

//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: process.env.SMTP_USER,
//       pass: process.env.SMTP_PASS,
//     },
//   })

//   try {
//     const info = await transporter.sendMail({
//       from: '"Tiptap Docs" <noreply@yourdomain.com>',
//       to,
//       subject: 'Document Share Access',
//       text: `You have been granted ${access.toUpperCase()} access to a document. Open it here: ${link}`,
//       html: `<p>You have been granted <strong>${access.toUpperCase()}</strong> access to a document.</p>
//              <p>Open it here: <a href="${link}">${link}</a></p>`,
//     })

//     console.log('Email sent:', info.messageId)
//     return info
//   } catch (error) {
//     console.error('Email send failed:', error)
//     throw new Error('Failed to send email')
//   }
// }
