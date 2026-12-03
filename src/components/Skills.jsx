import React from 'react'
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaJava,
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa"
import { SiTailwindcss, SiPostgresql, SiExpress, SiCplusplus, SiMysql, SiMongodb, SiSpringboot } from "react-icons/si"
import { motion } from "framer-motion"
import { fadeDown } from "../animations"

const Skills = () => {
  
  return (
    <motion.div variants={fadeDown} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }}>
    <div name="Skills" className='max-w-screen-2xl container mx-auto px-4 md:px-20 my-65'>

      <h2 className='text-center text-5xl mb-15 underline'>
        My Skills
      </h2>

      <div className="mb-16">
        <h3 className="text-2xl font-semibold mb-8 border-l-4 border-red-600 pl-3">
          Languages:
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="flex flex-col items-center">
            <SiCplusplus className="text-7xl text-blue-700 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">C++</span>
          </div>
          <div className="flex flex-col items-center">
            <FaHtml5 className="text-7xl text-red-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">HTML</span>
          </div>
          <div className="flex flex-col items-center">
            <FaCss3Alt className="text-7xl text-blue-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">CSS</span>
          </div>
          <div className="flex flex-col items-center">
            <FaJs className="text-7xl text-yellow-500 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">JavaScript</span>
          </div>
          <div className="flex flex-col items-center">
            <FaJava className="text-7xl text-orange-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Java</span>
          </div>
          <div className="flex flex-col items-center">
            <FaPython className="text-7xl text-blue-500 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Python</span>
          </div>

        </div>
      </div>

      <div className="mb-16">
        <h3 className="text-2xl font-semibold mb-8 border-l-4 border-blue-600 pl-3">
          Frameworks & Tools:
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <FaReact className="text-7xl text-cyan-500 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">React</span>
          </div>

          <div className="flex flex-col items-center">
            <SiTailwindcss className="text-7xl text-sky-500 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Tailwind CSS</span>
          </div>

          <div className="flex flex-col items-center">
            <FaNodeJs className="text-7xl text-green-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Node.js</span>
          </div>

          <div className="flex flex-col items-center">
            <SiExpress className="text-7xl text-gray-700 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Express.js</span>
          </div>

          <div className="flex flex-col items-center">
            <SiSpringboot className="text-7xl text-green-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">Spring Boot</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-8 border-l-4 border-purple-600 pl-3">
          Databases:
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <SiMysql className="text-7xl text-blue-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">MySQL</span>
          </div>

          <div className="flex flex-col items-center">
            <SiPostgresql className="text-7xl text-indigo-600 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">PostgreSQL</span>
          </div>

          <div className="flex flex-col items-center">
            <SiMongodb className="text-7xl text-green-700 cursor-pointer hover:opacity-50 hover:scale-120 duration-300" />
            <span className="mt-2 font-medium">MongoDB</span>
          </div>
        </div>
      </div>
      
    </div>
    </motion.div>
  )
}

export default Skills
