'use client'

import { useSession, signOut } from 'next-auth/react'
import { useState, useEffect } from 'react'
import { FaUserCircle } from 'react-icons/fa'
import Modal from '@/app/components/ui/Modal'
import AuthForm from '@/app/components/auth/authForm'

const Profile = () => {
  const { data: session, status } = useSession()
  const [form, setForm] = useState({ name: '', email: '' })
  const [message, setMessage] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [authType, setAuthType] = useState<'login' | 'register'>('login')

  useEffect(() => {
    if (session?.user) {
      setForm({
        name: session.user.name || '',
        email: session.user.email || ''
      })
    }
  }, [session])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleUpdate = async () => {
    try {
      const res = await fetch('/api/user/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      const data = await res.json()
      if (data.success) {
        setMessage(' Profile updated successfully')
      } else {
        setMessage(data.message)
      }
    } catch (err) {
      setMessage('Failed to update profile')
    }
  }

  if (status === 'loading') return <p>Loading...</p>

  if (!session) {
    return (
      <div className='max-w-md mx-auto mt-10 p-6 bg-white rounded text-center'>
        <FaUserCircle size={50} className='mx-auto mb-4 text-gray-400' />
        <p className='mb-4 text-lg'>You are not logged in.</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white px-4 py-2 rounded'
        >
          Login
        </button>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <AuthForm type={authType} />
        </Modal>
      </div>
    )
  }

  return (
    <div className='max-w-md mx-auto   bg-white rounded '>
      <h1 className='text-2xl font-bold mb-4'>Profile Setting</h1>

      <div className='flex items-center mb-5 bg-gradient-to-r from-[#ED5360] via-[#f07F62] to-[#f7bd66] p-3 rounded-2xl border border-orange-500'>
      <FaUserCircle  className='text-white text-3xl md:text-7xl'/>
        <p className='text-white ml-4'>{form.name}</p>
      </div>

      <input
        type='text'
        name='name'
        placeholder='Display Name'
        value={form.name}
        onChange={handleChange}
        className='w-full mb-3 p-2 border rounded'
      />

      <input
        type='email'
        name='email'
        placeholder='Email'
        value={form.email}
        onChange={handleChange}
        className='w-full mb-3 p-2 border rounded'
      />

      <div className='flex gap-4 items-center'>
        <button
          onClick={handleUpdate}
          className=' bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white text-base px-4 py-2 rounded-full '
        >
          Save Changes
        </button>

        <button
          onClick={() => signOut({ callbackUrl: '/editor' })}
          className=' w-auto bg-gray-600 text-white px-4 py-2 text-base hover:bg-gray-700 rounded-full'
        >
          Logout
        </button>
      </div>

      {message && <p className='mt-4 text-sm'>{message}</p>}
    </div>
  )
}

export default Profile