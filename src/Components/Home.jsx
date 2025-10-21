import React from "react";

import { useState, useEffect } from "react";

import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Navbar from "./Navbar";
import Footer from "./Footer";

import AccordionData from "./SampleAccordion/AccordionData";
import AllServices from "./Allservices";

const Home = () => {
  const [years, setYears] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const countDown = setInterval(() => {
      setYears((prev) => {
        if (prev >= 21) {
          clearInterval(countDown);
          return prev;
        }
        return prev + 1;
      });
    }, 100);
    return () => clearInterval(countDown);

    
  }, [years]);

  useEffect(() => {
    const countDown = setInterval(() => {
      setCount((prev) => {
        if (prev >= 26) {
          clearInterval(countDown);
          return prev;
        }
        return prev + 1;
      });
    }, 100);
    return () => clearInterval(countDown);
  }, [count]);


  useEffect(()=>{
    window.scrollTo(0,0)
  },[])

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: true,
  };

  const slides = [
    {
      image: "/homebanner1.png",
      description: "Eye Specialist You Can Trust",
    },
    {
      image: "/homebanner2.png",
      description: "Best eye doctors with personalized treatment plans",
    },
    {
      image: "/homebanner3.png",
      description: "Bright View Eye Hospital",
    },
  ];

  return (
    <>
      
      <div className=" overflow-hidden shadow-lg">
        <div className="relative left-1/2 right-1/2 -translate-x-1/2 w-screen">
          <Slider {...settings}>
            {slides.map((x, i) => (
              <div key={i} className="relative">
                <img
                  src={`${x.image}`}
                  alt={`Slide ${i}`}
                  className="block w-full h-64 md:h-96 lg:h-[480px] object-cover"
                />

                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center px-4 md:px-8 text-center">
                  <h2 className="text-lg md:text-2xl lg:text-4xl font-bold text-white ">
                    {x.description}
                  </h2>

                  <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-2 md:py-3 md:px-4  text-xs rounded-full transition">
                    Book an Appointment
                  </button>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <AllServices/>

      <section className="mt-1 px-5 py-5 md:px-14 lg:px-20">
        <p className="text-2xl text-center font-bold md:text-4xl">
          About <span className="text-[#2e8cfe]">Us</span>
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 py-10 items-center">
          <div>
            <img
              src="/homeabout.jpg"
              className="w-full h-[400px] md:h-[500px] object-cover rounded-xl shadow-md"
            />
          </div>
          <div className="space-y-6">
            <p className="text-gray-700 text-lg leading-relaxed">
              <span className="text-[#2e8cfe] font-bold">
                Bright View Eye Hospital,
              </span>
              with a team of experienced ophthalmologists and advanced
              diagnostic and surgical equipment, we provide comprehensive eye
              care for patients of all ages. Your vision is our priority.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <img
                  src="/mission.png"
                  alt="Mission Icon"
                  className=" w-10 h-10 "
                />
                <div>
                  <h3 className="text-xl font-semibold">Our Goal</h3>
                  <p className="text-[#525151] text-sm md:text-base">
                    To become the premier destination for those seeking
                    top-notch eye care, setting the standard for excellence in
                    Hyderabad and beyond.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <img src="/handshake.png" alt="" className="w-10 h-10" />
                <div>
                  <h3 className="text-xl font-semibold">Mission</h3>
                  <p className="text-[#525151] text-sm md:text-base">
                    Our mission is to provide affordable, high-quality, and
                    compassionate eye care, improving vision and enhancing
                    lives.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 bg-blue-200 p-6 rounded-xl ">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2e8cfe]">
                  {years} years of
                </h2>
                <p className="text-gray-700 text-sm">
                  laser cataract surgical (Phacoemulsification)
                </p>
              </div>
              <div className="hidden md:block border-2 h-[8vh]"></div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2e8cfe]">{count}K+</h2>
                <p className="text-gray-700 text-sm">
                  laser cataract surgical
                </p>
              </div>
              <div className="hidden md:block border-2 h-[8vh]"></div>
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2e8cfe]">{count}K+</h2>
                <p className="text-gray-700 text-sm">Happy Patients</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="px-4 sm:px-6 md:px-10 lg:px-20  py-8 sm:py-10  m-4 sm:m-6 rounded-xl shadow-xl border-4 border-white">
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
      <AccordionData/>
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
      
    </>
  );
};

export default Home;
