import React from 'react'
import my from "../assets/myphotu.jpg"
import { motion } from "framer-motion"
import { fadeDown } from "../animations"

const About = () => {
  return (
    <motion.div variants={fadeDown} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
    <div name="About" className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-30 md:my-55'>
        <div className='flex flex-col md:flex-row items-center md:items-center'>
            <div className='flex justify-center md:w-1/2 mt-12 md:mt-25 space-y-2 order-2'>
                <img src={my} className='rounded-full w-100 h-100 md:w-130 md:h-130 object-cover' alt="me" />
        </div>
            <div className="md:w-1/2 md:pl-16 mt-10 md:mt-20 space-y-4 order-1 md:order-2">
          <h2 className="text-4xl md:text-5xl font-bold font-mono">
            So, who am I?
          </h2>

          <h3 className="text-xl font-semibold text-blue-400">
            My name is <span className='text-2xl font-serif '>Arnav Jain</span>
          </h3>

          <p className="text-gray-500 font-medium">
            Enthusiastic techie who enjoys learning something new every day.
          </p>

          <p className="text-base md:text-lg text-justify leading-relaxed">
            <ul className='list-disc'>
              <li>I am an IT student currently pursuing my degree from NSUT. I started
            exploring development to understand how real-world products are
            built and scaled.</li>
            <br />
              <li>My goal is to build impactful software systems and grow as a
            software engineer by working on challenging, real-world problems.</li>
            </ul>
            
            <br /><br />
            
          </p>
        </div>
        </div>
    </div>
    </motion.div>
  )
}

export default About
