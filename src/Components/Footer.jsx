import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const services = [
    "CATARACT",
    "Refractive Surgery",
    "Glaucoma",
    "Retina Services",
    "Diabetic Retinopathy",
    "Headache Clinic",
    "Oculoplasty",
    "Pterygium",
    "Contact Lens Services",
    "Cornea Segment",
  ];

  const quickLinks = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About Us", path: "/about" },
    { id: 3, name: "Services", path: "/allservice" },
    { id: 4, name: "Contact", path: "/contact" },
  ];
  return (
    <>
      <div>
        <div className="mt-16 mx-auto px-8 sm:px-16 lg:px-32 py-10 bg-[url(/footereye.png)]   bg-[#F5F0F0] text-white relative bg-no-repeat bg-center bg-contain ">
          <span className="absolute top-2 right-2">
            <svg
              width="93"
              height="93"
              viewBox="0 0 93 93"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="2.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
            </svg>
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 border-b-2 border-b-gray-700 py-8 md:grid-cols-2">
            <div>
              <img
                src="https://brightvieweye.netlify.app/images/logo1.png"
                className="h-20"
                alt="LOGO"
              />
              <p className="text-[#525151] font-medium my-4 ">
                We Are Dedicated To Preserving And Enhancing Your Vision With
                Compassionate, Expert Care
              </p>
              <div className="flex space-x-4 ">
                <a
                  href="https://www.facebook.com/people/Bright-View-Eye-Hospital/61575940485305/"
                  target="_blank"
                  aria-label="Facebook"
                  className="flex justify-center items-center w-8 h-8 border-2 border-gray-400 rounded-full text-gray-400 group hover:bg-[#2e8cfe] duration-100 "
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.linkedin.com/company/bright-view-eye-hospital/?viewAsMember=true"
                  target="_blank"
                  aria-label="Twitter"
                  className="flex justify-center items-center w-8 h-8 border-2 border-gray-400 rounded-full text-gray-400 group hover:bg-[#2e8cfe] duration-100"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://www.instagram.com/brightvieweyehospital/?next=%2F"
                  target="_blank"
                  aria-label="Instagram"
                  className="flex justify-center items-center w-8 h-8 border-2 border-gray-400 rounded-full text-gray-400 group hover:bg-[#2e8cfe] duration-100"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
            <div>
              <h2 className="text-green-700 text-2xl font-bold mb-4">
                Our Services
              </h2>
              <ul>
                {services.map((array, index) => {
                  return (
                    <li
                      key={index}
                      className="text-[#525151] font-medium cursor-pointer hover:text-[#2e8cfe] block "
                    >
                      {array}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="sm:mt-8 lg:mt-0">
              <h3 className="text-green-700 text-2xl font-bold mb-4">
                Quick Links
              </h3>
              <ul>
                {quickLinks.map((array, index) => {
                  return (
                    <li key={index}>
                      <Link
                        to={array.path}
                        className="text-[#525151] font-medium cursor-pointer hover:text-[#2e8cfe]"
                      >
                        {array.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="text-[#525151] font-medium sm:mt-8 lg:mt-0">
              <h2 className="text-green-700 text-2xl font-bold mb-4">
                Contact Us
              </h2>
              <p>H.O 6-3-1092/A,</p>
              <p>First Floor, Above CSB bank</p>
              <p>A-Block Shanti Shikhara Appartments,</p>
              <p>Somajiguda</p>
              <p>
                <a href="tel:+917207573049">
                  <span>Phone:</span>+91 7207573049
                </a>
              </p>
              <a href="mailto:info@brightvieweyehospital.com">
                <span>Email</span>:
                <span className="text-[#2c8efc]">
                  {" "}
                  info@brightvieweyehospital.com{" "}
                </span>
              </a>
            </div>
          </div>
          <span className="absolute bottom-2 left-2">
            <svg
              width="93"
              height="93"
              viewBox="0 0 93 93"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="2.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="2.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="24.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="46.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="68.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="2.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="24.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="46.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="68.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
              <circle cx="90.5" cy="90.5" r="2.5" fill="#9ca3af"></circle>
            </svg>
          </span>
          <div className="text-center py-3 text-[#525151] text-base">
            <p>Copy Right Bright View Eye Hospital.com</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
