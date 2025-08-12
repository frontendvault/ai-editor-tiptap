import Image from 'next/image'

import * as motion from "motion/react-client"

const LearningProblemToday = () => {
  return (
    <div className='rounded-t-[80px] md:rounded-t-[200px] bg-[#661c3f] py-10 md:py-20 text-white mx-4 md:mx-0 px-5 md:px-0'>
      <div className='container mx-auto'>
        <motion.div className='text-center'  initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: .5,
                scale: { type: 'spring', visualDuration: 2, bounce: 0.5 }
              }}>
          <h2 className='text-3xl md:text-5xl mb-8 px-3 leading-[130%] md:px-0'>
            The <span className='paint-effect-sm learning-prob md:!pl-3'>Problem With</span>{' '}
            Learning Today
          </h2>
          <p className='text-sm md:text-[22px] font-light'>
            Let's face it—classrooms today are… uninspiring.
          </p>
        </motion.div>
        <div className='grid md:grid-cols-2 mt-10 md:mt-20 '>
          <motion.div className='mb-10 md:mb-0' initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: .8,
                scale: { type: 'spring', visualDuration: 2, bounce: 0.5 }
              }}>
            <h3 className='text-2xl md:text-4xl mb-8 md:pr-[160px] !leading-[140%]'>
              Students are tuning out. Slides are lifeless. PDFs? Forget it.
            </h3>
            <p className='text-sm md:text-lg leading-[170%] md:pr-[160px]'>
              But you didn't become a teacher or professor to bore people. You
              want to inspire. To ignite curiosity. To help students—no matter
              how they learn—see the world differently. That's where we come in.
            </p>
            <button className='mt-5 rounded-full bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] py-4 md:py-5 px-6'>
              Get Started Now
            </button>
          </motion.div>
          <motion.div className='grid grid-cols-3 bg-[#5c1939] border-2 rounded-2xl border-[#6c304D] p-5 md:p-10 gap-4 md:gap-8 '
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: .8,
            scale: { type: 'spring', visualDuration: 2, bounce: 0.5 }
          }}>
            <div className='text-center'>
            
            <Image width={185} height={185} src='/learning-problem.png' alt='' className='px-3 md:px-0' />
              <p className='text-[6px] md:text-sm leading-[170%] text-white opacity-70 mt-6'>
                64% of college students struggle to maintain focus in their
                classes1
              </p>
            </div>
            <div className='text-center'>
            <Image width={185} height={185} src='/learning-problem.png' alt='' className='px-3 md:px-0' />
              <p className='text-[6px] md:text-sm leading-[170%] text-white opacity-70 mt-6'>
                11% are not completing their assignments or responding to
                teacher outreach2
              </p>
            </div>
            <div className='text-center'>
            <Image width={185} height={185} src='/learning-problem.png' alt='' className='px-3 md:px-0' />
              <p className='text-[8px] md:text-sm leading-[170%] text-white opacity-70 mt-6'>
                47% feel a lack of interaction with online learning3
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default LearningProblemToday
