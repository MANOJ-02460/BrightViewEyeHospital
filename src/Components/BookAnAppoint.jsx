import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const BookAnAppoint = () => {
  const [data, setData] = useState({
    PatientName: "",
    Email: "",
    PhoneNumber: "",
    Date: "",
    Message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();

  const change = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const submit = async (event) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        "https://bv-hospital-backend.onrender.com/createAppointment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (res.ok) {
        alert("Appointment Is Booked");
        setData({
          patientName: "",
          phone: "",
          email: "",
          dateAndtime: "",
          message: "",
        });
      } else {
        setError(data.message || "Failed To booking appointment.");
      }
    } catch {
      setError("Network Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      
      <div className="relative w-full h-64 md:h-96">
        <img
          src="/appointmentbanner.png"
          alt="Appointment Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 bg-opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold">
            Book An Appointment
          </h1>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-md mb-10 mt-10">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#2e8cfe]">
          Patient Appointment Form
        </h2>

        <form
          className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 w-full"
          onSubmit={submit}
        >
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">
              Patient Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="PatientName"
              value={data.PatientName}
              placeholder="Enter Patient Name"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline focus:ring-2 focus:ring-blue-400"
              required
              onChange={change}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="Email"
              value={data.Email}
              placeholder="Enter Your Email"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={change}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="PhoneNumber"
              value={data.PhoneNumber}
              placeholder="Enter 10-digit Phone Number"
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={change}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">
              Appointment Date & Time <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="Date"
              value={data.Date}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
              onChange={change}
            />
          </div>

          <div className="flex flex-col lg:col-span-2">
            <label className="text-gray-700 font-medium mb-1">
              Message ( Optional )
            </label>
            <textarea
              name="Message"
              value={data.Message}
              rows="4"
              placeholder="Write your message here..."
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={change}
            ></textarea>
          </div>

          <div className="text-center flex justify-center items-center md:col-span-2">
            <button
              type="submit"
              className="bg-[#2e8cfe] w-full hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg shadow-md transition "
            >
              Book An Appointment
            </button>
          </div>
        </form>
      </div>

      <div>
        <h1 className="text-black text-center font-bold text-3xl">
          Find Us on the Map
        </h1>
        <div className="w-full h-[50vh] relative  overflow-hidden  border border-gray-200 py-10 px-10">
          <iframe
            title="Bright View Eye Hospital Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.708933693258!2d78.45470141088379!3d17.425750601629588!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb971de09a5b61%3A0xd9c69b27a8212219!2sBright%20View%20Eye%20Hospital!5e0!3m2!1sen!2sin!4v1750066425346!5m2!1sen!2sin"
            className="absolute top-0 left-0 w-full h-full p-5 rounded-5xl"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
      
    </div>
  );
};

export default BookAnAppoint;
