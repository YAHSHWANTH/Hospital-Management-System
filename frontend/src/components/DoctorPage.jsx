// import { useEffect, useState } from 'react';
// import axios from 'axios';

// const DoctorPage = () => {
//   const [doctors, setDoctors] = useState([]);

//   useEffect(() => {
//     const fetchDoctors = async () => {
//       try {
//         const res = await axios.get('http://localhost:4444/api/doctors/get-doctors'); // update the URL as per your backend
//         setDoctors(res.data);
//       } catch (err) {
//         console.error('Error fetching doctors:', err);
//       }
//     };

//     fetchDoctors();
//   }, []);

//   return (
//     <div className='h-full max-w-7xl flex flex-col m-auto justify-center items-center overflow-auto'>
//       <p className='font-semibold text-3xl pt-16 mb-4'>Meet Our Specialist</p>

//       <div className='flex flex-wrap justify-center gap-6'>
//         {doctors.map((doctor, idx) => (
//           <div key={idx} className="w-[270px] h-[300px] bg-[#D4A373] border border-gray-200 rounded-lg shadow flex justify-center">
//             <div className="flex flex-col items-center justify-center p-4">
//               <img className="w-24 h-24 mb-3 rounded-full shadow-lg" src={doctor.image} alt={doctor.name} />
//               <h5 className="mb-1 text-xl font-medium text-black">{doctor.name}</h5>
//               <span className="text-sm text-black">{doctor.specialization}</span>
//               <div className="flex mt-4 md:mt-6">
//                 <a href="/appointment" className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-700 dark:focus:ring-gray-700 ms-3">
//                   Book Appointment
//                 </a>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default DoctorPage;




import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DoctorPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await axios.get('http://localhost:4444/api/doctors/get-doctors');
        setDoctors(res.data);
        setLoading(false); 
      } catch (err) {
        console.error('Error fetching doctors:', err);
        setError('Failed to load doctors. Please try again later.');
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fefae0] to-[#faedcd] flex flex-col items-center px-4 py-8">
      <div className="max-w-7xl w-full">
        <h1 className="text-4xl md:text-5xl font-bold pt-8 md:pt-16 mb-2 text-[#5f370e] text-center">
          Meet Our Specialists
        </h1>
        <p className="text-md md:text-lg text-[#5f370e] max-w-3xl mx-auto text-center mb-10">
          Our doctors are highly qualified, experienced, and trusted by thousands of patients. 
          Were proud to have a team of dedicated professionals ready to care for you.
        </p>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5f370e]"></div>
          </div>
        ) : error ? (
          <div className="text-red-600 text-center p-6 bg-red-100 rounded-lg max-w-md mx-auto">
            {error}
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center p-6 bg-yellow-100 rounded-lg max-w-md mx-auto">
            No doctors available at the moment. Please check back later.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10">
            {doctors.map((doctor, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="h-48 bg-[#D4A373] flex items-center justify-center">
                  {doctor.image ? (
                    <img 
                      className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover" 
                      src={doctor.image} 
                      alt={doctor.name} 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/128?text=Doctor";
                      }}
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-gray-200 flex items-center justify-center text-gray-500">
                      No Image
                    </div>
                  )}
                </div>
                <div className="p-6 text-center">
                  <h2 className="text-xl font-bold text-[#5f370e] mb-1">{doctor.name}</h2>
                  <p className="text-gray-600 font-medium mb-4">{doctor.specialization}</p>
                  {doctor.experience && (
                    <p className="text-sm text-gray-500 mb-4">Experience: {doctor.experience} years</p>
                  )}
                  <button
                    className="w-full px-4 py-2 text-sm font-medium text-white bg-[#5f370e] rounded-lg hover:bg-[#432c0c] transition duration-300 focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
                    onClick={() => navigate('/appointment', { state: { doctor: doctor } })}
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-center mb-6">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-[#5f370e] text-white font-medium rounded-lg hover:bg-[#432c0c] transition duration-300 flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-[#D4A373]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorPage;