import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import {Link} from "react-scroll"

const Footer = () => {
  return (

    <footer className='py-12 bg-gray-950 text-white'>
        <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 '>
            <div className='flex flex-col md:flex-row justify-around '>
                <div className='mt-10'>
                    <h2 className='text-2xl font-bold' >Arnav Jain</h2>
                    <p className='text-gray-400 mt-4'>I'm Arnav Jain and this is my personal portfolio.</p>
                </div>
            <div className='mt-10'>
                <h2 className='text-2xl font-semibold'>Explore</h2>
                <ul className='mt-4 flex flex-col space-y-2'>
                    <li className='text-gray-400 hover:scale-105 duration-200 hover:text-white cursor-pointer hover:shadow-lg'><Link to="Home" smooth={true} duration={500} offset={-70} activeClass='active'>Home</Link></li>
                    <li className='text-gray-400 hover:scale-105 duration-200 hover:text-white cursor-pointer hover:shadow-lg'><Link to="About" smooth={true} duration={500} offset={-90} activeClass='active'>About</Link></li>
                    <li className='text-gray-400 hover:scale-105 duration-200 hover:text-white cursor-pointer hover:shadow-lg'><Link to="Skills" smooth={true} duration={500} offset={-80} activeClass='active'>Skills</Link></li>
                    <li className='text-gray-400 hover:scale-105 duration-200 hover:text-white cursor-pointer hover:shadow-lg'><Link to="Projects" smooth={true} duration={500} offset={-120} activeClass='active'>Projects</Link></li>
                    <li className='text-gray-400 hover:scale-105 duration-200 hover:text-white cursor-pointer hover:shadow-lg'><Link to="Contact" smooth={true} duration={500} offset={-100} activeClass='active'>Contact me</Link></li>
                </ul>
            </div>
            <div className='mt-10'>
                <h3 className='text-2xl font-semibold' >Follow</h3>
                <div className='flex gap-3 mt-3'>
                    <a href="https://github.com/Arnavvvvvvvvvv" target="_blank">
                <FaGithub className="text-2xl text-gray-400 hover:text-white transition " />
              </a>
              <a href="https://www.linkedin.com/in/arnav-jain-70486628a/" target="_blank">
                <FaLinkedin className="text-2xl text-gray-400 hover:text-white transition" />
              </a>
                </div>
            </div>
            </div>
            <div className="border-t border-gray-700 mt-18 pt-6 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} Arnav Jain. All rights reserved.
        </div>
        </div>
    </footer>
    
  )
}

export default Footer
