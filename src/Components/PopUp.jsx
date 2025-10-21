import React, { useState,useEffect } from 'react'

const PopUp = () => {
    const[pop,setPop] = useState(false);
    const [data, setData] = useState({
    PatientName: '',
    Email: '',
    PhoneNumber: '',
    Date: '',
    Message: ''
  });

   

    const change = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    setPop(false);
  };


   useEffect(() => {
        const timer = setTimeout(() => {
             
            setPop(true)
            
        }, 3000);
        return () => clearTimeout(timer)
  }, []);

  return (
    <>
    {pop && (
        <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex justify-center items-center z-50">
          <div className="w-full max-w-3xl mx-auto p-8 bg-white rounded-lg shadow-lg relative mt-15">
            <button
              onClick={() => setPop(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-600 text-2xl font-bold "
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
              Book an <span className="text-amber-400">Appointment</span>
            </h2>

            <form className="grid gap-4 md:grid-cols-1 lg:grid-cols-2 w-full" onSubmit={submit}>
              <div className="flex flex-col">
                <label className="text-gray-700 font-medium mb-1">
                  Patient Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="PatientName"
                  value={data.PatientName}
                  placeholder="Enter Patient Name"
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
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
                  Message (Optional)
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

              <div className="lg:col-span-2 mt-4">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                >
                  Book An Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      </>
  )
}

export default PopUp