import Image from 'next/image'
// import * as motion from "motion/react-client"
import * as motion from 'motion/react-client'

const HowItWorks = () => {
  return (
    <div className='container  md:mx-auto  md:px-8 md:pb-24 mb-20  rounded-[30px] md:rounded-[80px] md:border-[3px] md:border-orange-600 mt-20 md:mt-0'>
      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.4,
          ease: [0, 0.71, 0.2, 1.01]
        }}
        className='text-center text-3xl md:text-5xl font-semibold mb-0 md:mb-24 flex justify-center  bg-white w-[280px] md:w-[420px] mx-auto -mt-5'
      >
        How It{' '}
        <span className='how-it-works paint-effect-sm text-white md:!pr-20 md:!py-2 ml-3 md:-mt-2'>
          Works{' '}
        </span>{' '}
      </motion.h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-5 md:px-0'>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.8,
            ease: [0, 0.71, 0.2, 1.01]
          }}
          className='bg-white p-6 rounded-3xl shadow-2xl shadow-gray-300 text-center'
        >
          <Image
            src='/learnza-ai-big-idea.png'
            alt='Start with your big idea and hit submit.'
            width={500}
            height={300}
            className='rounded-lg'
          />
          <span className='  bg-[#FDBD66] text-white text-base font-semibold py-1 px-3 rounded-full uppercase'>
            Dream it
          </span>
          <h3 className='text-2xl md:text-3xl font-medium mb-3 mt-8 px-6 md:px-0'>
            Start with your big idea and hit submit.
          </h3>
          <p className='text-sm md:text-base text-gray-700 mb-3 leading-5 md:leading-7'>
            Our AI kicks into gear, helping you map out your lesson like a pro
            storyteller. A strong beginning. A captivating middle. An
            unforgettable end.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 1.3,
            ease: [0, 0.71, 0.2, 1.01]
          }}
          className='bg-white p-6 rounded-3xl shadow-2xl shadow-gray-300 text-center'
        >
          <Image
            src='/learnza-ai-design-skills.png'
            alt='Start with your big idea and hit submit.'
            width={500}
            height={300}
            className='rounded-lg'
          />
          <span className='  bg-[#11DBFA] text-white text-base font-semibold py-1 px-3 rounded-full uppercase'>
            Build it
          </span>
          <h3 className='text-2xl md:text-3xl font-medium mb-3 mt-8'>
            No design skills? No problem.
          </h3>
          <p className='text-sm md:text-base text-gray-700 mb-3 leading-5 md:leading-7'>
            Our tools make it simple to craft beautiful, interactive
            presentations in multiple styles. Add videos, animations, and
            interactive elements that have students paying at tention like never
            before.{' '}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 1.8,
            ease: [0, 0.71, 0.2, 1.01]
          }}
          className='bg-white p-6 rounded-3xl shadow-2xl shadow-gray-300 text-center'
        >
          <Image
            src='/learnza-ai-magic-happen.png'
            alt='Start with your big idea and hit submit.'
            width={500}
            height={300}
            className='rounded-lg'
          />
          <span className='  bg-[#FD5362] text-white text-base font-semibold py-1 px-3 rounded-full uppercase'>
            Share it
          </span>
          <h3 className='text-2xl md:text-3xl font-medium    mb-3 mt-8'>
            Watch the magic happen. 
          </h3>
          <p className='text-sm md:text-base text-gray-700 mb-3 leading-5 md:leading-7'>
            Users can explore, ask questions, and interact with your lesson in
            real time. And while they're learning, you're learning too. Insights
            show you exactly what's working—and what's not.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default HowItWorks
