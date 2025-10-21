import React from "react";
import { useState, useEffect} from "react";

const Allservices = () => {

     const [data, setData] = useState(null)
     const [loading, setLoading] = useState(true);

     useEffect(()=>{

        const fetchData = async() =>{
            
            try{

                const response = await fetch("https://bv-hospital-backend.onrender.com/getAllServices");
                const val = await response.json();
                setData(val.data);
            }catch (error) {

                console.error('Error fetching data:', error)

            } finally {

                setLoading(false)
            }

        };
        fetchData()

     },[])

     if(loading) return <p>Loading...</p>
     if(!data) return <p>No data Found</p>

  return (
    <div>
      <div className="mx-5 my-20 lg:mx-20 md:mx-14">
        <div className="text-center">
          <h2 className="font-bold text-3xl">
            Our Best <span className="text-[#2e8cfe]">Services</span>
          </h2>
          <p className="text-[#525151] text-base md:text-lg mt-4 max-w-3xl mx-auto">
            At <span className="text-green-700 font-bold">Bright View </span>Eye
            Hospital, we are dedicated to delivering world-class eye care with
            compassion, precision, and the latest technology.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 p-4 md:p-6 mx-auto flex-wrap">
          {data.map((x) => {
            return (
              <div
                key={x._id}
                className="border-2 border-blue-300 rounded-2xl w-full h-auto shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between"
              >
                <div className="relative  group overflow-hidden rounded-t-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
                    
                    {x.symptoms.map((y)=>{
                        return(
                            <div>
                                <img src={y.image} alt={x.title} className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"/>
                            </div>
                        )
                    })} 
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-sm text-gray-200 text-center">
                <p>
                  {x.description}
                </p>
                 </div>
                 
                </div>
               
                <div className="flex flex-col md:flex-col justify-between items-center gap-3 bg-blue-500  md:p-4 w-full rounded-b-xl py-3  lg:flex-row">
                  <h2 className="text-sm md:text-sm font-semibold text-white text-center md:text-left lg:text-base ">
                    {x.title}
                  </h2>
                  <button className="lg:text-sm font-semibold text-blue-600 border border-blue-600 rounded-md px-4 py-2 text-base md:text-base bg-white hover:bg-amber-300 hover:text-white transition duration-300">
                    Read More
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Allservices;
