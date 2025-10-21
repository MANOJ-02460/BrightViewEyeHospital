import React,{useState, useEffect} from 'react'

const Ourservice = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://bv-hospital-backend.onrender.com/getAllServices");
        const value = await response.json();
        setData(value.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData(); 
  }, []); 

  if (loading) return <p>Loading...</p>;
  if (!data) return <p>No data found</p>;

  return (
   <div>
  
  <div className='p-4 md:p-6'>
    <h1 className='text-center font-bold text-3xl md:text-4xl p-2'>
      Our Best <span className='text-blue-400'>Services</span>
    </h1>
    <p className='text-center font-normal text-lg md:text-lg'>
      At <span className='text-green-800 font-semibold'>Bright View</span> Eye Hospital, we are dedicated to delivering world-class eye care with compassion,
      <br className="hidden md:block" />
      precision, and the latest technology.
    </p>
  </div>

  
  <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 p-4 md:p-6 mx-auto'>
    {data.map((x) => {
      return (
        <div
          key={x._id}
          className='border-2 border-blue-300 rounded-2xl w-full h-auto shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between'
        >
          
          <p className='text-gray-700 text-center text-base md:text-lg p-4 md:p-6 lg:p-3 lg:text-base'>
            {x.description}
          </p>

          
          <div className='flex flex-col md:flex-row justify-between items-center gap-3 bg-blue-500  md:p-4 w-full rounded-b-xl py-3'>
            <h2 className='text-xl md:text-2xl font-semibold text-white text-center md:text-left lg:text-base'>
              {x.title}
            </h2>
            <button className='lg:text-sm font-semibold text-blue-600 border border-blue-600 rounded-md px-4 py-2 text-base md:text-lg bg-white hover:bg-amber-300 hover:text-white transition duration-300'>
              Read More
            </button>
          </div>
        </div>
      );
    })}
  </div>
</div>

  )
}

export default Ourservice