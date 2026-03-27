// import { useEffect, useState } from 'react';
// import axios from 'axios';
// // import { useNavigate } from 'react-router-dom'; // Uncomment if using navigation

// const Mypage = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const userEmail = localStorage.getItem('email');
//   // const navigate = useNavigate(); // Uncomment if using navigation

//   useEffect(() => {
//     if (!userEmail) {
//       alert("Please log in to view your appointments.");
//       // navigate('/login'); // Uncomment if using navigation
//       setLoading(false);
//       return;
//     }

//     const fetchAppointments = async () => {
//       try {
//         const res = await axios.get('http://localhost:4444/appointment/get-appointments');
//         const allAppointments = res.data;
//         console.log("appointments....",allAppointments)

//         const userAppointments = allAppointments.filter(
//           (app) => app.email === userEmail
//         );

//         setAppointments(userAppointments);
//       } catch (err) {
//         console.error('Error fetching appointments:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAppointments();
//   }, [userEmail]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#fefae0] to-[#faedcd] px-6 py-10">
//       <div className="max-w-4xl mx-auto">
//         <h1 className="text-3xl font-bold text-center text-[#5f370e] mb-6">My Appointments</h1>

//         {loading ? (
//           <p className="text-center text-gray-600">Loading appointments...</p>
//         ) : appointments.length === 0 ? (
//           <p className="text-center text-gray-600">No appointments found for your account.</p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {appointments.map((appointment, idx) => (
//               <div
//                 key={idx}
//                 className="bg-[#D4A373] text-black p-5 rounded-xl shadow-lg border border-gray-300"
//               >
//                 <h3 className="text-xl font-semibold mb-2">Dr. {appointment.doctor}</h3>
//                 <p><strong>Patient:</strong> {appointment.patient}</p>
//                 <p><strong>Date:</strong> {appointment.appointmentDate}</p>
//                 <p><strong>Time:</strong> {appointment.time || 'Not specified'}</p>
//                 <p><strong>Phone:</strong> {appointment.phone}</p>
//                 <p><strong>Email:</strong> {appointment.email}</p>
//                 {appointment.reason && (
//                   <p><strong>Reason:</strong> {appointment.reason}</p>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Mypage;








// import { useEffect, useState } from 'react';
// import axios from 'axios';
// const tabletOptions = ['Paracetamol', 'Amoxicillin', 'Ibuprofen', 'Cetirizine'];
// const tonicOptions = ['Cough Syrup', 'Iron Supplement', 'Vitamin D Syrup'];

// const Mypage = () => {
//   const [appointments, setAppointments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [openFormIndex, setOpenFormIndex] = useState(null);
//   const [medicineForms, setMedicineForms] = useState({});

//   const userEmail = localStorage.getItem('email');
  

//   useEffect(() => {
//     if (!userEmail) {
//       alert("Please log in to view your appointments.");
//       setLoading(false);
//       return;
//     }

//     const fetchAppointments = async () => {
//       try {
//         const res = await axios.get('http://localhost:4444/appointment/get-appointments');
//         const userAppointments = res.data.filter(app => app.email === userEmail);
//         setAppointments(userAppointments);
//       } catch (err) {
//         console.error('Error fetching appointments:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAppointments();
//   }, [userEmail]);

//   const handleToggleForm = (index) => {
//     setOpenFormIndex(openFormIndex === index ? null : index);
//   };

//   const handleAddMedicine = (index) => {
//     const updatedForms = { ...medicineForms };
//     if (!updatedForms[index]) updatedForms[index] = [];

//     updatedForms[index].push({
//       tablet: '',
//       capsuleCount: '',
//       dosage: { morning: '', afternoon: '', night: '' },
//       tonic: '',
//       tonicAmount: ''
//     });

//     setMedicineForms(updatedForms);
//   };

//   const handleFormChange = (index, fieldIndex, field, value) => {
//     const updatedForms = { ...medicineForms };
//     if (field === 'tablet' || field === 'capsuleCount' || field === 'tonic' || field === 'tonicAmount') {
//       updatedForms[index][fieldIndex][field] = value;
//     } else {
//       updatedForms[index][fieldIndex].dosage[field] = value;
//     }
//     setMedicineForms(updatedForms);
//   };

//   const handleSubmitMedicines = (index) => {
//     const selectedAppointment = appointments[index];
//     const medicines = medicineForms[index];

//     // Send to backend (customize this route and payload as per your backend setup)
//     axios.put('http://localhost:4444/appointment/update-medicines', {
//       appointmentId: selectedAppointment._id,
//       medicines,
//     })
//       .then(() => alert('Medicines saved successfully!'))
//       .catch(() => alert('Error saving medicines.'));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-[#fefae0] to-[#faedcd] px-4 py-8">
//       <div className="max-w-3xl mx-auto">
//         <h1 className="text-3xl font-bold text-center text-[#5f370e] mb-6">My Appointments</h1>

//         {loading ? (
//           <p className="text-center text-gray-600">Loading appointments...</p>
//         ) : appointments.length === 0 ? (
//           <p className="text-center text-gray-600">No appointments found for your account.</p>
//         ) : (
//           <div className="space-y-6">
//             {appointments.map((appointment, index) => (
//               <div
//                 key={index}
//                 className="bg-[#D4A373] text-black p-5 rounded-xl shadow-lg border border-gray-300"
//               >
//                 <h3 className="text-xl font-semibold mb-2">Dr. {appointment.doctor}</h3>
//                 <p><strong>Patient:</strong> {appointment.patient}</p>
//                 <p><strong>Date:</strong> {appointment.appointmentDate}</p>
//                 <p><strong>Time:</strong> {appointment.time || 'Not specified'}</p>
//                 <p><strong>Phone:</strong> {appointment.phone}</p>
//                 <p><strong>Email:</strong> {appointment.email}</p>
//                 {appointment.reason && (
//                   <p><strong>Reason:</strong> {appointment.reason}</p>
//                 )}

//                 <button
//                   className="mt-4 bg-[#5f370e] text-white py-2 px-4 rounded hover:bg-[#3e2409]"
//                   onClick={() => handleToggleForm(index)}
//                 >
//                   {openFormIndex === index ? 'Close Medicine Form' : 'Add Medicines'}
//                 </button>

//                 {openFormIndex === index && (
//                   <div className="mt-4 bg-white rounded-lg p-4 space-y-4">
//                     {(medicineForms[index] || []).map((entry, fieldIndex) => (
//                       <div key={fieldIndex} className="border border-gray-300 rounded-lg p-4 space-y-3">
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div>
//                             <label className="block text-sm font-semibold">Tablet</label>
//                             <select
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.tablet}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'tablet', e.target.value)
//                               }
//                             >
//                               <option value="">Select Tablet</option>
//                               {tabletOptions.map((opt, i) => (
//                                 <option key={i} value={opt}>{opt}</option>
//                               ))}
//                             </select>
//                           </div>
//                           <div>
//                             <label className="block text-sm font-semibold">No. of Capsules</label>
//                             <input
//                               type="number"
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.capsuleCount}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'capsuleCount', e.target.value)
//                               }
//                             />
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                           <div>
//                             <label className="block text-sm font-semibold">Morning</label>
//                             <input
//                               type="number"
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.dosage.morning}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'morning', e.target.value)
//                               }
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-sm font-semibold">Afternoon</label>
//                             <input
//                               type="number"
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.dosage.afternoon}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'afternoon', e.target.value)
//                               }
//                             />
//                           </div>
//                           <div>
//                             <label className="block text-sm font-semibold">Night</label>
//                             <input
//                               type="number"
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.dosage.night}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'night', e.target.value)
//                               }
//                             />
//                           </div>
//                         </div>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                           <div>
//                             <label className="block text-sm font-semibold">Tonic</label>
//                             <select
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.tonic}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'tonic', e.target.value)
//                               }
//                             >
//                               <option value="">Select Tonic</option>
//                               {tonicOptions.map((opt, i) => (
//                                 <option key={i} value={opt}>{opt}</option>
//                               ))}
//                             </select>
//                           </div>
//                           <div>
//                             <label className="block text-sm font-semibold">Tonic (in mL)</label>
//                             <input
//                               type="number"
//                               className="w-full border px-2 py-1 rounded"
//                               value={entry.tonicAmount}
//                               onChange={(e) =>
//                                 handleFormChange(index, fieldIndex, 'tonicAmount', e.target.value)
//                               }
//                             />
//                           </div>
//                         </div>
//                       </div>
//                     ))}

//                     <div className="flex flex-wrap gap-3">
//                       <button
//                         className="bg-green-600 text-white py-1 px-4 rounded hover:bg-green-700"
//                         onClick={() => handleAddMedicine(index)}
//                       >
//                         Add Medicine
//                       </button>

//                       <button
//                         className="bg-blue-600 text-white py-1 px-4 rounded hover:bg-blue-700"
//                         onClick={() => handleSubmitMedicines(index)}
//                       >
//                         Submit
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Mypage;




import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { FaDownload, FaFilePrescription, FaPills, FaCalendarCheck } from 'react-icons/fa';
import { MdOutlineLocalPharmacy, MdOutlineWaterDrop } from 'react-icons/md';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const tabletOptions = ['Paracetamol', 'Amoxicillin', 'Ibuprofen', 'Cetirizine'];
const tonicOptions = ['Cough Syrup', 'Iron Supplement', 'Vitamin D Syrup'];

const Mypage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openFormIndex, setOpenFormIndex] = useState(null);
  const [medicineForms, setMedicineForms] = useState({});
  const userEmail = localStorage.getItem('email') || '';
  const printRefs = useRef([]);

  useEffect(() => {
    printRefs.current = printRefs.current.slice(0, appointments.length);
  }, [appointments]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        if (!userEmail) {
          setAppointments([]);
          setError("Please log in to view your appointments");
          setLoading(false);
          return;
        }

        const res = await axios.get('http://localhost:4444/appointment/get-appointments');
        const userAppointments = res.data.filter(app => app.email === userEmail);
        setAppointments(userAppointments);
        
        const initialForms = {};
        userAppointments.forEach((appointment, index) => {
          if (appointment.medicines && appointment.medicines.length > 0) {
            initialForms[index] = appointment.medicines;
          }
        });
        setMedicineForms(initialForms);
        
      } catch (err) {
        console.error('Error fetching appointments:', err);
        setError("Failed to load appointments. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [userEmail]);

  const handleToggleForm = (index) => {
    setOpenFormIndex(openFormIndex === index ? null : index);
    
    if (!medicineForms[index] && openFormIndex !== index) {
      const updatedForms = { ...medicineForms };
      updatedForms[index] = [];
      setMedicineForms(updatedForms);
    }
  };

  const handleAddMedicine = (index) => {
    const updatedForms = { ...medicineForms };
    if (!updatedForms[index]) updatedForms[index] = [];

    updatedForms[index].push({
      tablet: '',
      capsuleCount: '',
      dosage: { morning: '', afternoon: '', night: '' },
      tonic: '',
      tonicAmount: ''
    });

    setMedicineForms(updatedForms);
  };

  const handleFormChange = (index, fieldIndex, field, value) => {
    const updatedForms = { ...medicineForms };
    if (!updatedForms[index]) updatedForms[index] = [];
    if (!updatedForms[index][fieldIndex]) {
      updatedForms[index][fieldIndex] = {
        tablet: '',
        capsuleCount: '',
        dosage: { morning: '', afternoon: '', night: '' },
        tonic: '',
        tonicAmount: ''
      };
    }
    
    if (field === 'tablet' || field === 'capsuleCount' || field === 'tonic' || field === 'tonicAmount') {
      updatedForms[index][fieldIndex][field] = value;
    } else {
      updatedForms[index][fieldIndex].dosage[field] = value;
    }
    setMedicineForms(updatedForms);
  };

  const handleSubmitMedicines = async (index) => {
    if (!appointments[index] || !appointments[index]._id) {
      alert('Cannot identify appointment for updating.');
      return;
    }
    
    const selectedAppointment = appointments[index];
    const medicines = medicineForms[index] || [];

    try {
      await axios.put('http://localhost:4444/appointment/update-medicines', {
        appointmentId: selectedAppointment._id,
        medicines,
      });
      
      const updatedAppointments = [...appointments];
      updatedAppointments[index] = {
        ...updatedAppointments[index],
        medicines
      };
      setAppointments(updatedAppointments);
      
      alert('Medicines saved successfully!');
    } catch (err) {
      console.error('Error saving medicines:', err);
      alert('Error saving medicines. Please try again.');
    }
  };

  // New function for downloading prescription as PDF
  const downloadPDF = async (index) => {
    const element = printRefs.current[index];
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      const patientName = appointments[index]?.patient || 'Patient';
      const date = appointments[index]?.appointmentDate?.split('T')[0] || new Date().toISOString().split('T')[0];
      pdf.save(`Prescription_${patientName}_${date}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to download prescription. Please try again.');
    }
  };

  // Loading screen with animation
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <h1 className="text-3xl font-bold text-purple-800">Loading Your Appointments</h1>
          <p className="text-gray-600 mt-2">Please wait while we fetch your medical records...</p>
        </div>
      </div>
    );
  }

  // Error screen with nice styling
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-r from-red-50 to-red-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl p-8 max-w-lg w-full">
          <div className="text-red-500 text-5xl mb-4 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Oops!</h1>
          <p className="text-center text-red-600 mb-6">{error}</p>
          {!userEmail && (
            <div className="text-center">
              <a 
                href="/login" 
                className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-md"
              >
                Log in to View Appointments
              </a>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-center mb-8">
          <FaCalendarCheck className="text-purple-600 text-4xl mr-3" />
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
            My Appointments
          </h1>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <MdOutlineLocalPharmacy className="text-gray-400 text-5xl mx-auto mb-4" />
            <p className="text-xl text-gray-600">No appointments found for your account.</p>
            <a href="/appointments/new" className="mt-6 inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-md">
              Schedule an Appointment
            </a>
          </div>
        ) : (
          <div className="space-y-8">
            {appointments.map((appointment, index) => (
              <div
                key={appointment._id || index}
                className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              >
                {/* Header with gradient */}
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-white flex items-center">
                    <FaFilePrescription className="mr-2" /> 
                    Dr. {appointment.doctor}
                  </h3>
                  <div className="text-sm text-white opacity-90">
                    {appointment.appointmentDate?.split('T')[0]}
                  </div>
                </div>
                
                <div className="grid md:grid-cols-5 gap-4">
                  {/* Prescription details panel */}
                  <div 
                    ref={(el) => (printRefs.current[index] = el)} 
                    className="p-6 md:col-span-3 space-y-4 bg-white"
                    style={{minHeight: "300px"}}
                  >
                    {/* Hospital/Clinic Header - visible in PDF */}
                    <div className="border-b pb-4 mb-6">
                      <div className="text-center mb-2">
                        <h2 className="text-2xl font-bold text-purple-800">Health & Care Hospital</h2>
                        <p className="text-gray-600">123 Medical Avenue, Healthcare City</p>
                        <p className="text-gray-600">Phone: (123) 456-7890</p>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div>
                          <p className="font-semibold">Patient: {appointment.patient}</p>
                          <p className="text-sm text-gray-600">Phone: {appointment.phone}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">Date: {appointment.appointmentDate?.split('T')[0]}</p>
                          <p className="text-sm text-gray-600">Time: {appointment.time || 'Not specified'}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Main appointment details */}
                    <div>
                      <div className="font-semibold text-gray-700 mb-2">Doctor's Assessment</div>
                      <p className="text-gray-600 bg-gray-50 p-3 rounded">{appointment.reason || 'No specific reason provided'}</p>
                    </div>
                    
                    {/* Medicines section */}
                    {appointment.medicines && appointment.medicines.length > 0 ? (
                      <div className="mt-6">
                        <h4 className="font-semibold text-purple-800 mb-3 flex items-center">
                          <FaPills className="mr-2" /> 
                          Prescribed Medicines
                        </h4>
                        <div className="space-y-4">
                          {appointment.medicines.map((med, i) => (
                            <div key={i} className="border-l-4 border-purple-400 pl-4 py-2">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {med.tablet && (
                                  <div>
                                    <span className="font-medium text-gray-700">Tablet:</span> 
                                    <span className="ml-2">{med.tablet}</span>
                                  </div>
                                )}
                                {med.capsuleCount && (
                                  <div>
                                    <span className="font-medium text-gray-700">Capsules:</span> 
                                    <span className="ml-2">{med.capsuleCount}</span>
                                  </div>
                                )}
                              </div>
                              
                              {med.dosage && (
                                <div className="mt-1">
                                  <span className="font-medium text-gray-700">Dosage:</span>
                                  <div className="grid grid-cols-3 gap-2 mt-1 text-center">
                                    <div className={`p-1 rounded ${med.dosage.morning ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-400'}`}>
                                      Morning: {med.dosage.morning || '0'}
                                    </div>
                                    <div className={`p-1 rounded ${med.dosage.afternoon ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-400'}`}>
                                      Afternoon: {med.dosage.afternoon || '0'}
                                    </div>
                                    <div className={`p-1 rounded ${med.dosage.night ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-400'}`}>
                                      Night: {med.dosage.night || '0'}
                                    </div>
                                  </div>
                                </div>
                              )}
                              
                              {med.tonic && (
                                <div className="mt-2 flex items-center">
                                  <MdOutlineWaterDrop className="text-blue-500 mr-1" />
                                  <span className="font-medium text-gray-700">Tonic:</span> 
                                  <span className="ml-2">{med.tonic} {med.tonicAmount ? `(${med.tonicAmount} ml)` : ''}</span>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="mt-6 text-center py-6 bg-gray-50 rounded-lg">
                        <p className="text-gray-500">No medicines have been prescribed yet</p>
                      </div>
                    )}
                    
                    {/* Doctor's signature - visible in PDF */}
                    <div className="mt-8 pt-6 border-t text-right">
                      <p className="font-semibold">Dr. {appointment.doctor}</p>
                      <p className="text-sm text-gray-600">Health & Care Hospital</p>
                    </div>
                  </div>
                  
                  {/* Controls panel */}
                  <div className="p-6 md:col-span-2 bg-gray-50">
                    <div className="flex flex-col space-y-4">
                      <button
                        onClick={() => downloadPDF(index)}
                        className="flex items-center justify-center bg-gradient-to-r from-green-600 to-green-500 text-white px-4 py-3 rounded-lg hover:from-green-700 hover:to-green-600 transition-all shadow"
                      >
                        <FaDownload className="mr-2" />
                        Download Prescription
                      </button>
                      
                      <button
                        className="flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-3 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow"
                        onClick={() => handleToggleForm(index)}
                      >
                        {openFormIndex === index ? 'Close Medicine Form' : 'Update Medicines'}
                      </button>
                    </div>
                    
                    {/* Medicine form when open */}
                    {openFormIndex === index && (
                      <div className="mt-6 space-y-6">
                        <h4 className="font-semibold text-gray-800 mb-3">Update Prescription</h4>
                        
                        {(medicineForms[index] || []).map((entry, fieldIndex) => (
                          <div key={fieldIndex} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 space-y-4">
                            <div className="flex justify-between items-center">
                              <h5 className="font-medium text-purple-600">Medicine #{fieldIndex + 1}</h5>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tablet</label>
                                <select
                                  className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                  value={entry.tablet || ''}
                                  onChange={(e) => handleFormChange(index, fieldIndex, 'tablet', e.target.value)}
                                >
                                  <option value="">Select Tablet</option>
                                  {tabletOptions.map((opt, i) => (
                                    <option key={i} value={opt}>{opt}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">No. of Capsules</label>
                                <input
                                  type="number"
                                  className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                  value={entry.capsuleCount || ''}
                                  onChange={(e) => handleFormChange(index, fieldIndex, 'capsuleCount', e.target.value)}
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Dosage</label>
                              <div className="grid grid-cols-3 gap-2">
                                {['morning', 'afternoon', 'night'].map((time, idx) => (
                                  <div key={idx}>
                                    <div className="text-xs text-gray-500 mb-1 capitalize">{time}</div>
                                    <input
                                      type="number"
                                      className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                      value={(entry.dosage && entry.dosage[time]) || ''}
                                      onChange={(e) => handleFormChange(index, fieldIndex, time, e.target.value)}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tonic</label>
                                <select
                                  className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                  value={entry.tonic || ''}
                                  onChange={(e) => handleFormChange(index, fieldIndex, 'tonic', e.target.value)}
                                >
                                  <option value="">Select Tonic</option>
                                  {tonicOptions.map((opt, i) => (
                                    <option key={i} value={opt}>{opt}</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tonic Amount (ml)</label>
                                <input
                                  type="number"
                                  className="w-full border border-gray-300 px-3 py-2 rounded-md focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                  value={entry.tonicAmount || ''}
                                  onChange={(e) => handleFormChange(index, fieldIndex, 'tonicAmount', e.target.value)}
                                />
                              </div>
                            </div>
                          </div>
                        ))}

                        <div className="flex space-x-4">
                          <button
                            onClick={() => handleAddMedicine(index)}
                            className="flex items-center text-purple-600 border border-purple-300 bg-purple-50 px-4 py-2 rounded hover:bg-purple-100 transition-all"
                          >
                            + Add Medicine
                          </button>

                          <button
                            onClick={() => handleSubmitMedicines(index)}
                            className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-all"
                          >
                            Save Prescription
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mypage;