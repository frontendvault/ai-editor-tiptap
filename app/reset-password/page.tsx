'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState } from 'react'

export default function page() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const token = searchParams.get('token') || ''
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newPassword || !confirmPassword) {
      return setError('Both fields are required.')
    }

    if (newPassword !== confirmPassword) {
      return setError('Passwords do not match.')
    }

    try {
      setLoading(true)
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, newPassword }),
      })

      const data = await res.json()

      if (res.ok) {
        setMessage(data.message)
        setError('')
        setTimeout(() => {
          router.push('/login') // redirect to login
        }, 2000)
      } else {
        setError(data.message || 'Something went wrong.')
        setMessage('')
      }
    } catch (err) {
      console.error(err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 px-4'>
      <div className='max-w-md w-full bg-white p-6 rounded shadow'>
        <h2 className='text-xl font-semibold mb-4'>Reset Password</h2>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input
            type='password'
            placeholder='New password'
            className='w-full border px-3 py-2 rounded'
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            type='password'
            placeholder='Confirm new password'
            className='w-full border px-3 py-2 rounded'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && <p className='text-red-500 text-sm'>{error}</p>}
          {message && <p className='text-green-600 text-sm'>{message}</p>}

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700'
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  )
}
