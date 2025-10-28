"use client"
import React, { useState } from 'react'
import { InputField } from '../InpurField'

const CommentForm = () => {
     const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        website: '',
        message: ''
      });
    
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
          ...prev,
          [name]: value
        }));
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
        alert('commdet added')
        // 👉 Here you can send data to API or whatever you want
      };

  return (
    <div className='w-full py-20'>
        <h1 className="text-3xl md:text-5xl font-semibold text-[#1B2534] mb-12">
            Leave a Comments
        </h1>
      <form onSubmit={handleSubmit}>
                <div className="flex gap-8 w-full flex-col md:flex-row">
                  <InputField
                    label="Full Name"
                    placeholder="Enter Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  <InputField
                    label="Your Email"
                    placeholder="example@yourmail.com"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
      
                <div className="flex gap-8 w-full mt-8 flex-wrap md:flex-nowrap">
                  <InputField
                    label="Website"
                    placeholder="your website address here"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>
      
                <div className="flex flex-col gap-3 w-full mt-8">
                  <label htmlFor="message" className="text-[#274C5B] font-semibold ml-1.5">
                    Message <sup>*</sup>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={10}
                    required
                    className="w-full bg-white border-none outline-none p-4 shadow text-[#274C5B] rounded-xl"
                    placeholder="Hello there, I would like to talk about how to..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div className='flex items-center gap-3 mt-6'>
                    <input
                        type="checkbox"
                        name="check"
                        id="check"
                        className="border border-[#96DD7C] outline-[#96DD7C]  md:w-5 md:h-5 rounded-sm"
                        />
                        <label htmlFor="check">
                        Save my name, email, and website in this browser for the next time I comment.</label>
                </div>
      
                <button
                  type="submit"
                  className="bg-[#96DD7C] text-white py-4 px-8 rounded-full mt-10"
                >
                  Send Message
                </button>
              </form>
    </div>
  )
}

export default CommentForm
