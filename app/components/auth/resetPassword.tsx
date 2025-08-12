'use client' 

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';

type ResetPasswordFormData = {
  password: string;
  confirmPassword: string;
};

const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('New password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
});

const ResetPasswordPage = () => {
  const router = useRouter();
  const { token } = router.query; 
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ResetPasswordFormData>({
    resolver: yupResolver(resetPasswordSchema),
  });

  useEffect(() => {
    if (!token && router.isReady) {
      setMessage('Invalid or missing reset token.');
      setIsSuccess(false);
    }
  }, [token, router.isReady]);


  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) {
      setMessage('Reset token is missing.');
      setIsSuccess(false);
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, newPassword: data.password }),
      });

      const result = await res.json();

      if (res.ok) {
        setMessage(result.message || 'Password has been reset successfully!');
        setIsSuccess(true);
        reset(); 
        setTimeout(() => {
          router.push('/login'); 
        }, 3000);
      } else {
        setMessage(result.message || 'Failed to reset password. The token might be invalid or expired.');
        setIsSuccess(false);
      }
    } catch (err) {
      console.error('Reset password error:', err);
      setMessage('Server error. Please try again.');
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white p-8 rounded shadow-md w-full max-w-md'>
        <h1 className='text-2xl font-bold mb-6 text-center'>Reset Password</h1>

        {message && (
          <p className={`mb-4 text-center ${isSuccess ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}

        {!isSuccess && ( 
          <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col'>
            <div className='mb-4'>
              <label htmlFor='password'>New Password</label>
              <input
                type='password'
                id='password'
                {...register('password')}
                placeholder='Enter new password'
                className='border py-2 px-3 rounded w-full mt-1'
              />
              <p className='text-red-500 text-sm'>{errors.password?.message}</p>
            </div>

            <div className='mb-6'>
              <label htmlFor='confirmPassword'>Confirm New Password</label>
              <input
                type='password'
                id='confirmPassword'
                {...register('confirmPassword')}
                placeholder='Confirm new password'
                className='border py-2 px-3 rounded w-full mt-1'
              />
              <p className='text-red-500 text-sm'>{errors.confirmPassword?.message}</p>
            </div>

            <button
              type='submit'
              className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white py-2 px-4 rounded mb-3'
              disabled={loading}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPasswordPage;