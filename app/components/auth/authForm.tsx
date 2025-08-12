'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type FormData = {
  username?: string
  email: string
  password: string
}

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
})

const registerSchema = yup.object().shape({
  username: yup
    .string()
    .min(3, 'Username must be at least 3 characters')
    .required('Username is required'),
  email: yup
    .string()
    .email('Invalid email format')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required')
})

const AuthForm = ({ type = 'login' }) => {
  const [activeTab, setActiveTab] = useState(type)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: yupResolver(activeTab === 'login' ? loginSchema : registerSchema)
  })

  useEffect(() => {
    reset()
  }, [activeTab, reset])

  const onSubmit = async (data: FormData) => {
    if (activeTab === 'register') {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.username,
            email: data.email,
            password: data.password
          })
        })

        const result = await res.json()

        if (res.ok) {
          alert('Registered successfully! Please login.')
          setActiveTab('login')
        } else {
          alert(result.message || 'Registration failed')
        }
      } catch (err) {
        alert('Server error')
      }
    }

    if (activeTab === 'login') {
      try {
        const res = await signIn('credentials', {
          redirect: false,
          email: data.email,
          password: data.password,
          callbackUrl: '/editor'
        })

        if (res?.error) {
          alert('Invalid email or password')
        } else {
          alert('Login successful!')

          router.push('/editor')
        }
      } catch (err) {
        alert('Server error')
      }
    }

    reset()
  }

  const handleGoogleSignIn = async () => {
    await signIn('google', { callbackUrl: '/editor' })
  }

  return (
    <div>
      <div className='flex justify-center mb-4'>
        <button
          className={`px-4 py-2 font-semibold text-md md:text-xl ${
            activeTab === 'login'
              ? 'border-b-2 border-[#ed5360] text-[#ed5360]'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('login')}
        >
          Login
        </button>

        <button
          className={`px-4 py-2 font-semibold text-md md:text-xl ${
            activeTab === 'register'
              ? 'border-b-2 border-[#ed5360] text-[#ed5360]'
              : 'text-gray-500'
          }`}
          onClick={() => setActiveTab('register')}
        >
          Register
        </button>
      </div>

      <form className='flex flex-col' onSubmit={handleSubmit(onSubmit)}>
        {activeTab === 'register' && (
          <div>
            <input
              type='text'
              {...register('username')}
              placeholder='Username'
              className='border py-4 px-4 rounded mb-2 w-full'
            />

            <p className='text-red-500 text-sm'>{errors.username?.message}</p>
          </div>
        )}

        <div>
          <input
            type='email'
            {...register('email')}
            placeholder='Email'
            className='border py-4 px-4 rounded mb-2 w-full'
          />

          <p className='text-red-500 text-sm'>{errors.email?.message}</p>
        </div>

        {/* <div>
          <input
            type='password'
            {...register('password')}
            placeholder='Password'
            className='border py-4 px-4 rounded mb-2 w-full'
          />

          <p className='text-red-500 text-sm'>{errors.password?.message}</p>
        </div> */}
        <div>
          <input
            type='password'
            {...register('password')}
            placeholder='Password'
            className='border py-4 px-4 rounded mb-1 w-full'
          />
          <p className='text-red-500 text-sm mb-1'>
            {errors.password?.message}
          </p>

          {activeTab === 'login' && (
            <div className='text-right mb-3'>
              <Link
                href='/forgot-password'
                className='text-sm text-blue-600 hover:underline'
              >
                Forgot Password?
              </Link>
            </div>
          )}
        </div>

        <button className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white py-3 px-4 rounded mb-3'>
          {activeTab === 'login' ? 'Login' : 'Register'}
        </button>
      </form>

      {/* Google Sign-In */}

      <div className='text-center mt-1'>
        <button
          onClick={handleGoogleSignIn}
          className='border border-gray-300 rounded-md px-4 py-3 w-full flex items-center justify-center gap-3 hover:shadow-sm transition'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            viewBox='0 0 48 48'
            width='30px'
            height='30px'
          >
            <path
              fill='#FFC107'
              d='M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z'
            />

            <path
              fill='#FF3D00'
              d='M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z'
            />

            <path
              fill='#4CAF50'
              d='M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z'
            />

            <path
              fill='#1976D2'
              d='M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z'
            />
          </svg>

          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  )
}

export default AuthForm
