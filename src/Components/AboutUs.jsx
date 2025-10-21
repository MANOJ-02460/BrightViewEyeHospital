import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useEffect } from "react";

const AboutUs = () => {

  
    useEffect(()=>{
      window.scrollTo(0,0)
    },[])
  return (
    <div>
      
      <div className="relative w-full h-64 md:h-96">
        <img src="/aboutbanner.png" className="w-full h-full object-cover " />
        <div className="absolute inset-0 bg-black/50 bg-opacity-50"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white ">
          <h1 className="text-5xl sm:text-4xl md:text-5xl font-bold ">
            About Us
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 px-4 md:px-10 lg:px-20 py-10">
        <div className="rounded-xl shadow-xl border border-white">
          <img src="/aboutimg.png" />
        </div>

        <div className="p-4">
          <p className="text-lg sm:text-xl font-semibold text-blue-600 py-4">
            Who We Are
          </p>
          <p className="text-2xl sm:text-3xl md:text-4xl font-semibold py-4">
            We Make A Difference In{" "}
            <span className="text-blue-500">Their Life</span>
          </p>
          <p className="text-sm sm:text-base text-gray-600 py-4">
            An eye hospital is a specialized medical center dedicated to...
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-6 ">
            <div className="flex gap-2 py-4  ">
              <img
                src="/abouticon.png"
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
              />

              <div className="border-t-2 border-dashed border-blue-600">
                <ul className="list list-disc list-inside">
                  <h3 className="text-md font-semibold text-blue-600">
                    Services
                  </h3>
                  <li className="text-gray-600 text-sm"> Cataract</li>
                  <li className="text-gray-600 text-sm">
                    {" "}
                    Refractive Surgery (LASIK)
                  </li>
                  <li className="text-gray-600 text-sm">Glaucoma</li>
                  <li className="text-gray-600 text-sm"> Retina Services</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2 py-4 ">
              <img src="/abouticon.png" className="w-15 h-15" />
              <div className="border-t-2 border-dashed border-blue-600">
                <ul className="list list-disc list-inside">
                  <h3 className="text-md font-semibold text-blue-600">
                    Services
                  </h3>
                  <li className="text-gray-600 text-sm">
                    {" "}
                    Diabetic Retinopathy
                  </li>
                  <li className="text-gray-600 text-sm"> Headache Clinic</li>
                  <li className="text-gray-600 text-sm"> Oculoplasty</li>
                  <li className="text-gray-600 text-sm"> Pterygium</li>
                </ul>
              </div>
            </div>
            <div className="flex gap-2  py-4 ">
              <img src="/abouticon.png" className="w-15 h-15" />
              <div className="border-t-2 border-dashed border-blue-600">
                <ul className="list list-disc list-inside">
                  <h3 className="text-md font-semibold text-blue-600">
                    Services
                  </h3>
                  <li className="text-gray-600 text-sm"> Contact Lens</li>
                  <li className="text-gray-600 text-sm"> Cornea</li>
                  <li className="text-gray-600 text-sm">Anterior Segment</li>
                  <li className="text-gray-600 text-sm"> Consultation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="px-4 sm:px-6 md:px-10 lg:px-20  
py-8 sm:py-10  
m-4 sm:m-6
rounded-xl shadow-xl border-4 border-white"
      >
        <p className="text-xl sm:text-2xl md:text-3xl text-center font-bold">
          Meet Our{" "}
          <span className="text-green-600 ">Leading Eye Care Specialist</span>
        </p>
        <p className="text-2xl sm:text-3xl text-center py-10 text-blue-500 font-bold">
          Dr. M. Purandhar Reddy{" "}
          <span className="text-green-600 text-lg font-normal">
            M.S, FICO
            <br /> Chief Consultant Surgeon,
          </span>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
          <div>
            <ul className="list list-disc list-inside space-y-1 sm:space-y-2">
              <h3> Expertise</h3>
              <li className="text-gray-600">
                {" "}
                20+ years of laser cataract surgery (Phacoemulsification)
                experience
              </li>
              <li className="text-gray-600 ">
                {" "}
                Performed over 25,000 laser cataract surgeries
              </li>
              <li className="text-gray-600  ">
                {" "}
                Expert in ablative & incisional refractive surgeries (LASIK /
                ICL)
              </li>
            </ul>
          </div>
          <div>
            <ul className="list list-disc list-inside space-y-1 sm:space-y-2">
              <h3>Past Professional Experience</h3>
              <li className="text-gray-600 ">
                {" "}
                Ex-Medical Officer,
                <span className="text-lg font-semibold text-gray-700">
                  Aravind Eye Hospital, Coimbatore
                </span>{" "}
              </li>
              <li className="text-gray-600 ">
                {" "}
                Ex-Senior Consultant,
                <span className="text-lg font-semibold text-gray-700">
                  {" "}
                  Lotus Eye Care Hospital, Salem{" "}
                </span>{" "}
              </li>
              <li className="text-gray-600">
                Ex-Senior Consultant,{" "}
                <span className="text-lg font-semibold text-gray-700">
                  {" "}
                  Chaitanya Eye Hospital, Trivandrum{" "}
                </span>
              </li>
              <li className="text-gray-600 ">
                {" "}
                Ex-Senior Consultant,{" "}
                <span className="text-lg font-semibold text-gray-700">
                  {" "}
                  Sadhuram Eye Hospital, Hyderabad{" "}
                </span>
              </li>
              <li className="text-gray-600 ">
                {" "}
                Ex-Chief Consultant,{" "}
                <span className="text-lg font-semibold text-gray-700">
                  Vasan Eye Care Hospital, Himayat Nagar, Hyderabad{" "}
                </span>
              </li>
              <li className="text-gray-600">
                Ex-Visiting Surgeon,{" "}
                <span className="text-lg font-semibold text-gray-700">
                  Lions Eye Hospital, Bodhan
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-5 md:mx-14 lg:mx-20 my-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <img
              src="/misandvis.png"
              className="rounded-xl shadow-md"
              alt="header"
            />
            <div className="mt-10 space-y-5">
              <div className="flex gap-4 items-start bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition">
                <div className="min-w-[40px]">
                  <img
                    src="/mission.png"
                    alt
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#2e8cfe] text-lg mb-1">
                    Mission
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Our Vision is to become the premier destination for those
                    seeking top-notch eye care, setting the standard for
                    excellence in Hyderabad and beyond
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition">
                <div className="min-w-[40px]">
                  <img
                    src="handshake.png"
                    alt
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#2e8cfe] text-lg mb-1">
                    Values
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Our Vision is to become the premier destination for those
                    seeking top-notch eye care, setting the standard for
                    excellence in Hyderabad and beyond
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center">
            <img src="/missioneye.png" className="w-full max-w-lg mx-auto" />
          </div>
        </div>
      </div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Find Us on the map</h2>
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

export default AboutUs;
