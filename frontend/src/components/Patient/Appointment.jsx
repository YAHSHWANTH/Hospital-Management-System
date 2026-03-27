// import { useEffect, useState } from "react";
// import Navbar from "../Shared/Navbar";
// import appoint from "../../assets/appoint.png";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { motion } from "framer-motion";
// import { useInView } from 'react-intersection-observer';

// function Appointment() {
//   const { ref, inView } = useInView({
//     triggerOnce: true,
//     threshold: 0.3,
//   });

//   const initialAppointmentState = {
//     patient: "",
//     phone: "",
//     appointmentDate: "",
//     date: new Date(),
//     time: "",
//     doctor: "",
//     reason: "",
//     email: "",
//     city: "",
//     ampm: "AM",
//   };

//   const [appointment, setAppointment] = useState(initialAppointmentState);
//   const [doctors, setDoctors] = useState([]);

//   useEffect(() => {
//     const fetchDoctors = async () => {
//       const res = await axios.get("https://hmsmern.onrender.com/doctor/get-doctors");
//       setDoctors(res.data);
//     };

//     fetchDoctors();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await axios
//       .post(`http://localhost:4444/appointment/add-appointment`, {
//         patient: appointment.patient,
//         phone: appointment.phone,
//         doctor: appointment.doctor,
//         appointmentDate: appointment.appointmentDate,
//         reason: appointment.reason,
//         email: appointment.email,
//         time: appointment.time,
//         city: appointment.city,
//       })
//       .then(() => {
//         Swal.fire({
//           title: "Success",
//           icon: "success",
//           confirmButtonText: "Ok",
//           text: "Appointment Request Sent Successfully!",
//         });
//         setAppointment(initialAppointmentState); 
//       })
//       .catch(() => {
//         Swal.fire({
//           title: "Error",
//           icon: "error",
//           confirmButtonText: "Ok",
//           text: "Error Sending Appointment Request! Please Try Again!",
//         });
//       });
//   };

//   return (
//     <motion.section className="bg-[#e1fdfefc]">
//       <Navbar />
//       <div className="h-screen f-screen flex justify-center items-center">
//         <div className="h-[80%] w-full mt-[80px] flex justify-center items-center gap-5 rounded-xl">
//           <motion.div
//             ref={ref}
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
//             transition={{ duration: 1.5 }}
//             className="hidden lg:block"
//           >
//             <img src={appoint} className="size-80" alt="nurse" />
//           </motion.div>

//           <motion.div
//             ref={ref}
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
//             transition={{ duration: 1.5 }}
//             className="shadow-xl bg-white shadow-black lg:w-[50%] w-full overflow-auto"
//           >
//             <form className="flex flex-col w-full h-full gap-4 p-5 justify-center lg:ps-14 items-center" onSubmit={handleSubmit}>
//               <p className="text-2xl font-semibold">Book Appointment</p>

//               <div className="w-full flex m-2 justify-center items-center">
//                 <div className="w-full flex flex-col">
//                   Name:
//                   <input
//                     type="text"
//                     value={appointment.patient}
//                     onChange={(e) => setAppointment({ ...appointment, patient: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Name"
//                     required
//                   />
//                 </div>
//                 <div className="w-full flex flex-col">
//                   Phone Number:
//                   <input
//                     type="number"
//                     value={appointment.phone}
//                     onChange={(e) => setAppointment({ ...appointment, phone: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Phone/Mobile"
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="w-full flex m-2 justify-center items-center">
//                 <div className="w-[90%] flex flex-col">
//                   Date Of Appointment:
//                   <input
//                     type="date"
//                     value={appointment.appointmentDate}
//                     onChange={(e) => setAppointment({ ...appointment, appointmentDate: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     required
//                   />
//                 </div>
//                 <div className="w-[90%] flex flex-col">
//                   Time Of Appointment:
//                   <div className="flex gap-2">
//                     <input
//                       type="time"
//                       value={appointment.time.split(" ")[0] || ""}
//                       onChange={(e) =>
//                         setAppointment({ ...appointment, time: `${e.target.value} ${appointment.ampm}` })
//                       }
//                       className="h-10 w-[180px] rounded-md border border-black/30 px-3 py-2"
//                       required
//                     />
//                     <select
//                       value={appointment.ampm}
//                       onChange={(e) => {
//                         const [hourMin] = appointment.time.split(" ");
//                         setAppointment({ ...appointment, time: `${hourMin} ${e.target.value}`, ampm: e.target.value });
//                       }}
//                       className="h-10 w-[100px] rounded-md border border-black/30 px-2 py-2"
//                     >
//                       <option value="AM">AM</option>
//                       <option value="PM">PM</option>
//                     </select>
//                   </div>
//                 </div>
//               </div>

//               <div className="w-full flex m-2 justify-center items-center">
//                 <div className="w-full flex flex-col">
//                   Choose Doctor Name:
//                   <select
//                     value={appointment.doctor}
//                     onChange={(e) => setAppointment({ ...appointment, doctor: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     required
//                   >
//                     <option value="">Choose your Consultant</option>
//                     {doctors.map((doc) => (
//                       <option key={doc._id} value={doc.name}>
//                         {doc.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//                 <div className="w-full flex flex-col">
//                   Enter Reason:
//                   <textarea
//                     value={appointment.reason}
//                     onChange={(e) => setAppointment({ ...appointment, reason: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Reason"
//                     rows={3}
//                     required
//                   ></textarea>
//                 </div>
//               </div>

//               <div className="w-full flex m-2 justify-center items-center">
//                 <div className="w-full flex flex-col">
//                   Email:
//                   <input
//                     type="email"
//                     value={appointment.email}
//                     onChange={(e) => setAppointment({ ...appointment, email: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Enter Email"
//                     required
//                   />
//                 </div>
//                 <div className="w-full flex flex-col">
//                   City:
//                   <input
//                     type="text"
//                     value={appointment.city}
//                     onChange={(e) => setAppointment({ ...appointment, city: e.target.value })}
//                     className="h-10 w-[300px] rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Enter City"
//                     required
//                   />
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 className="inline-flex w-[95%] items-center justify-center lg:me-10 rounded-md bg-black px-3.5 py-2.5 font-semibold leading-7 text-white hover:bg-black/80"
//               >
//                 Submit
//               </button>
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </motion.section>
//   );
// }

// export default Appointment;








// import { useEffect, useState } from "react";
// import Navbar from "../Shared/Navbar";
// import appoint from "../../assets/appoint.png";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { motion } from "framer-motion";
// import { useInView } from "react-intersection-observer";
// import { useSelector } from "react-redux";

// function Appointment() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
//   const currentUser = useSelector((state) => state.user.currentUser);
//   console.log("current User",currentUser)
//   const [loading, setLoading] = useState(false);

//   const initialAppointmentState = {
//     patient: localStorage.getItem("name") || "",
//     phone: currentUser?.phone || "",
//     appointmentDate: "",
//     time: "",
//     doctor: "",
//     reason: "",
//     email: localStorage.getItem("email") || "",
//   };

//   // const [appointment, setAppointment] = useState(initialAppointmentState);
//   // const [doctors, setDoctors] = useState([]);

//   // useEffect(() => {
//   //   const fetchDoctors = async () => {
//   //     const res = await axios.get("https://hmsmern.onrender.com/doctor/get-doctors");
//   //     setDoctors(res.data);
//   //   };

//   //   fetchDoctors();
//   // }, []);



//   // Default random doctor names
// const defaultDoctors = [
//   { name: "Dr. Ananya Sharma", specialization: "Cardiologist" },
//   { name: "Dr. Ramesh Kumar", specialization: "Neurologist" },
//   { name: "Dr. Priya Menon", specialization: "Dermatologist" },
//   { name: "Dr. Akash Mehra", specialization: "Orthopedic" },
//   { name: "Dr. Neha Verma", specialization: "Pediatrician" },
//   { name: "Dr. Rahul Singh", specialization: "Psychiatrist" },
//   { name: "Dr. Sneha Iyer", specialization: "ENT Specialist" },
//   { name: "Dr. Arjun Rao", specialization: "Oncologist" },
//   { name: "Dr. Kavya Nair", specialization: "Gynecologist" },
//   { name: "Dr. Vishal Patel", specialization: "General Physician" }
// ];

// const [appointment, setAppointment] = useState(initialAppointmentState);
// const [doctors, setDoctors] = useState(defaultDoctors);

// useEffect(() => {
//   const fetchDoctors = async () => {
//     try {
//       const res = await axios.get("https://hmsmern.onrender.com/doctor/get-doctors");
//       if (res.data?.length > 0) {
//         setDoctors(res.data);
//       }
//     } catch (error) {
//       console.error("Could not fetch doctors, using default list:", error.message);
//       // Keep default list in case of error
//     }
//   };

//   fetchDoctors();
// }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formData = new FormData();
//       formData.append("patient", localStorage.getItem("name"));
//       formData.append("phone", localStorage.getItem("phone"));
//       formData.append("doctor", appointment.doctor);
//       formData.append("appointmentDate", appointment.appointmentDate);
//       formData.append("reason", appointment.reason);
//       formData.append("email", localStorage.getItem("email"));
//       formData.append("time", `${appointment.time} ${appointment.ampm}`);
      
//       console.log("FormDataaaaaaaaaaa",...formData)
//       await axios.post("http://localhost:4444/appointment/add-appointment", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });
      

//       Swal.fire({
//         title: "Success",
//         icon: "success",
//         confirmButtonText: "Ok",
//         text: "Appointment Request Sent Successfully!",
//       });

//       setAppointment({ ...initialAppointmentState });
//     } catch (error) {
//       Swal.fire({
//         title: "Error",
//         icon: "error",
//         confirmButtonText: "Ok",
//         text: "Error Sending Appointment Request! Please Try Again!",
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setAppointment((prevState) => ({
//       ...prevState,
//       [name]: value,
//     }));
//   };

//   return (
//     <motion.section className="bg-[#e1fdfefc]">
//       <Navbar />
//       <div className="h-screen flex justify-center items-center">
//         <div className="h-[80%] w-full mt-[80px] flex justify-center items-center gap-5 rounded-xl">
//           <motion.div
//             ref={ref}
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
//             transition={{ duration: 1.5 }}
//             className="hidden lg:block"
//           >
//             <img src={appoint} className="size-80" alt="nurse" />
//           </motion.div>

//           <motion.div
//             ref={ref}
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
//             transition={{ duration: 1.5 }}
//             className="shadow-xl bg-white shadow-black lg:w-[50%] w-full overflow-auto"
//           >
//             <form
//               className="flex flex-col w-full h-full gap-4 p-5 justify-center lg:ps-14 items-center"
//               onSubmit={handleSubmit}
//             >
//               <p className="text-2xl font-semibold">Book Appointment</p>

//               <div className="w-full flex flex-wrap gap-4 justify-between">
//                 <div className="flex flex-col w-[300px]">
//                   Name:
//                   <input
//                     type="text"
//                     name="patient"
//                     value={appointment.patient}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
//                   />
//                 </div>

//                 <div className="flex flex-col w-[300px]">
//                   Phone:
//                   <input
//                     type="text"
//                     name="phone"
//                     value={appointment.phone}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
//                   />
//                 </div>

//                 <div className="flex flex-col w-[300px]">
//                   Email:
//                   <input
//                     type="email"
//                     name="email"
//                     value={appointment.email}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
//                   />
//                 </div>

//                 {/* <div className="flex flex-col w-[300px]">
//                   Address:
//                   <input
//                     type="text"
//                     name="city"
//                     value={appointment.city}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
//                   />
//                 </div> */}

//                 <div className="flex flex-col w-[300px]">
//                   Appointment Date:
//                   <input
//                     type="date"
//                     name="appointmentDate"
//                     value={appointment.appointmentDate}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2"
//                     required
//                   />
//                 </div>

//                 <div className="flex flex-col w-[300px]">
//                   Time:
//                   <div className="flex">
//                     <input
//                       type="time"
//                       name="time"
//                       value={appointment.time}
//                       onChange={handleInputChange}
//                       className="h-10 rounded-md border border-black/30 px-3 py-2 w-2/3"
//                       required
//                     />
//                     <select
//                       name="ampm"
//                       value={appointment.ampm}
//                       onChange={handleInputChange}
//                       className="h-10 rounded-md border border-black/30 px-3 py-2 ml-2 w-1/3"
//                     >
//                       <option value="AM">AM</option>
//                       <option value="PM">PM</option>
//                     </select>
//                   </div>
//                 </div>

//                 <div className="flex flex-col w-[300px]">
//                   Reason:
//                   <input
//                     type="text"
//                     name="reason"
//                     value={appointment.reason}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2"
//                     placeholder="Why are you visiting?"
//                     required
//                   />
//                 </div>

//                 {/* <div className="flex flex-col w-[300px]">
//                   Select Doctor:
//                   <select
//                     name="doctor"
//                     value={appointment.doctor}
//                     onChange={handleInputChange}
//                     className="h-10 rounded-md border border-black/30 px-3 py-2"
//                     required
//                   >
//                     <option value="">Select a doctor</option>
//                     {doctors.map((doc) => (
//                       <option key={doc._id} value={doc.name}>
//                         {doc.name}
//                       </option>
//                     ))}
//                   </select>
//                 </div> */}

//                 <div className="flex flex-col w-[300px]">
//   Doctor:
//   <select
//     name="doctor"
//     value={appointment.doctor}
//     onChange={handleInputChange}
//     className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
//     required
//   >
//     <option value="">Select Doctor</option>
//     {doctors.map((doc, index) => (
//       <option key={index} value={doc.name || doc.doctorName}>
//         {doc.name || doc.doctorName} ({doc.specialization || "Specialist"})
//       </option>
//     ))}
//   </select>
// </div>

//               </div>

//               <button
//                 type="submit"
//                 className="bg-blue-500 text-white px-6 py-2 mt-4 rounded-md"
//                 disabled={loading}
//               >
//                 {loading ? (
//                   <span className="flex items-center gap-2">
//                     <svg
//                       className="animate-spin h-5 w-5 text-white"
//                       xmlns="http://www.w3.org/2000/svg"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                     >
//                       <circle
//                         className="opacity-25"
//                         cx="12"
//                         cy="12"
//                         r="10"
//                         stroke="currentColor"
//                         strokeWidth="4"
//                       ></circle>
//                       <path
//                         className="opacity-75"
//                         fill="currentColor"
//                         d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
//                       ></path>
//                     </svg>
//                     Submitting...
//                   </span>
//                 ) : (
//                   "Submit"
//                 )}
//               </button>
//             </form>
//           </motion.div>
//         </div>
//       </div>
//     </motion.section>
//   );
// }

// export default Appointment;





import { useEffect, useState } from "react";
import Navbar from "../Shared/Navbar";
import appoint from "../../assets/appoint.png";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";


function Appointment() {
  const [loading, setLoading] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const initialAppointmentState = {
    patient: localStorage.getItem("name") || "",
    phone: localStorage.getItem("phone") || "",
    email: localStorage.getItem("email") || "",
    doctor: "",
    appointmentDate: "",
    time: "",
    ampm: "AM",
    reason: "",
  };

  // Default random doctor names
  const defaultDoctors = [
    { name: "Dr. Ananya Sharma", specialization: "Cardiologist" },
    { name: "Dr. Ramesh Kumar", specialization: "Neurologist" },
    { name: "Dr. Priya Menon", specialization: "Dermatologist" },
    { name: "Dr. Akash Mehra", specialization: "Orthopedic" },
    { name: "Dr. Neha Verma", specialization: "Pediatrician" },
    { name: "Dr. Rahul Singh", specialization: "Psychiatrist" },
    { name: "Dr. Sneha Iyer", specialization: "ENT Specialist" },
    { name: "Dr. Arjun Rao", specialization: "Oncologist" },
    { name: "Dr. Kavya Nair", specialization: "Gynecologist" },
    { name: "Dr. Vishal Patel", specialization: "General Physician" }
  ];

  const [appointment, setAppointment] = useState(initialAppointmentState);
  const [doctors] = useState(defaultDoctors);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("patient", localStorage.getItem("name"));
      formData.append("phone", localStorage.getItem("phone"));
      formData.append("doctor", appointment.doctor);
      formData.append("appointmentDate", appointment.appointmentDate);
      formData.append("reason", appointment.reason);
      formData.append("email", localStorage.getItem("email"));
      formData.append("time", `${appointment.time} ${appointment.ampm}`);
      
      console.log("FormDataaaaaaaaaaa", ...formData);
      await axios.post("http://localhost:4444/appointment/add-appointment", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      
      Swal.fire({
        title: "Success",
        icon: "success",
        confirmButtonText: "Ok",
        text: "Appointment Request Sent Successfully!",
      });

      setAppointment({ ...initialAppointmentState });
    } catch (error) {
      Swal.fire({
        title: "Error",
        icon: "error",
        confirmButtonText: "Ok",
        text: "Error Sending Appointment Request! Please Try Again!",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointment((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <motion.section className="bg-[#e1fdfefc]">
      <Navbar />
      <div className="h-screen flex justify-center items-center">
        <div className="h-[80%] w-full mt-[80px] flex justify-center items-center gap-5 rounded-xl">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
            transition={{ duration: 1.5 }}
            className="hidden lg:block"
          >
            <img src={appoint} className="size-80" alt="nurse" />
          </motion.div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
            transition={{ duration: 1.5 }}
            className="shadow-xl bg-white shadow-black lg:w-[50%] w-full overflow-auto"
          >
            <form
              className="flex flex-col w-full h-full gap-4 p-5 justify-center lg:ps-14 items-center"
              onSubmit={handleSubmit}
            >
              <p className="text-2xl font-semibold">Book Appointment</p>

              <div className="w-full flex flex-wrap gap-4 justify-between">
                <div className="flex flex-col w-[300px]">
                  Name:
                  <input
                    type="text"
                    name="patient"
                    value={appointment.patient}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
                  />
                </div>

                <div className="flex flex-col w-[300px]">
                  Phone:
                  <input
                    type="text"
                    name="phone"
                    value={appointment.phone}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
                  />
                </div>

                <div className="flex flex-col w-[300px]">
                  Email:
                  <input
                    type="email"
                    name="email"
                    value={appointment.email}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
                  />
                </div>

                <div className="flex flex-col w-[300px]">
                  Appointment Date:
                  <input
                    type="date"
                    name="appointmentDate"
                    value={appointment.appointmentDate}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2"
                    required
                  />
                </div>

                <div className="flex flex-col w-[300px]">
                  Time:
                  <div className="flex">
                    <input
                      type="time"
                      name="time"
                      value={appointment.time}
                      onChange={handleInputChange}
                      className="h-10 rounded-md border border-black/30 px-3 py-2 w-2/3"
                      required
                    />
                    <select
                      name="ampm"
                      value={appointment.ampm}
                      onChange={handleInputChange}
                      className="h-10 rounded-md border border-black/30 px-3 py-2 ml-2 w-1/3"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col w-[300px]">
                  Reason:
                  <input
                    type="text"
                    name="reason"
                    value={appointment.reason}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2"
                    placeholder="Why are you visiting?"
                    required
                  />
                </div>

                <div className="flex flex-col w-[300px]">
                  Doctor:
                  <select
                    name="doctor"
                    value={appointment.doctor}
                    onChange={handleInputChange}
                    className="h-10 rounded-md border border-black/30 px-3 py-2 bg-gray-100"
                    required
                  >
                    <option value="">Select Doctor</option>
                    {doctors.map((doc, index) => (
                      <option key={index} value={doc.name}>
                        {doc.name} ({doc.specialization})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 mt-4 rounded-md"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      ></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  "Submit"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default Appointment;