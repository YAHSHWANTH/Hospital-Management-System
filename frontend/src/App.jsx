import "./App.css";
import HomePage from "./page/HomePage";

import Appointment from "./components/Patient/Appointment";
import ContactUs from "./components/Patient/ContactUs";
import AboutUs from "./components/Patient/AboutUs";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import AdminPage from "./admin/Adminpage.jsx";
import SignInPage from "./page/SignInPage.jsx";
import SignUpPage from "./page/SignUpPage.jsx";
import UserDetail from "./components/Shared/UserDetail.jsx";
import DoctorPage from "./components/DoctorPage.jsx";
import Services from "./components/Services.jsx";
import Mypage from "./components/Mypage.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/Admin" element={<AdminPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/user-detail" element={<UserDetail />} />
        <Route path="/doctorpage" element={<DoctorPage />} />
        <Route path="/Mypage" element={<Mypage />} />

        <Route path="/services" element={<Services />} />






        {/* Private Routes */}
      </Routes>
    </Router>
  );
}

export default App;
