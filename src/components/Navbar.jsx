import { useState } from 'react'
import { MdOutlineMenu } from "react-icons/md"; 
import { RxCross1 } from "react-icons/rx";
import boy from "../assets/boy.jpg"
import {Link} from "react-scroll"
import { BsSun, BsMoon } from "react-icons/bs"


function Navbar({darkMode, setDarkMode }) {
    const[menu,setmenu]= useState(false)
    const toggleTheme = () => setDarkMode((isDarkMode) => !isDarkMode)

  return (
    <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0 bottom-0 z-50 bg-white dark:bg-black dark:text-white '>
        <div className='flex justify-between items-center h-16'>
            <div className='flex space-x-2'>
                <img src={boy} className='rounded-full w-11 h-11 mt-1.5' alt="top" />
                <h1 className='font-semibold text-2xl cursor-pointer'>Arnav 
                    <p className='text-sm'>Techie</p>
                </h1>
            </div>
            {/* desktop navbar */}
            <div>
            <ul className='hidden md:flex space-x-8'>   {/* medium device ke liye flex, waise hidden */}
                <li>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
                        aria-pressed={darkMode}
                        title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
                        className='cursor-pointer transition-transform duration-200 hover:scale-125'
                    >
                        {darkMode ? <BsSun aria-hidden="true" /> : <BsMoon aria-hidden="true" />}
                    </button>
                </li>
                <li className='hover:scale-125 duration-200 cursor-pointer'><Link to="Home" smooth={true} duration={500} offset={-70} activeClass='active'>Home</Link></li>
                <li className='hover:scale-125 duration-200 cursor-pointer'><Link to="About" smooth={true} duration={500} offset={-90} activeClass='active'>About</Link></li>
                <li className='hover:scale-125 duration-200 cursor-pointer'><Link to="Skills" smooth={true} duration={500} offset={-80} activeClass='active'>Skills</Link></li>
                <li className='hover:scale-125 duration-200 cursor-pointer'><Link to="Projects" smooth={true} duration={500} offset={-120} activeClass='active'>Projects</Link></li>
                <li className='hover:scale-125 duration-200 cursor-pointer'><Link to="Contact" smooth={true} duration={500} offset={-100} activeClass='active'>Contact me</Link></li>
            </ul>
            
            <div onClick={()=>setmenu(!menu)} className='md:hidden'>
                {!menu?<MdOutlineMenu size={24} />:<RxCross1 size={24} />} 
            </div>
            </div>
        </div>
        {/* mobile navbar */}
        {
            menu && (
            <div className=' bg-white dark:bg-black
    text-black dark:text-white'>
            <ul className='md:hidden flex flex-col h-screen items-center justify-center space-y-4 text-xl'>    {/* medium device ke liye hidden */}
                <li className='hover:scale-135 duration-200 cursor-pointer'> <Link to="Home" onClick={()=>setmenu(!menu)} smooth={true} duration={500} offset={-70} activeClass='active'>Home</Link></li>
                <li>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
                        aria-pressed={darkMode}
                        className='flex items-center gap-2 cursor-pointer'
                    >
                        {darkMode ? <BsSun aria-hidden="true" /> : <BsMoon aria-hidden="true" />}
                        {darkMode ? 'Light mode' : 'Dark mode'}
                    </button>
                </li>
                <li className='hover:scale-135 duration-200 cursor-pointer'> <Link to="About" onClick={()=>setmenu(!menu)} smooth={true} duration={500} offset={-70} activeClass='active'>About</Link></li>
                <li className='hover:scale-135 duration-200 cursor-pointer'> <Link to="Skills" onClick={()=>setmenu(!menu)} smooth={true} duration={500} offset={-70} activeClass='active'>Skills</Link> </li>
                <li className='hover:scale-135 duration-200 cursor-pointer'> <Link to="Projects" onClick={()=>setmenu(!menu)} smooth={true} duration={500} offset={-70} activeClass='active'>Projects</Link> </li>
                <li className='hover:scale-135 duration-200 cursor-pointer'> <Link to="Contact" onClick={()=>setmenu(!menu)} smooth={true} duration={500} offset={-70} activeClass='active'>Contact me</Link></li>
            </ul>
            </div>
            )
        }
            
    </div>
  )
}

export default Navbar
