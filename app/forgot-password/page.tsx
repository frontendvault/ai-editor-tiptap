'use client'

import { useState } from 'react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    const data = await res.json()

    setSuccess(res.ok)
    setMessage(data.message || 'Something went wrong.')
  }

  return (
    <div className='flex justify-center items-center min-h-screen bg-gray-100'>
      <form onSubmit={handleSubmit} className='bg-white p-8 rounded shadow-md w-full max-w-md'>
        <h2 className='text-2xl font-semibold mb-4 '>Forgot Password</h2>

        <input
          type='email'
          placeholder='Enter your email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full border px-4 py-2 rounded mb-4'
          required
        />

        <button
          type='submit'
          className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white w-full py-2 rounded'
        >
          Send Reset Link
        </button>

        {message && (
          <p className={`mt-4 text-sm text-center ${success ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
      </form>
    </div>
  )
}
