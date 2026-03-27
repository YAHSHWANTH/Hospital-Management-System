// import { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import { motion } from "framer-motion";
// import { useInView } from 'react-intersection-observer';
// import { Link } from 'react-router-dom';

// function SignIn() {
//     const [data, setData] = useState({
//         email: "",
//         password: ""
//     });

//     const navigate = useNavigate();
//     const { ref, inView } = useInView({
//         triggerOnce: true,
//         threshold: 0.3,
//     });

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post("http://localhost:4444/auth/signin", data);
//             console.log("Response:", res.data);
    
//             if (res.data.message === "Login successful") {
//                 Swal.fire({
//                     title: "Success!",
//                     text: "You have logged in successfully!",
//                     icon: "success",
//                     timer: 2000,
//                     showConfirmButton: false
//                 });
    
//                 // Store the token before navigating
//                 localStorage.setItem("token", res.data.token);
    
//                 // Navigate after a slight delay
//                 setTimeout(() => {
//                     navigate("/");
//                 }, 2000);
//             }
//         } catch (err) {
//             console.error("Error:", err.response?.data || err);
//             Swal.fire({
//                 title: "Error",
//                 icon: "error",
//                 text: "Invalid Credentials! Please Try Again!",
//                 confirmButtonText: "Ok",
//             });
//         }
//     };
    
    
    
    
//     return (
//         <motion.section className='bg-[#def3fb]'>
//             <motion.div
//                 ref={ref}
//                 initial={{ opacity: 0, x: -50 }}
//                 animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
//                 transition={{ duration: 1.5 }}
//                 whileInView={{ opacity: 1 }}
//                 className="flex items-center justify-center px-8 py-24">
//                 <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md bg-white shadow-xl shadow-black p-5 rounded-lg mt-6">
//                     <h2 className="text-center text-2xl font-bold leading-tight text-black">
//                         Sign in to your account
//                     </h2>
//                     <p className="mt-2 text-center text-base text-gray-600">
//                         Don't have an account?{' '}
//                         <Link
//                             to="/sign-up"
//                             title=""
//                             className="font-medium text-black transition-all duration-200 hover:underline"
//                         >
//                             Sign Up
//                         </Link>
//                     </p>
//                     <form className="mt-8">
//                         <div className="space-y-5">
//                             <div>
//                                 <label htmlFor="email" className="text-base font-medium text-gray-900">
//                                     Email address
//                                 </label>
//                                 <div className="mt-2">
//                                     <input
//                                         className="flex h-10 w-full rounded-md border border-black bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
//                                         type="email"
//                                         placeholder="Email"
//                                         id="email"
//                                         onChange={(e) => setData({ ...data, email: e.target.value })}
//                                         value={data.email}
//                                     />
//                                 </div>
//                             </div>
//                             <div>
//                                 <div className="flex items-center justify-between">
//                                     <label htmlFor="password" className="text-base font-medium text-gray-900">
//                                         Password
//                                     </label>
//                                 </div>
//                                 <div className="mt-2">
//                                     <input
//                                         className="flex h-10 w-full rounded-md border border-black bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
//                                         type="password"
//                                         placeholder="Password"
//                                         id="password"
//                                         onChange={(e) => setData({ ...data, password: e.target.value })}
//                                         value={data.password}
//                                     />
//                                 </div>
//                             </div>
//                         </div>
//                     </form>
//                     <div className="mt-3 space-y-3">
//                         <button
//                             onClick={handleSubmit}
//                             type="button"
//                             className="relative inline-flex w-full items-center justify-center rounded-md border border-gray-400 bg-black px-3.5 py-2.5 font-semibold text-white transition-all duration-200 hover:bg-slate-900"
//                         >
//                             Sign in
//                         </button>
//                     </div>
//                 </div>
//             </motion.div>
//         </motion.section>
//     );
// }

// export default SignIn;









import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/userSlice"; // Import Redux action

function SignIn() {
    const [data, setData] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.3,
    });

    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevents page refresh
      
        try {
            const response = await axios.post("http://localhost:4444/auth/signin", {
                email: data.email,  
                password: data.password
            });

            console.log("Login Success:", response.data);
                if(response.data.user)
                {
                    if(response.data.user.name)
                    {
                        localStorage.setItem("name",response.data.user.name);
                    }
                    if(response.data.user.email)
                    {
                        localStorage.setItem("email",response.data.user.email);
                    }
                    if(response.data.user.phone)
                    {
                        localStorage.setItem("phone",response.data.user.phone)
                    }
                }
            // Dispatch login success action to Redux
            dispatch(loginSuccess(response.data));

            // Show success message using Swal
            Swal.fire({
                icon: "success",
                title: "Login Successful",
                text: "Welcome back!",
                timer: 2000,
                showConfirmButton: false,
            });

            // Navigate to home page
            navigate("/");
        } catch (error) {
            console.error("Error Response:", error);
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text: error.response?.data?.message || "Something went wrong!",
            });
        }
    };

    return (
        <motion.section className="bg-[#def3fb]">
            <motion.div
                ref={ref}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
                transition={{ duration: 1.5 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center justify-center px-8 py-24"
            >
                <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md bg-white shadow-xl shadow-black p-5 rounded-lg mt-6">
                    <h2 className="text-center text-2xl font-bold leading-tight text-black">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-base text-gray-600">
                        Dont have an account?{" "}
                        <Link
                            to="/sign-up"
                            className="font-medium text-black transition-all duration-200 hover:underline"
                        >
                            Sign Up
                        </Link>
                    </p>
                    <form className="mt-8" onSubmit={handleSubmit}>
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="email" className="text-base font-medium text-gray-900">
                                    Email address
                                </label>
                                <div className="mt-2">
                                    <input
                                        className="flex h-10 w-full rounded-md border border-black bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                                        type="email"
                                        placeholder="Email"
                                        id="email"
                                        onChange={(e) => setData({ ...data, email: e.target.value })}
                                        value={data.email}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center justify-between">
                                    <label htmlFor="password" className="text-base font-medium text-gray-900">
                                        Password
                                    </label>
                                </div>
                                <div className="mt-2">
                                    <input
                                        className="flex h-10 w-full rounded-md border border-black bg-transparent px-3 py-2 text-sm placeholder:text-black focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                                        type="password"
                                        placeholder="Password"
                                        id="password"
                                        onChange={(e) => setData({ ...data, password: e.target.value })}
                                        value={data.password}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="mt-3 space-y-3">
                            <button
                                type="submit"
                                className="relative inline-flex w-full items-center justify-center rounded-md border border-gray-400 bg-black px-3.5 py-2.5 font-semibold text-white transition-all duration-200 hover:bg-slate-900"
                            >
                                Sign in
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </motion.section>
    );
}

export default SignIn;
