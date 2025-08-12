import Image from 'next/image'
import * as motion from 'motion/react-client'

const WhyItWorks = () => {
  return (
    <div className='container md:w-[1220px] py-16 mx-auto md:py-24 px-6 md:px-0'>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: [0, 0.71, 0.2, 1.01],
          scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
        }}
        className='text-[#06071B]'
      >
        <h2 className='text-3xl md:text-5xl font-semibold mb-5'>
          Why It{' '}
          <span className='-ml-3 paint-effect-sm text-white !pr-20'>Works</span>
        </h2>
        <p className='mb-5 text-sm md:text-lg opacity-70 leading-[170%]'>
          We're not just about creating fancy courses. We're about connection.
        </p>
        <p className='mb-5 text-sm md:text-lg opacity-70 leading-[170%]'>
          Every student learns differently: Visual thinkers. Auditory learners.
          Hands-on doers. According to studies 65 percent of the population are
          visual learners, 30 percent are auditory learners and 5 percent are
          kinesthetic learners. Yet classrooms today only cater to one or two.
        </p>
        <p className='mb-3 text-sm md:text-lg opacity-70 leading-[170%]'>
          Our platform makes sure you reach all of them. By blending multimedia
          and sensory-rich modules, we create lessons that meet diverse learning
          styles head-on.
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.8,
          ease: [0, 0.71, 0.2, 1.01],
          scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
        }}
        className='my-8'
      >
        <Image
          src='/learnza-why-it-works-ai.png'
          width={1200}
          height={400}
          className='rounded-lg'
        />
      </motion.div>

      <div className='grid md:grid-cols-2 gap-2 md:gap-8'>
        <div>
          <motion.h6
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 1,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
            className='text-[28px] mt-5 mb-7'
          >
            Our Excellent Achievement
          </motion.h6>
          <div className='grid grid-cols-3 gap-2 md:gap-4'>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 1.2,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
              }}
              className='rounded-xl border border-gray-200 p-3 md:p-4'
            >
              <span className='text-[22.4px] md:text-[50px] md:leading-[60px] font-semibold bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-transparent bg-clip-text flex mb-3'>
                12k+
              </span>
              <p className='text-[12px] md:text-base'>Satisfied Students</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 1.6,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
              }}
              className='rounded-xl border border-gray-200 p-3 md:p-4'
            >
              <span className='text-[22.4px] md:text-[50px] md:leading-[60px] font-semibold bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-transparent bg-clip-text flex mb-3'>
                09+
              </span>
              <p className='text-[12px] md:text-base'>Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -150 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 1.8,
                ease: [0, 0.71, 0.2, 1.01],
                scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
              }}
              className='rounded-xl border border-gray-200 p-3 md:p-4'
            >
              <span className='text-[22.4px] md:text-[50px] md:leading-[60px] font-semibold bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] text-transparent bg-clip-text flex mb-3'>
                98%
              </span>
              <p className='text-[12px] md:text-base'>Satisfaction Rate</p>
            </motion.div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1,
            ease: [0, 0.71, 0.2, 1.01],
            scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
          }}
          className='border p-5 rounded-xl'
        >
          <p className='text-sm md:text-lg opacity-70 mb-6 leading-[170%]'>
            We also know that attention spans are shorter than ever. That's why
            our AI helps you keep it short, sweet, and to the point. The result?
            Lessons that stick in the minds of students long after they log off.
          </p>
          <button className='bg-gradient-to-r from-[#ed5360] via-[#f07e62] to-[#f7bd66] py-4 md:py-5 px-6 rounded-full text-white'>
            Start Learning
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default WhyItWorks
