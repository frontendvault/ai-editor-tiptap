import Image from 'next/image'

import * as motion from 'motion/react-client'

const BetterWayToTeach = () => {
  return (
    <div
      className='md:h-screen flex items-center justify-between md:py-24 px-5 md:px-5'
      id='betterWay'
    >
      <div className='container mx-auto'>
        <div className='grid md:grid-cols-2  items-center'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
            }}
            className='flex justify-center mb-10 order-2 md:order-1'
          >
            <Image
              src='/learnza-better-way-to-teach.png'
              alt='Your Image'
              width={510}
              height={542}
              // className='object-cover rounded-lg'
              // layout='responsive'
            />
          </motion.div>


          <div className='order-1 md:order-2 mb-14 md:mb-0 xs:mt-32 mt-24 md:mt-0'>
            <motion.h2
            
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                delay: 0.8,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
            }}
            className='better-way text-2xl md:text-5xl font-semibold'>
              Meet A Better Way{' '}
              <span className='-ml-3 paint-effect-sm text-white'>To Teach</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 1,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
              }}
              className='text-base md:text-lg text-gray-700 my-7 leading-[170%] font-light md:pr-20'
            >
              Imagine a tool that helps you create lessons so engaging, your
              students can't look away. Presentations that feel like stories.
              Lessons that speak to every kind of learner. And best of all? You
              barely have to lift a finger. We use AI to make this possible,
              with a platform that guides you every step of the way. The result?
              Happier students. Smarter insights. And a whole lot more fun in
              the classroom.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 1.5,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 0.6, bounce: 0.5 }
              }}
              className='flex px-6 py-5 bg-gradient-to-r  from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-white font-semibold rounded-full shadow-md hover:scale-105 transition-all w-auto'
            >
              Get Started Now
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BetterWayToTeach
