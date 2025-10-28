"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaInstagram, FaPinterest, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactDetails = () => {
  return (
    <div className="w-full py-14 md:py-20 relative">
      <div className="md:w-11/12 mx-auto flex flex-col md:flex-row gap-12 px-5">

        {/* Left Image Section with Slide Animation */}
        <motion.div
          className="relative"
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Image
            src="/assets/contact1.svg"
            alt="contact visual"
            width={600}
            height={600}
            className="w-[1200px]"
          />
          {/* Floating circle icon */}
          <Image
            src="/icons/circle.png"
            alt="circle"
            width={62}
            height={62}
            className="mt-10 absolute -top-5 md:top-0 right-3 md:right-[1.8rem] cursor-pointer md:w-24"
          />
        </motion.div>

        {/* Right Contact Details Section with Slide Animation */}
        <motion.div
          className="flex flex-col gap-5 w-full"
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h1 className="text-[1.8rem] md:text-[2.7rem]">
            We'd love to talk about how we can work together.
          </h1>

          <p className="md:text-xl text-[#666] m-2 md:m-4">
            Simply dummy text of the printing and typesetting industry. Lorem had ceased
            to been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
          </p>

          {/* Email box with clickable mailto */}
          <a
            href="mailto:support@agency.com"
            className="bg-white shadow-md p-5 flex gap-5 items-center rounded-2xl md:w-96 hover:scale-105 transition-all"
          >
            <Image src="/icons/email.svg" alt="email" width={80} height={80} />
            <div>
              <h2 className="text-[#274C5B] text-xl font-semibold">Message</h2>
              <p className="text-[#525C60]">support@agency.com</p>
            </div>
          </a>

          {/* Phone box with tel: */}
          <a
            href="tel:+01123456789"
            className="bg-white shadow-md p-5 flex gap-5 items-center rounded-2xl md:w-96 hover:scale-105 transition-all"
          >
            <Image src="/icons/phone.svg" alt="phone" width={80} height={80} />
            <div>
              <h2 className="text-[#274C5B] text-xl font-semibold">Contact Us</h2>
              <p className="text-[#525C60]">+01 123 456 789</p>
            </div>
          </a>

          {/* Social Media Icons */}
          <div className="flex gap-5 mt-2 items-center justify-center md:justify-start">
            <Link href="/" className="bg-[#EFEFE4] p-5 rounded-full hover:bg-[#ddd] transition-colors">
              <FaInstagram className="text-2xl" />
            </Link>
            <Link href="/" className="bg-[#EFEFE4] p-5 rounded-full hover:bg-[#ddd] transition-colors">
              <FaFacebook className="text-2xl" />
            </Link>
            <Link href="/" className="bg-[#EFEFE4] p-5 rounded-full hover:bg-[#ddd] transition-colors">
              <FaTwitter className="text-2xl" />
            </Link>
            <Link href="/" className="bg-[#EFEFE4] p-5 rounded-full hover:bg-[#ddd] transition-colors">
              <FaPinterest className="text-2xl" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactDetails;
