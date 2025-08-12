import Image from 'next/image'
import * as motion from "motion/react-client"

const WhyWait = () => {
  return (
    <div className=" bg-[url('/students-teachers-mobile-bg.png')] md:bg-[url('/why-wait-bg.png')] bg-cover bg-top bg-blend-overlay pt-[110px] pb-14">
      <div className='container mx-auto grid md:grid-cols-2 items-center px-5 md:px-0'>
        <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
            }} className='mb-10 md:mb-0 text-white'>
          <h2 className='why-wait text-3xl md:text-5xl font-semibold'>Why <span className='brush-paint-white text-[#FD5362] !-ml-[4px]'>Wait</span></h2>
          <p className='my-6 text-lg'>
            You became an educator to make a difference. T o light that spark in
            your students. To engage learners of all types.
            <span className='flex mt-5 font-semibold'>Let's make it happen—together.</span>
          </p>
          <button className='bg-white px-6 py-5 rounded-full text-[#FD5362]'>Sign Up Now</button>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: [0, 0.71, 0.2, 1.01],
              scale: { type: 'spring', visualDuration: 0.5, bounce: 0.5 }
            }}
            
             className='flex justify-center'>
          <Image
            src='/learnza-ai-why-wait.png'
            alt='Start with your big idea and hit submit.'
            width={420}
            height={526}
            className='rounded-lg'
          />
        </motion.div>
      </div>
    </div>
  )
}

export default WhyWait
