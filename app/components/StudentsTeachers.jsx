import Image from 'next/image'
import { FaCheckCircle } from 'react-icons/fa'
import * as motion from 'motion/react-client'

const StudentsTeachers = () => {
  return (
    <div className="py-20  md:py-[280px] px-6 md:px-0 bg-[url('/students-teachers-mobile-bg.png')]  md:bg-[url('/students-teachers-bg.png')] bg-cover bg-top md:bg-center bg-blend-overlay">
      <div className='md:w-[1320px] mx-auto grid md:grid-cols-2 gap-6'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.5,
            ease: [0, 0.71, 0.2, 1.01],
            scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
          }}
          className=' text-white p-5 md:p-8 bg-gradient-to-r from-[#Ed5360] via-[#F18862] to-[#F7BD66] rounded-3xl'
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.7,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
            }}
          >
            <Image
              src='/learnza-new-way-to-learn.png'
              alt='Start with your big idea and hit submit.'
              width={585}
              height={373}
              className='rounded-lg'
            />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.7,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
            }}
            className='text-[28px] md:text-[40px] leading-[130%] mt-5 mb-3'
          >
            <span className='flex'>For Students:</span>A Whole New Way to Learn
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
            }}
            className='text-md md:text-lg'
          >
            No more passive listening. No more zoning out.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
            }}
            className='text-lg md:text-xl mt-6 mb-4 '
          >
            With our platform, students of every type can:
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.7, bounce: 0.5 }
            }}
            className=' text-md md:text-lg'
          >
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>{' '}
              <span>Interact directly with your lesson.</span>
            </li>
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>{' '}
              Ask our AI detailed questions.
            </li>
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>{' '}
              Dive deeper into topics that excite them.
            </li>
          </motion.ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 1.8,
            ease: [0, 0.71, 0.2, 1.01],
            scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
          }}
          className=' bg-[#Ed5060] text-white p-5 md:p-8 rounded-3xl'
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 2,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
          >
            <Image
              src='/learnza-ai-teaching-simplified.png'
              alt='Start with your big idea and hit submit.'
              width={585}
              height={373}
              className='rounded-lg'
            />
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 2.2,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
            className='text-[28px] md:text-[40px] leading-[130%] mt-5 mb-3'
          >
            <span className='flex'>For Teachers: </span>Teaching, Simplified
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 2.4,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
            className='text-md md:text-lg'
          >
            Say goodbye to endless hours planning lessons that still fall flat.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 2.6,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
            className='text-lg md:text-xl mt-6 mb-4 '
          >
            And say hello to a tool that does the heavy lifting for you:
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 2.8,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 1, bounce: 0.5 }
            }}
            className='text-md md:text-lg'
          >
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>
              <span>AI that helps you tell stories from new angles.</span>
            </li>
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>
              <span>A platform that makes creating fun again.</span>
            </li>
            <li className='flex items-center py-1'>
              <span className='w-6 h-6 flex justify-center items-center'>
                <FaCheckCircle className='mr-2' />
              </span>
              <span>
                Stats that let you see exactly how students are engaging.
              </span>
            </li>
          </motion.ul>
        </motion.div>
      </div>
    </div>
  )
}

export default StudentsTeachers
