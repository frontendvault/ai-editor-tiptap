import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa'
import { FaXTwitter } from "react-icons/fa6";


const Footer = () => {
  return (
    <div className='bg-[#0b0c1f]  text-white'>
      <div className='border-b border-gray-800 container grid md:grid-cols-2 gap-6 mx-auto px-8 md:px-0'>
        <div className=' md:pb-8 md:border-r border-gray-800 md:pr-[300px]  '>
          <Image
            src='/learnza-logo.svg'
            alt='Start with your big idea and hit submit.'
            width={385}
            height={86}
            className='rounded-lg pr-24 md:px-0 mt-24'
          />
          <p className='mt-4 text-gray-500'>
            No more boring slides. No more blank stares. With our AI-powered
            platform, you'll turn lessons into stories that grab attention and
            keep it.
          </p>
          <div className='pb-4 md:mb-14'>
            <p className='mt-8 mb-4'>Follow Us</p>
            <div className='flex gap-2'>
              <a
                href='/'
                className='h-10 w-10 md:h-[64px] md:w-[64px] rounded-full bg-[#242536] text-white flex items-center justify-center text-lg md:text-3xl bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-black duration-200 ease-in-out'
              >
                <FaFacebookF />
              </a>
              <a
                href='/'
                className='h-10 w-10 md:h-[64px] md:w-[64px] rounded-full bg-[#242536] text-white flex items-center justify-center text-lg md:text-3xl bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-black duration-200 ease-in-out'
              >
                <FaXTwitter />
              </a>
              <a
                href='/'
                className='h-10 w-10 md:h-[64px] md:w-[64px] rounded-full bg-[#242536] text-white flex items-center justify-center text-lg md:text-3xl bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-black duration-200 ease-in-out'
              >
                <FaInstagram />
              </a>
              <a
                href='/'
                className='h-10 w-10 md:h-[64px] md:w-[64px] rounded-full bg-[#242536] text-white flex items-center justify-center text-lg md:text-3xl bg-gradient-to-r hover:from-[#ed5360] hover:via-[#f07e62] hover:to-[#f7bd66] hover:text-black duration-200 ease-in-out'
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
        <div className='md:px-[60px] border-t border-gray-700 md:border-0 py-8 md:py-0'>
          <p className='text-xl md:text-[22px] mb-6 md:mt-24'>
            <span className='flex text-base text-gray-500 mb-1'>
              Phone Number:
            </span>
            954-228-5794
          </p>
          <p className='text-xl md:text-[22px] mb-6'>
            <span className='flex text-base text-gray-500 mb-1'>
              E-mail Address:
            </span>
            <a href='mailto:support@learnza.com'>support@learnza.com</a>
          </p>
          <p className='text-xl md:text-[22px] mb-6'>
            <span className='flex text-base text-gray-500 mb-1'>Address:</span>
            5662 CALLE REAL #471 GOLETA CA 93117
          </p>

          <div className='footer-links flex flex-col md:flex-row border-t border-gray-700 md:border-0 mt-8 md:mt-0 pt-5 md:pt-0'>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Home
            </Link>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              About Us
            </Link>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Our Courses
            </Link>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Document
            </Link>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Resources
            </Link>
            <Link
              href={''}
              className='px-2 py-2 md:py-0 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      <div className='container mx-auto py-6 md:py-5'>
        <div className='grid md:grid-cols-2'>
          <div className='text-lg text-gray-500 text-center md:text-left mb-5 md:mb-0'>
            &copy;2025 Learnza - All Rights Reserved.
          </div>
          <div className='text-center md:text-right text-base md:text-lg'>
            <a
              href='#'
              className='border-r border-gray-500 px-3 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Privacy Policy{' '}
            </a>
            <a
              href='#'
              className='px-3 text-gray-500 hover:text-gray-200 duration-200 ease-in-out'
            >
              Terms and Condition
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
