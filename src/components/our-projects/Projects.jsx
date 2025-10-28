'use client'
import React, { useState } from 'react'
import ProjectLayout from './ProjectLayout';
import Pagination from '../Pagination';
import { motion, AnimatePresence } from 'framer-motion';

// Tabs data
const tabData = [
  "All", "Branding & Logo Design", "Social Media Post Design",
  "Flyer Design", "Mock-up Design", "Box Design", "Brochure Design", "Festival Design"
];

// Project data mapped by category
const projectsData = {
  All: [
    { title: "Mock-up Design", img1: "/assets/projects/pro1.svg", img2: "/assets/projects/pro2.svg" },
    { title: "Social Media Design", img1: "/assets/projects/pro3.svg", img2: "/assets/projects/pro4.svg" },
    { title: "Flyer Design", img1: "/assets/projects/pro5.svg", img2: "/assets/projects/pro6.svg" },
    { title: "Box Design", img1: "/assets/projects/pro7.svg", img2: "/assets/projects/pro8.svg" },
  ],
  "Mock-up Design": [
    { title: "Mock-up Design", img1: "/assets/projects/pro1.svg", img2: "/assets/projects/pro2.svg" }
  ],
  "Social Media Post Design": [
    { title: "Social Media Design", img1: "/assets/projects/pro3.svg", img2: "/assets/projects/pro4.svg" }
  ],
  "Flyer Design": [
    { title: "Flyer Design", img1: "/assets/projects/pro5.svg", img2: "/assets/projects/pro6.svg" }
  ],
  "Box Design": [
    { title: "Box Design", img1: "/assets/projects/pro7.svg", img2: "/assets/projects/pro8.svg" }
  ],
  // Add other categories here as needed
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className='w-full bg-[#f8f8f0] py-16'>
      <div className="md:w-11/12 mx-auto px-5">

        {/* Section heading */}
        <h1 className='text-3xl md:text-6xl text-center'>Our Projects</h1>
        <p className='text-[#666] mt-6 md:text-xl text-center'>
          Lorem ipsum dolor sit amet consectetur. Sed quam et amet ornare amet. <br className='hidden md:block' />
          Sed quam et amet ornare amet consectetur.
        </p>

        {/* Tab bar */}
        <div className="w-full flex gap-4 overflow-x-auto my-20 scrollbar-hide px-2">
          {tabData.map((item, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(item)}
              className={`whitespace-nowrap px-5 py-3 rounded-full shadow text-lg font-medium hover:bg-[#96DD7C] transition-all duration-200 mb-2 cursor-pointer ${activeTab === item ? "bg-[#96DD7C]" : "bg-white"}`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Project Layouts with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {projectsData[activeTab]?.map((project, index) => (
              <ProjectLayout
                key={index}
                title={project.title}
                img1={project.img1}
                img2={project.img2}
                // You can control visibility if needed (like your style="hidden")
                style={activeTab !== "All" && index > 1 ? "hidden" : ""}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination below projects */}
        <Pagination totalPages={10} />
      </div>
    </div>
  )
}

export default Projects;
