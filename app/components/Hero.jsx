import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaStar } from 'react-icons/fa'
import { GoArrowDown } from 'react-icons/go'
import { GrAttachment } from 'react-icons/gr'
import { BsStars } from 'react-icons/bs'

import * as motion from 'motion/react-client'

const Hero = () => {
  const [prompt, setPrompt] = useState('')
  const router = useRouter()

  const handleInputChange = e => {
    setPrompt(e.target.value)
  }

  const handleStartWithAIClick = () => {
    if (prompt.trim()) {
      router.push(`/editor?prompt=${encodeURIComponent(prompt)}`)
    } else {
      alert('Please enter a prompt to continue.')
    }
  }
  return (
    <div className='md:h-screen flex items-center justify-center bg-[#06071b] relative'>
      <div className='container mx-auto px-6 md:px-0 py-24'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          <div className='flex flex-col justify-center space-y-6 text-white md:pr-20 mb-5 md:mb-0'>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 2,
                scale: { type: 'spring', visualDuration: 2, bounce: 0.5 }
              }}
              className='xs-tagline flex items-center text-sm md:text-base'
            >
              <span className='flex items-center mr-1'>
                <FaStar className='text-[#52B77B] mr-1 text-2xl' /> Trustpilot{' '}
              </span>
              <span className='text-[#FDBD66] mr-1'>4.9 Out of 5</span> Based on
              245 Reviews
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                delay: 0.6,
                duration: 0.8,
                scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
              }}
              className='text-5xl md:text-[80px] font-[700px] md:font-semibold leading-tight'
            >
              Your Lessons. <span className='paint-effect-bg'>Reimagined.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: 1,
                duration: 0.8,
                scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
              }}
              className='text-base md:text-lg  text-gray-400 leading-[170%]'
            >
              No more boring slides. No more blank stares. With our AI-powered
              platform, you'll turn lessons into stories that grab attention and
              keep it. Students of every learning style will actually want to
              learn— and love every minute of it.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 2.5,
                scale: { type: 'spring', visualDuration: 2.5, bounce: 0.5 }
              }}
              className='relative flex h-[68px] md:h-[80px]'
            >
              <div className='relative z-20 h-[40px] top-[14px] md:top-[20px] flex items-center left-3 md:left-5 pr-2 md:pr-3 border-r border-gray-600'>
                <GrAttachment className='text-lg text-gray-300 ml-2 ' />
                <input
                  type='file'
                  id='file-upload'
                  className='opacity-0 w-4 md:w-6 absolute'
                />
              </div>
              <input
                type='text'
                placeholder='Enter your prompt..'
                className='hero-input absolute w-full h-full bg-gray-800 border-gray-700 px-4 pl-[60px] md:pl-[100px] text-md md:text-[20px]  rounded-full border text-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 text-sm md:text-base'
                value={prompt}
                onChange={handleInputChange}
                onKeyPress={e => {
                  if (e.key === 'Enter') {
                    handleStartWithAIClick()
                  }
                }}
              />
              <button
                type='button'
                className='absolute h-[50px] md:h-[70px] flex items-center top-[10px] md:top-[5px] right-2 px-4 md:px-6   text-white rounded-full bg-gradient-to-r  from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-xs md:text-base '
                onClick={handleStartWithAIClick}
              >
                <BsStars className='mr-1 md:mr-2  text-2xl hidden md:flex' />{' '}
                Start With AI
              </button>
             
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              scale: { type: 'spring', visualDuration: 0.3, bounce: 0.5 }
            }}
            className='flex justify-center items-center'
          >
            <Image
              src='/learnza-hero-robot.png'
              alt='Banner Image'
              width={507}
              height={583}
              className='rounded-lg  px-14 md:px-0 glowing-effect'
            />
          </motion.div>
        </div>
      </div>
      <motion.a
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 5,
          ease: [0, 0.71, 0.2, 1.01]
        }}
        href='#betterWay'
        className='absolute opacity-40  border-8 border-white hover:opacity-100 h-[58px] w-[58px] md:h-[70px] md:w-[70px] lg:h-[90px] lg:w-[90px] rounded-full bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] -bottom-8 md:-bottom-12 flex items-center justify-center'
      >
        <GoArrowDown className='text-white text-3xl md:text-3xl lg:text-5xl' />
      </motion.a>
    </div>
  )
}

export default Hero
