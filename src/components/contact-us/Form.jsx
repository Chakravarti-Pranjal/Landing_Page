"use client";
import React, { useState } from "react";
import { InputField } from "../InpurField"; // make sure the path is correct
import { motion } from "framer-motion";

const Form = () => {
  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    // 👉 You can replace this with API call
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData),
    // });

    // Optionally reset form
    // setFormData({ fullName: "", email: "", company: "", subject: "", message: "" });
  };

  return (
    <motion.div
      className="w-full py-8 md:pb-20"
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="md:w-10/12 px-5 mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Row 1: Full Name and Email */}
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

          {/* Row 2: Company and Subject */}
          <div className="flex gap-8 w-full flex-col md:flex-row">
            <InputField
              label="Company"
              placeholder="Your company name here"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
            <InputField
              label="Subject"
              placeholder="How can we help"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-3 w-full">
            <label
              htmlFor="message"
              className="text-[#274C5B] font-semibold ml-1.5"
            >
              Message <sup>*</sup>
            </label>
            <textarea
              id="message"
              name="message"
              rows={10}
              required
              className="w-full bg-white border-none outline-none p-4 shadow text-[#274C5B] rounded-xl resize-none"
              placeholder="Hello there, I would like to talk about how to..."
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button with hover effect */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-[#96DD7C] text-white py-4 px-8 rounded-full mt-4"
          >
            Send Message
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default Form;
