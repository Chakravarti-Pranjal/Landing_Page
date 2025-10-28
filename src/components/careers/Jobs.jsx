"use client"
import React from "react";
import Pagination from "../Pagination";
import { useRouter } from "next/navigation";

const Jobs = () => {
  const router = useRouter();

    const jobsData = [
  {
    "category": "Marketing",
    "jobs": [
      {
        "id": 1,
        "title": "Copywriter (Intermediate)",
        "location": "Los Angeles, CA",
        "type": "Part Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a <br /> type specimen book."
      },
      {
        "id": 2,
        "title": "Copywriter (Intermediate)",
        "location": "Los Angeles, CA",
        "type": "Part Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a <br /> type specimen book."
      }
    ]
  },
  {
    "category": "Development",
    "jobs": [
      {
        "id": 3,
        "title": "Copywriter (Intermediate)",
        "location": "San Francisco, CA",
        "type": "Part Time",
        "highlight": true,
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a <br /> type specimen book."
      },
      {
        "id": 4,
        "title": "Dev Ops Engineer",
        "location": "Remote",
        "type": "Full Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the  <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a  <br /> type specimen book."
      },
      {
        "id": 5,
        "title": "Frontend Javascript Team Lead",
        "location": "San Francisco, CA",
        "type": "Full Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a  <br /> type specimen book."
      }
    ]
  },
  {
    "category": "Product",
    "jobs": [
      {
        "id": 6,
        "title": "Product Manager (Payments & Monetization)",
        "location": "Remote",
        "type": "Full Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a <br /> type specimen book."
      },
      {
        "id": 7,
        "title": "UX Designer (Intermediate - Senior)",
        "location": "Remote",
        "type": "Full Time",
        "description": "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum been the <br /> industry's standard dummy text ever since the 1500s, when an unknown printegalley of type and scrambled it to make a <br /> type specimen book."
      }
    ]
  }
]

  return (
    <div className="w-full py-10 bg-[#f9f9f5] min-h-screen">
      <div className="w-11/12 max-w-6xl mx-auto">
        {jobsData.map((category, idx) => (
          <div key={idx} className="mb-12">
            {/* Category title */}
            <h2 className="text-2xl md:text-4xl font-semibold text-[#2c2c2c] mb-8">{category.category}</h2>

            {/* Jobs */}
            <div className="flex flex-col gap-6">
              {category.jobs.map((job, jdx) => (
                <>
                <div
                  key={jdx}
                  className="flex flex-col md:flex-row items-start justify-between  p-6 "
                >
                  {/* Job Info */}
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-[#2c2c2c]">{job.title}</h3>
                    <p className="text-sm text-gray-500 my-2">
                      {job.location} • {job.type}
                    </p>
                    <div className=" text-gray-500 mt-2" dangerouslySetInnerHTML={{ __html: job.description }} />
                     

                  </div>

                  {/* Apply Button */}
                  <button onClick={()=>router.push(`/careers/${job.id}`)}
                    className={`mt-4 md:mt-10 px-6 py-3 rounded-full text-sm font-medium cursor-pointer ${
                      job.highlight
                        ? "bg-[#96DD7C] text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-[#96DD7C] hover:text-white"
                    }`}
                  >
                    Apply Now
                  </button>
                </div>

                 <hr className={`w-full py-0.5 bg-[#DEDED2]/20 border-none mt-14 `} />
                </>
              ))}
            </div>

            
          </div>
        ))}
      </div>

      <Pagination totalPages={10} />
    </div>
  );
};

export default Jobs;
