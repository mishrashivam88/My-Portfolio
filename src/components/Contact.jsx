import React from 'react'
import { useState } from 'react'
import toast from "react-hot-toast";
import { motion } from 'framer-motion'
import { SiLeetcode } from 'react-icons/si'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from 'react-icons/fa'
const Contact = () => {


  const onSubmit = async (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);
  formData.append("access_key", "53184d1b-6162-47c0-8e2e-ee5f022d71af");
  formData.append("redirect", "false"); 

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (data.success) {
    toast.success("Message sent successfully!");
    event.target.reset();
  } else {
    toast.error("Something went wrong. Try again!");
  }
};

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='contact'
      className='py-20 bg-dark-200'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl font-bold text-center  '>
          Get In <span className='text-purple'>Touch</span>
        </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a project in mind or want to collaborate??? Let's talk...!!!</p>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
          <div>
            {/* form */}
          <form onSubmit={onSubmit} className='space-y-6'>
  <div>
    <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
    <input
      id="name"
      name="name"
      className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
      type="text"
      required
    />
  </div>

  <div>
    <label htmlFor="email" className='block text-gray-300 mb-2'>Email Address</label>
    <input
      id="email"
      name="email"
      className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
      type="email"
      required
    />
  </div>

  <div>
    <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
    <textarea
      id="message"
      name="message"
      className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
      required
    ></textarea>
  </div>

  <button
    type='submit'
    className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-gray-700 transition duration-300 cursor-pointer'
  >
    Send
  </button>
</form>

          </div>
          {/* contact info */}
          <div className='space-y-8'>
            <div className='flex items-start '>
              <div className='text-purple text-2xl mr-4'>
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className='text-lg font-semibold mb-2'>Location</h3>
                <p className='text-gray-400'>Vapi, Gujarat</p>
              </div>
            </div>
            <div className='flex items-start '>
              <div className='text-purple text-2xl mr-4'>
                <FaEnvelope />
              </div>
              <div>
                <h3 className='text-lg font-semibold mb-2'>Email</h3>
                <p className='text-gray-400'>mishrashivam192004@gmail.com</p>
              </div>
            </div>
            <div className='flex items-start '>
              <div className='text-purple text-2xl mr-4'>
                <FaPhone />
              </div>
              <div>
                <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                <p className='text-gray-400'>+91 9313748851</p>
              </div>
            </div>

            <div className='pt-4'>
              <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
              <div className='flex space-x-4'>
                <a href="https://github.com/mishrashivam88" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300'><FaGithub /></a>
                <a href="https://www.linkedin.com/in/gecdhd-comp-shivam-mishra/" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300'><FaLinkedin /></a>
                <a href="https://leetcode.com/u/Shivam_4048/" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300'><SiLeetcode /></a>
                <a href="https://www.instagram.com/_.shivam88._/?hl=en" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300'><FaInstagram /></a>
              </div>
            </div>

          </div>
        </div>

      </div>

    </motion.div>
  )
}

export default Contact
