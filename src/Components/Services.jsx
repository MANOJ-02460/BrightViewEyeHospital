import React from "react";
import Ourservice from "./Ourservice";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Allservices from "./Allservices";
import { useEffect } from "react";

const Services = () => {

    useEffect(()=>{
          window.scrollTo(0,0)
        },[])
  return (
    <div>
      
      <div className="relative w-full h-64 md:h-96">
        <img src="/servicebanner.png" className="w-full h-full object-cover " />
        <div className="absolute inset-0 bg-black/50 bg-opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white ">
          <h1 className="text-5xl sm:text-4xl md:text-5xl font-bold ">
            Services
          </h1>
        </div>
      </div>
      <Allservices />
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

export default Services;
