import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect } from "react";

const Contact = () => {

  useEffect(()=>{
        window.scrollTo(0,0)
      },[])

  return (
    <div>
      
      <div className="relative w-full h-64 md:h-96">
        <img
          src="/appointmentbanner.png"
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-black/50 bg-opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white ">
          <h1 className="text-5xl sm:text-4xl md:text-5xl font-bold ">
            Contact
          </h1>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 mx-5 md:mx-14 lg:mx-20 py-16 gap-4">

        <div>
          <img
            src="/contactimg.png"
            alt="Contact"
            className="h-auto w-full rounded-lg max-w-7xl"
          />
        </div>

        
        <div className="max-w-xl w-full  mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
            Send Us a Message
          </h2>

          <form className="bg-white shadow-2xl border border-blue-200 rounded-2xl px-8 py-10 grid gap-6">

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter Your Full Name"
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter Your Email"
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                placeholder="Enter 10-digit Phone Number"
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-1">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              ></textarea>
            </div>
            <div className="text-center mt-4">
                    <button
              type="submit"
              className="bg-[#238cfe] text-white font-semibold px-10 py-3 rounded-lg shadow-md transition duration-200 hover:bg-[#1c7fde]"
            >
              Send Message
            </button>
            </div>
            
          </form>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Find Us on the map
      </h2>
      <div class="w-full h-[50vh] relative rounded-xl overflow-hidden shadow-lg border border-gray-200 ">
        <iframe
          title="Bright View Eye Hospital Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.708933693258!2d78.45470141088379!3d17.425750601629588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb971de09a5b61%3A0xd9c69b27a8212219!2sBright%20View%20Eye%20Hospital!5e0!3m2!1sen!2sin!4v1750066425346!5m2!1sen!2sin"
          class="absolute top-0 left-0 w-full h-full"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>


      
    </div>
  );
};

export default Contact;
