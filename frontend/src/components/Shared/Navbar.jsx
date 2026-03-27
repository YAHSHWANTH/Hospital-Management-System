// import { useState } from "react";
// import { useSelector } from "react-redux";
// import { NavLink, useNavigate } from "react-router-dom";
// import { FaUser } from "react-icons/fa";

// function Navbar() {
//     const navigate = useNavigate();
//     const [isMobNav, setIsMobNav] = useState(false);
//     const [showDropdown, setShowDropdown] = useState(false);

//     // Get user data from Redux store
//     const user = useSelector((state) => state.user);

//     const toggleDropdown = () => {
//         setShowDropdown(!showDropdown);
//     };

//     return (
//         <div className="bg-gradient-to-r from-[#def3fb] to-[#E0F7FA] h-[80px] w-full fixed z-20 shadow-md">
//             <div className="flex max-w-7xl items-center justify-between m-auto h-full">
//                 <div className="text-5xl">HMS</div>
//                 <div className="justify-center items-center gap-6 text-xl hidden md:flex">
//                     <NavLink to="/">Home</NavLink>
//                     <NavLink to="/services">Services</NavLink>
//                     <NavLink to="/appointment">Appointment</NavLink>
//                     <NavLink to="/about-us">About Us</NavLink>
//                     <NavLink to="/contact-us">Contact Us</NavLink>
//                     <NavLink to="/mypage">Mypage</NavLink>
//                     <NavLink to="/admin">Admin</NavLink>
//                     <NavLink to="/doctorpage">Doctors</NavLink>


//                     {!user.isLoggedIn ? (
//                         <button
//                             className="bg-red-900 text-white p-1 px-2 rounded-full hover:scale-110 hover:bg-slate-800 duration-300 active:scale-90"
//                             onClick={() => navigate("/sign-in")}
//                         >
//                             Log In
//                         </button>
//                     ) : (
//                         <div className="relative">
//                             <button
//                                 onClick={toggleDropdown}
//                                 className="text-2xl p-2 rounded-full hover:text-blue-500 transition"
//                             >
//                                 <FaUser />
//                             </button>

//                             {/* Dropdown Menu */}
//                             {showDropdown && (
//                                 <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-4 flex flex-col items-center animate-fadeIn border border-gray-300">
//                                     {/* User Image */}
//                                     <img
//                                         src={user.image || "https://via.placeholder.com/50"}
//                                         alt="User"
//                                         className="w-16 h-16 rounded-full mb-3 border-2 border-gray-400"
//                                     />

//                                     {/* User Details */}
//                                     <p className="text-gray-800 font-semibold text-center">{user.name || "Guest"}</p>
//                                     <p className="text-gray-600 text-sm text-center">{user.email || "N/A"}</p>
//                                     <p className="text-gray-600 text-sm text-center">📞 {user.phone || "N/A"}</p>

//                                     <hr className="my-3 w-full" />

//                                     {/* Logout Button */}
//                                     <button
//                                         onClick={() => navigate("/logout")}
//                                         className="text-red-600 hover:bg-red-100 w-full text-center py-2 rounded-lg"
//                                     >
//                                         Logout
//                                     </button>
//                                 </div>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default Navbar;


import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUser, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
    const navigate = useNavigate();
    const [isMobNav, setIsMobNav] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    const user = useSelector((state) => state.user);

    const toggleDropdown = () => {
        setShowDropdown(!showDropdown);
    };

    const navLinks = (
        <>
            <NavLink to="/" className="hover:text-red-500 duration-300">Home</NavLink>
            <NavLink to="/services" className="hover:text-green-500 duration-300">Services</NavLink>
            <NavLink to="/appointment" className="hover:text-blue-500 duration-300">Appointment</NavLink>
            <NavLink to="/about-us" className="hover:text-yellow-500 duration-300">About Us</NavLink>
            <NavLink to="/contact-us" className="hover:text-purple-500 duration-300">Contact Us</NavLink>
            <NavLink to="/mypage" className="hover:text-pink-500 duration-300">Mypage</NavLink>
            <NavLink to="/admin" className="hover:text-orange-500 duration-300">Admin</NavLink>
            <NavLink to="/doctorpage" className="hover:text-indigo-500 duration-300">Doctors</NavLink>
        </>
    );

    return (
        <div className="bg-gradient-to-r from-[#def3fb] to-[#E0F7FA] h-[80px] w-full fixed z-20 shadow-md">
            <div className="flex max-w-7xl items-center justify-between m-auto h-full px-4">
                <div className="text-5xl font-bold">HMS</div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6 text-xl">
                    {navLinks}
                    {!user.isLoggedIn ? (
                        <button
                            className="bg-red-900 text-white p-1 px-2 rounded-full hover:scale-110 hover:bg-slate-800 duration-300 active:scale-90"
                            onClick={() => navigate("/sign-in")}
                        >
                            Log In
                        </button>
                    ) : (
                        <div className="relative">
                            <button
                                onClick={toggleDropdown}
                                className="text-2xl p-2 rounded-full hover:text-blue-500 transition"
                            >
                                <FaUser />
                            </button>

                            {showDropdown && (
                                <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg p-4 flex flex-col items-center animate-fadeIn border border-gray-300 z-30">
                                    <img
                                        src={user.image || "https://via.placeholder.com/50"}
                                        alt="User"
                                        className="w-16 h-16 rounded-full mb-3 border-2 border-gray-400"
                                    />
                                    <p className="text-gray-800 font-semibold text-center">{user.name || "Guest"}</p>
                                    <p className="text-gray-600 text-sm text-center">{user.email || "N/A"}</p>
                                    <p className="text-gray-600 text-sm text-center">📞 {user.phone || "N/A"}</p>
                                    <hr className="my-3 w-full" />
                                    <button
                                        onClick={() => navigate("/logout")}
                                        className="text-red-600 hover:bg-red-100 w-full text-center py-2 rounded-lg"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Hamburger Icon for Mobile */}
                <div className="md:hidden text-3xl" onClick={() => setIsMobNav(true)}>
                    <FaBars />
                </div>
            </div>

            {/* Mobile Nav */}
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 z-40 ${
                    isMobNav ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-3xl font-bold">Menu</h2>
                    <button onClick={() => setIsMobNav(false)} className="text-2xl">
                        <FaTimes />
                    </button>
                </div>
                <div className="flex flex-col text-lg gap-4 p-4">
                    {navLinks}
                    {!user.isLoggedIn ? (
                        <button
                            className="bg-red-900 text-white p-2 rounded-md mt-4 hover:bg-red-800"
                            onClick={() => {
                                navigate("/sign-in");
                                setIsMobNav(false);
                            }}
                        >
                            Log In
                        </button>
                    ) : (
                        <div className="mt-4 text-center">
                            <img
                                src={user.image || "https://via.placeholder.com/50"}
                                alt="User"
                                className="w-16 h-16 rounded-full m-auto border-2 border-gray-400"
                            />
                            <p className="text-gray-800 font-semibold mt-2">{user.name || "Guest"}</p>
                            <p className="text-gray-600 text-sm">{user.email || "N/A"}</p>
                            <p className="text-gray-600 text-sm">📞 {user.phone || "N/A"}</p>
                            <button
                                className="text-red-600 border mt-3 p-2 w-full rounded-lg hover:bg-red-100"
                                onClick={() => {
                                    navigate("/logout");
                                    setIsMobNav(false);
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Navbar;
