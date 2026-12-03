import React from 'react'
import { ReactTyped,Typed } from "react-typed";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import coder from "../assets/coder.jpg"
import { motion } from "framer-motion"
import { fadeDown } from "../animations"


function Home() {
  return (
    <div name="Home" className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-20'>
        
        <div className='flex flex-col md:flex-row'>
            <div className='md:w-1/2 mt-12 md:mt-25 space-y-2 order-2 md:order-1'>
                <motion.div variants={fadeDown} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
                <span className='text-xl'>Welcome to my Portfolio</span>
                <div className='flex space-x-3 text-2xl md:text-4xl'>
                <h1>Hey there, I'm </h1>
                <ReactTyped 
                    className='text-red-700 font-bold'
                    strings={["Arnav", "a Developer", "a Coder"]}
                    typeSpeed={70}
                    backSpeed={50}
                    loop={true}
                />
                </div>
                <br  />
                <p className='text-l md:text-md text-justify'>
                I’m a Full-Stack Developer focused on building clean, responsive,
                and efficient web applications. I turn ideas into scalable solutions
                using modern technologies while actively strengthening my
                problem-solving skills. Currently, I’m building impactful projects
                and preparing for software engineering roles.
                </p>
                <br />
                <div className='space-y-2'>
                    <h1 className='text-l font-medium'>Available on</h1>
                    <ul className='flex space-x-4'>
                    <li><a className="interactive-lift inline-block" href="https://github.com/Arnavvvvvvvvvv" target='_blank' rel="noreferrer"><FaGithub className='text-2xl cursor-pointer'/></a></li>
                    <li><a className="interactive-lift inline-block" href="https://www.linkedin.com/in/arnav-jain-70486628a/" target='_blank' rel="noreferrer"><FaLinkedin  className='text-2xl cursor-pointer'/></a></li>
                    <li><a className="interactive-lift inline-block" href="https://www.instagram.com/arnav_jain.04/" target='_blank' rel="noreferrer"><FaInstagramSquare className='text-2xl cursor-pointer'/></a></li>
                    </ul>
                </div>
               </motion.div>
            </div>
            

            <div className='md:w-1/2 md:ml-34 md:mt-20 mt-9 order-1'>
                <img src={coder} className='rounded-4xl md:w-450px md:h-450px' alt="homeimg" />
            </div>
        </div>
    </div>
  )
}

export default Home
