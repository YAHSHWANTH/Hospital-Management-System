// import { useState, useEffect } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import DoctorForm from "./DoctorForm";
// import NurseForm from "./NurseForm";
// import ReceptionistForm from "./ReceptionistForm";
// import PatientForm from "./PatientForm";

// const AdminPage = () => {
//   const [counts, setCounts] = useState({
//     doctors: 0,
//     nurses: 0,
//     receptionists: 0,
//     patients: 0,
//   });

//   const [selectedRole, setSelectedRole] = useState(null);
//   const [deleteInput, setDeleteInput] = useState("");

//   useEffect(() => {
//     fetchCounts();
//   }, []);

//   const fetchCounts = async () => {
//     try {
//       const response = await axios.get("http://localhost:4444/api/userCounts");
//       setCounts(response.data);
//     } catch (error) {
//       console.error("Error fetching counts:", error);
//     }
//   };

//   const handleAdd = (role) => {
//     setSelectedRole(role);
//   };

//   const RemoveDoctor = async () => {
//     if (!deleteInput) {
//       alert("Please enter a name or email to remove.");
//       return;
//     }
//     try {
//       const response = await axios.delete("http://localhost:4444/api/doctors/remove", {
//         data: { email: deleteInput },
//         headers: { "Content-Type": "application/json" },
//       });
//       alert(response.data.message);
//       setDeleteInput("");
//       fetchCounts();
//     } catch (error) {
//       console.error("Error removing user:", error);
//     }
//   };

//   return (
//     <motion.section className="bg-[#e1fdfefc] h-screen w-screen flex items-center justify-center">
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.5 }}
//         className="flex flex-col md:flex-row items-center justify-between w-[90%] max-w-7xl bg-[#CCD5AE] shadow-xl p-6 rounded-lg"
//       >
//         {/* Left Side - Add & Remove Inputs */}
//         <div className="w-full md:w-1/2 flex flex-col gap-4 justify-center items-center">
//           {["Doctor", "Nurse", "Receptionist", "Patient"].map((role) => (
//             <div key={role} className="w-full flex justify-between gap-4">
//               <button
//                 onClick={() => handleAdd(role)}
//                 className="w-1/2 px-4 py-2 rounded-md font-semibold bg-gray-200 hover:bg-gray-300"
//               >
//                 Add {role}
//               </button>
//             </div>
//           ))}
//           {/* Input Field for Removing */}
//           <div className="w-full flex flex-col items-center gap-2 mt-4">
//             <input
//               type="text"
//               value={deleteInput}
//               onChange={(e) => setDeleteInput(e.target.value)}
//               placeholder="Enter name or email to remove"
//               className="w-full px-4 py-2 border rounded-md"
//             />
//             <button
//               onClick={RemoveDoctor}
//               className="w-full px-4 py-2 rounded-md font-semibold bg-red-500 text-white hover:bg-red-600"
//             >
//               Remove User
//             </button>
//           </div>
//         </div>

//         {/* Right Side - User Counts */}
//         <div className="w-full md:w-1/2 flex flex-col items-center bg-white p-6 shadow-lg rounded-lg">
//           <h2 className="text-2xl font-bold mb-4">User Counts</h2>
//           <p className="text-lg">👨‍⚕️ Doctors: {counts.doctors}</p>
//           <p className="text-lg">👩‍⚕️ Nurses: {counts.nurses}</p>
//           <p className="text-lg">🛎️ Receptionists: {counts.receptionists}</p>
//           <p className="text-lg">🧑‍🦱 Patients: {counts.patients}</p>
//         </div>
//       </motion.div>

//       {/* Role-based Form Modal */}
//       {selectedRole && (
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
//         >
//           <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-sm relative">
//             <h2 className="text-center text-2xl font-bold">{`Add ${selectedRole}`}</h2>
//             <button
//               onClick={() => setSelectedRole(null)}
//               className="absolute top-3 right-3 text-red-500 text-lg font-bold"
//             >
//               ✖
//             </button>

//             {/* Render Form Based on Role */}
//             {selectedRole === "Doctor" && (
//               <DoctorForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
//             )}
//             {selectedRole === "Nurse" && (
//               <NurseForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
//             )}
//             {selectedRole === "Receptionist" && (
//               <ReceptionistForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
//             )}
//             {selectedRole === "Patient" && (
//               <PatientForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
//             )}
//           </div>
//         </motion.div>
//       )}
//     </motion.section>
//   );
// };

// export default AdminPage;







// import { useState, useEffect } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import DoctorForm from "./DoctorForm";
// import NurseForm from "./NurseForm";
// import ReceptionistForm from "./ReceptionistForm";
// import PatientForm from "./PatientForm";

// const AdminPage = () => {
//   const [counts, setCounts] = useState({
//     doctors: 0,
//     nurses: 0,
//     receptionists: 0,
//     patients: 0,
//   });
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [deleteInputs, setDeleteInputs] = useState({
//     Doctor: "",
//     Nurse: "",
//     Receptionist: "",
//     Patient: "",
//   });

//   useEffect(() => {
//     fetchCounts();
//   }, []);

//   const fetchCounts = async () => {
//     try {
//       const response = await axios.get("http://localhost:4444/api/userCounts");
//       setCounts(response.data);
//     } catch (error) {
//       console.error("Error fetching counts:", error);
//     }
//   };

//   const handleRemove = async (role) => {
//     if (!deleteInputs[role]) {
//       alert(`Please enter a name or email to remove a ${role}`);
//       return;
//     }
//     try {
//       const endpoint = `http://localhost:4444/api/${role.toLowerCase()}s/remove`;
//       const response = await axios.delete(endpoint, {
//         data: { name: deleteInputs[role], email: deleteInputs[role] },
//         headers: { "Content-Type": "application/json" },
//       });
//       alert(response.data.message);
//       setDeleteInputs((prev) => ({ ...prev, [role]: "" }));
//       fetchCounts();
//     } catch (error) {
//       console.error(`Error removing ${role}:`, error);
//       alert(error.response?.data?.message || `Failed to remove ${role}.`);
//     }
//   };

//   return (
//     <motion.section className="bg-[#e1fdfefc] min-h-screen w-full flex justify-center items-center p-6">
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.5 }}
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-7xl"
//       >
   
//         {["Doctor", "Nurse", "Receptionist", "Patient"].map((role) => (
//           <div key={role} className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
//             <h2 className="text-xl font-bold mb-2">{role}s</h2>
//             <p className="text-lg mb-4">Count: {counts[role.toLowerCase() + "s"]}</p>
//             <button
//               onClick={() => setSelectedRole(role)}
//               className="w-[150px] px-4 py-2 mb-4 rounded-md font-semibold bg-green-500 text-white hover:bg-green-600"
//             >
//               Add {role}
//             </button>
//             <input
//               type="text"
//               value={deleteInputs[role]}
//               onChange={(e) => setDeleteInputs((prev) => ({ ...prev, [role]: e.target.value }))}
//               placeholder={`Enter name or email to remove ${role}`}
//               className="w-full px-4 py-2 border rounded-md mb-2"
//             />
//             <button
//               onClick={() => handleRemove(role)}
//               className="w-[150px] px-4 py-2 rounded-md font-semibold bg-red-500 text-white hover:bg-red-600"
//             >
//               Remove {role}
//             </button>
//           </div>
//         ))}
//       </motion.div>

//       {selectedRole && (
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
//         >
//           <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-sm relative">
//             <h2 className="text-center text-2xl font-bold">Add {selectedRole}</h2>
//             <button
//               onClick={() => setSelectedRole(null)}
//               className="absolute top-3 right-3 text-red-500 text-lg font-bold"
//             >
//               ✖
//             </button>
//             {selectedRole === "Doctor" && <DoctorForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Nurse" && <NurseForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Receptionist" && <ReceptionistForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Patient" && <PatientForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//           </div>
//         </motion.div>
//       )}
//     </motion.section>
//   );
// };

// export default AdminPage;



// import { useState, useEffect } from "react";
// import axios from "axios";
// import { motion } from "framer-motion";
// import DoctorForm from "./DoctorForm";
// import NurseForm from "./NurseForm";
// import ReceptionistForm from "./ReceptionistForm";
// import PatientForm from "./PatientForm";

// const AdminPage = () => {
//   const [counts, setCounts] = useState({
//     doctors: 0,
//     nurses: 0,
//     receptionists: 0,
//     patients: 0,
//   });
//   const [selectedRole, setSelectedRole] = useState(null);
//   const [deleteInputs, setDeleteInputs] = useState({
//     Doctor: "",
//     Nurse: "",
//     Receptionist: "",
//     Patient: "",
//   });

//   useEffect(() => {
//     fetchCounts();
//   }, []);

//   const fetchCounts = async () => {
//     try {
//       const response = await axios.get("http://localhost:4444/api/userCounts");
//       setCounts(response.data);
//     } catch (error) {
//       console.error("Error fetching counts:", error);
//     }
//   };

//   const handleRemove = async (role) => {
//     if (!deleteInputs[role]) {
//       alert(`Please enter a name or email to remove a ${role}`);
//       return;
//     }
//     try {
//       const endpoint = `http://localhost:4444/api/${role.toLowerCase()}s/remove`;
//       const response = await axios.delete(endpoint, {
//         data: { name: deleteInputs[role], email: deleteInputs[role] },
//         headers: { "Content-Type": "application/json" },
//       });
//       alert(response.data.message);
//       setDeleteInputs((prev) => ({ ...prev, [role]: "" }));
//       fetchCounts();
//     } catch (error) {
//       console.error(`Error removing ${role}:`, error);
//       alert(error.response?.data?.message || `Failed to remove ${role}.`);
//     }
//   };

//   return (
//     <motion.section className="bg-[#e1fdfefc] min-h-screen w-full flex justify-center items-center p-6">
//       {/* Navbar */}
//       <nav className="w-full bg-blue-600 p-4 text-white">
//         <div className="flex justify-between items-center">
//           <button
//             onClick={() => window.history.back()}
//             className="px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-800"
//           >
//             &lt; Back to Dashboard
//           </button>
//           <h1 className="text-2xl font-bold">Admin Dashboard</h1>
//         </div>
//       </nav>

//       {/* Admin Capabilities Description */}
//       <div className="w-full max-w-7xl text-center my-8">
//         <h2 className="text-3xl font-bold text-blue-700 mb-4">Admin Capabilities</h2>
//         <p className="text-lg text-gray-700">
//           As an admin, you have full control over managing the hospital staff and patient records. You can:
//           <ul className="list-disc text-left mx-auto max-w-md mt-4">
//             <li>Add new doctors, nurses, receptionists, and patients to the system.</li>
//             <li>Remove existing staff members or patients by entering their name or email.</li>
//             <li>View the total number of doctors, nurses, receptionists, and patients in the system.</li>
//           </ul>
//         </p>
//       </div>

//       {/* Admin Management Cards */}
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.5 }}
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-7xl"
//       >
//         {["Doctor", "Nurse", "Receptionist", "Patient"].map((role) => (
//           <div key={role} className="bg-white p-6 rounded-lg shadow-lg flex flex-col items-center">
//             <h2 className="text-xl font-bold mb-2">{role}s</h2>
//             <p className="text-lg mb-4">Count: {counts[role.toLowerCase() + "s"]}</p>
//             <button
//               onClick={() => setSelectedRole(role)}
//               className="w-[150px] px-4 py-2 mb-4 rounded-md font-semibold bg-green-500 text-white hover:bg-green-600"
//             >
//               Add {role}
//             </button>
//             <input
//               type="text"
//               value={deleteInputs[role]}
//               onChange={(e) => setDeleteInputs((prev) => ({ ...prev, [role]: e.target.value }))}
//               placeholder={`Enter name or email to remove ${role}`}
//               className="w-full px-4 py-2 border rounded-md mb-2"
//             />
//             <button
//               onClick={() => handleRemove(role)}
//               className="w-[150px] px-4 py-2 rounded-md font-semibold bg-red-500 text-white hover:bg-red-600"
//             >
//               Remove {role}
//             </button>
//           </div>
//         ))}
//       </motion.div>

//       {/* Modal for adding staff */}
//       {selectedRole && (
//         <motion.div
//           initial={{ opacity: 0, y: -30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
//         >
//           <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-sm relative">
//             <h2 className="text-center text-2xl font-bold">Add {selectedRole}</h2>
//             <button
//               onClick={() => setSelectedRole(null)}
//               className="absolute top-3 right-3 text-red-500 text-lg font-bold"
//             >
//               ✖
//             </button>
//             {selectedRole === "Doctor" && <DoctorForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Nurse" && <NurseForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Receptionist" && <ReceptionistForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//             {selectedRole === "Patient" && <PatientForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />}
//           </div>
//         </motion.div>
//       )}

//       {/* Footer */}
//       <footer className="w-full bg-blue-600 p-4 text-white text-center mt-12">
//         <p>&copy; 2025 Hospital Management System. All Rights Reserved.</p>
//       </footer>
//     </motion.section>
//   );
// };

// export default AdminPage;






import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import DoctorForm from "./DoctorForm";
import NurseForm from "./NurseForm";
import ReceptionistForm from "./ReceptionistForm";
import PatientForm from "./PatientForm";

const AdminPage = () => {
  const [counts, setCounts] = useState({
    doctors: 0,
    nurses: 0,
    receptionists: 0,
    patients: 0,
  });

  const [selectedRole, setSelectedRole] = useState(null);
  const [deleteInputs, setDeleteInputs] = useState({
    Doctor: "",
    Nurse: "",
    Receptionist: "",
    Patient: "",
  });

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const response = await axios.get("http://localhost:4444/api/userCounts");
      setCounts(response.data);
    } catch (error) {
      console.error("Error fetching counts:", error);
    }
  };

  const handleRemove = async (role) => {
    if (!deleteInputs[role]) {
      alert(`Please enter a name or email to remove a ${role}`);
      return;
    }
    try {
      const endpoint = `http://localhost:4444/api/${role.toLowerCase()}s/remove`;
      const response = await axios.delete(endpoint, {
        data: { name: deleteInputs[role], email: deleteInputs[role] },
        headers: { "Content-Type": "application/json" },
      });
      alert(response.data.message);
      setDeleteInputs((prev) => ({ ...prev, [role]: "" }));
      fetchCounts();
    } catch (error) {
      console.error(`Error removing ${role}:`, error);
      alert(error.response?.data?.message || `Failed to remove ${role}.`);
    }
  };

  const roleCards = ["Doctor", "Nurse", "Receptionist", "Patient"];

  return (
    <motion.section className="bg-[#e1fdfefc] h-auto w-full flex flex-col items-center p-6 space-y-8">
      {/* Navbar */}
      <nav className="w-full bg-blue-600 p-4 text-white">
        <div className="flex  items-center">
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-800"
          >
            &lt; Back to Dashboard
          </button>
          <h1 className="text-2xl pl-[120px] font-bold">Admin Dashboard</h1>
        </div>
      </nav>

      {/* Admin Description */}
      <div className="w-full max-w-4xl text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">Admin Capabilities</h2>
        <p className="text-lg text-gray-700 mb-4">
          As an admin, you have full control over managing hospital staff and patient records. You can:
        </p>
        <ul className="list-disc text-left text-gray-700 mx-auto max-w-md space-y-2">
          <li>Add new doctors, nurses, receptionists, and patients.</li>
          <li>Remove staff or patients by name or email.</li>
          <li>View total count of each user category in the system.</li>
        </ul>
      </div>

      {/* Role Cards One Below Another */}
      <div className="w-full max-w-3xl flex flex-col gap-8">
        {roleCards.map((role) => (
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-6 rounded-lg shadow-lg"
          >
            <h2 className="text-xl font-bold mb-2 text-center">{role}s</h2>
            <p className="text-lg mb-4 text-center">Count: {counts[role.toLowerCase() + "s"]}</p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={() => setSelectedRole(role)}
                className="w-[150px] px-4 py-2 rounded-md font-semibold bg-green-500 text-white hover:bg-green-600"
              >
                Add {role}
              </button>

              <input
                type="text"
                value={deleteInputs[role]}
                onChange={(e) =>
                  setDeleteInputs((prev) => ({ ...prev, [role]: e.target.value }))
                }
                placeholder={`Enter name/email to remove ${role}`}
                className="w-full sm:w-[250px] px-4 py-2 border rounded-md"
              />

              <button
                onClick={() => handleRemove(role)}
                className="w-[150px] px-4 py-2 rounded-md font-semibold bg-red-500 text-white hover:bg-red-600"
              >
                Remove {role}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal for adding roles */}
      {selectedRole && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
        >
          <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-sm relative">
            <h2 className="text-center text-2xl font-bold mb-4">Add {selectedRole}</h2>
            <button
              onClick={() => setSelectedRole(null)}
              className="absolute top-3 right-3 text-red-500 text-lg font-bold"
            >
              ✖
            </button>
            {selectedRole === "Doctor" && (
              <DoctorForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
            )}
            {selectedRole === "Nurse" && (
              <NurseForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
            )}
            {selectedRole === "Receptionist" && (
              <ReceptionistForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
            )}
            {selectedRole === "Patient" && (
              <PatientForm onClose={() => setSelectedRole(null)} onSuccess={fetchCounts} />
            )}
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <footer className="w-full bg-blue-600 p-4 text-white text-center">
        <p>&copy; 2025 Hospital Management System. All Rights Reserved.</p>
      </footer>
    </motion.section>
  );
};

export default AdminPage;
