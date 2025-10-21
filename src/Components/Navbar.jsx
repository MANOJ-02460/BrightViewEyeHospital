import React from "react";

import { CiLocationOn } from "react-icons/ci";
import { FiPhoneCall } from "react-icons/fi";
import { FaLocationDot } from "react-icons/fa6";
import { AiOutlineGlobal } from "react-icons/ai";
import {FaChevronDown, FaChevronUp} from "react-icons/fa"
import { HiMenu, HiX } from 'react-icons/hi';
import {Link} from "react-router-dom"





import { useState, useEffect } from "react";
import Footer from "./Footer";

const Navbar = () => {

    const [showServices, setShowServices] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [data, setData] = useState([]);

  const toggle = () => setShowServices(prev => !prev);
  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://bv-hospital-backend.onrender.com/getAllServices");
        const value = await response.json();
        setData(value.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } 
    };
    fetchData();
  }, []);


  return (
    <>
      <div>
        <div className="hidden md:flex justify-end gap-5 px-5 py-3">
          <p className="flex justify-start gap-3 items-center">
            <FaLocationDot className="text-[#2e8cfe] text-2xl" />
            H.O 6-3-1092/A, A Block, Shanti Shikhara Appartments
          </p>
          <p className="flex justify-start gap-3 items-center">
            <FiPhoneCall className="text-[#2e8cfe] text-2xl" />
            +91 7207573049
          </p>
          <a className="flex justify-start gap-3 items-center">
            <span>
              <AiOutlineGlobal className="text-[#2e8cfe] text-2xl" />
            </span>
          </a>
        </div>

        <nav className="bg-white shadow-md relative z-50">
          <div className="max-w-10xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center ">
            <div className="flex-shrink-0">
              <img src="/MainLogo.png" alt="logo" className="h-16 w-auto" />
            </div>

            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-3xl text-gray-600 focus:outline-none"
              >
                {mobileMenuOpen ? <HiX /> : <HiMenu />}
              </button>
            </div>

            <ul className="hidden lg:flex space-x-6 items-center font-medium text-gray-700 md:text-base">
              <li>
                <Link to="/" className="px-4 py-2 md:px-2 rounded-md  transition-all hover:border-b-2 border-[#2e8cfe] hover:text-[#2e8cfe] font-semibold">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="px-4 py-2 rounded-md  transition-all hover:border-b-2 border-[#2e8cfe] hover:text-[#2e8cfe] font-semibold">
                  About Us
                </Link>
              </li>
              <Link>
              <li className="relative">
                <button
                  onClick={toggle}
                  className="flex items-center hover:border-b-2 border-[#2e8cfe] hover:text-[#2e8cfe] rounded-md px-4 py-2"
                >
                  <span className="mr-1 ">Services</span>
                  {showServices ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {showServices && (
                  <ul className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 shadow-lg rounded-md z-50">
                   <Link to="/service"> <li className="px-4 py-2 hover:bg-[#2e8cf6] cursor-pointer hover:text-white">All Services</li></Link>
                    {data.map((item, index) => (
                      
                      
                      <li
                        key={index}
                        className="px-4 py-2 hover:bg-[#2e8cf6] cursor-pointer hover:text-white"
                      >
                        {item.title}
                      </li>
                      
                    ))}
                  </ul>
                )}
              </li>
              </Link>
              <li>
                <Link to="/contact" className="px-4 py-2 rounded-md  transition-all hover:border-b-2 border-[#2e8cfe] hover:text-[#2e8cfe] font-semibold">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/bookanappointment"
                  className="bg-blue-500 text-white hover:bg-blue-600 rounded-2xl w-48 h-12 flex items-center justify-center text-sm font-semibold"
                >
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden bg-white shadow-md border-t border-gray-200 px-4 pb-4 pt-2 space-y-3">
              <Link
                to="/"
                className="block text-gray-700 hover:text-blue-600"
                onClick={toggleMobileMenu}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="block text-gray-700 hover:text-blue-600"
                onClick={toggleMobileMenu}
              >
                About Us
              </Link>

              <div>
                <button
                  onClick={toggle}
                  className="flex items-center w-full text-left text-gray-700 hover:text-blue-600"
                >
                  <span className="mr-1">Services</span>
                  {showServices ? <FaChevronUp /> : <FaChevronDown />}
                </button>
                {showServices && (
                  <ul className="mt-2 pl-4 space-y-1">
                    <Link to="/allservice"> <li className="hover:text-[#2e8cf6] cursor-pointer text-gray-600 text-sm">All Services</li></Link>
                    {data.map((item, index) => (
                      <li
                        key={index}
                        className="text-sm text-gray-600 hover:text-blue-500 cursor-pointer"
                      >
                        {item.title}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Link
                to="/contact"
                className="block text-gray-700 hover:text-blue-600"
                onClick={toggleMobileMenu}
              >
                Contact
              </Link>
              <Link
                to="/bookanappointment"
                className="block bg-blue-500 text-white text-center py-2 rounded-lg hover:bg-blue-600 font-semibold w-40 text-sm"
                onClick={toggleMobileMenu}
              >
                Book an Appointment
              </Link>
            </div>
          )}

          <div className="flex  justify-between items-center px-4 py-4 bg-white shadow-md flex-wrap ">
            <div className="text-gray-800  sm:text-left  sm:mb-0 ">
              <p className="text-xl sm:text-2xl font-bold ">
                Dr. M. Purandhar Reddy
              </p>
              <p className="text-sm sm:text-base text-right font-bold text-blue-600 ">
                M.S, FICO
              </p>
            </div>
            <div className="text-right mt-4 sm:mt-0 text-gray-800">
              <h3 className="text-base sm:text-lg font-semibold">
                For Appointment
              </h3>
              <h6 className="flex items-center justify-end gap-2 text-blue-600 hover:underline">
                <FiPhoneCall className="text-lg" />
                <Link to="tel:+917207573049">+91 72075 73049</Link>
              </h6>
            </div>
          </div>
        </nav>
      </div>

      
    </>
  );
};

export default Navbar;
