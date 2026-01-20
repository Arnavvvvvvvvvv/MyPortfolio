import { useState } from "react"
import { projects } from "./projectsdata.js"
import { motion } from "framer-motion"
import { fadeDown } from "../animations"

const tabs = [
  { id: "main", label: "Main Projects" },
  { id: "gaming", label: "Gaming Zone" },
  { id: "mini", label: "Mini Projects" },
]

const Projects = () => {
  const [activeTab, setActiveTab] = useState("main")

  const filteredProjects = projects.filter(
    (project) => project.category === activeTab
  )

  return (
    <div name="Projects" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20">
      <h2 className="text-center text-5xl mb-15 underline">
        Projects
      </h2>

      {/* Tabs */}
      <div className="flex justify-center mb-12">
        <div className="flex bg-black/80 rounded-full p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-6 py-2 rounded-full text-sm md:text-base
                transition-all duration-300
                ${
                  activeTab === tab.id
                    ? "bg-linear-to-r from-purple-500 to-pink-500 text-white"
                    : "text-gray-300 hover:text-white"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

        {filteredProjects.map((project) => (
          <motion.div variants={fadeDown} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.04 }}>
          <div
  key={project.id}
  className="rounded-xl overflow-hidden shadow-lg
    bg-white dark:bg-gray-950
    text-black dark:text-white
    hover:scale-105 transition duration-300"
>
  <img
    src={project.image}
    alt={project.title}
    className="w-full h-50 object-cover"
  />

  <div className="p-4">
    <h3 className="font-semibold text-lg mb-3">
      {project.title}
    </h3>

    <div className="flex gap-4">
  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100 transition"
    >
      GitHub
    </a>
  )}

  {project.demo && (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
      className="px-4 py-2 text-sm rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 transition"
    >
      Live Demo
    </a>
  )}
</div>

  </div>
</div>
</motion.div>

        ))}
      </div>
    </div>
  )
}

export default Projects
