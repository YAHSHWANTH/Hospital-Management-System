import React from "react";
import Navbar from "../components/Shared/Navbar";
import Footer from "../components/Shared/Footer";

const Services = () => {
  return (
    <div >
      <Navbar />

      <section className="bg-[#f5faff] min-h-screen overflow-y-auto py-[90px] px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl font-bold text-center mb-10 text-blue-700">
            Emergency Services
          </h1>

          {/* Ambulance Service Section */}
          <div className="flex flex-col lg:flex-row items-center gap-8 mb-14">
            <img
              src="https://etimg.etb2bimg.com/photo/102883870.cms"
              alt="Ambulance Service"
              className="w-full lg:w-[45%] rounded-xl shadow-lg"
            />
            <div className="lg:w-[55%]">
              <h2 className="text-2xl font-semibold text-blue-600 mb-3">
                24/7 Emergency Ambulance Services
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our hospital provides 24/7 emergency ambulance support to
                transport patients quickly and safely. Each vehicle is equipped
                with modern life-saving equipment and staffed by trained
                professionals ready to respond in any critical situation.
                <br />
                <br />
                No matter where you are, our ambulance team ensures you reach our
                medical facility with the care and urgency required during
                emergencies.
              </p>
            </div>
          </div>

          {/* Emergency Call Service Section */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 mb-14">
            <img
              src="https://c8.alamy.com/comp/2BNRJBM/ambulance-service-urgent-911-hospital-emergency-call-vector-concept-2BNRJBM.jpg"
              alt="Emergency Call Service"
              className="w-full lg:w-[35%] h-[35%] rounded-xl shadow-lg"
            />
            <div className="lg:w-[55%]">
              <h2 className="text-2xl font-semibold text-blue-600 mb-3">
                24/7 Emergency Call Availability
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our emergency call service is available 24/7 to support you during
                any urgent medical need. With experienced call handlers and a
                fast-response system, we ensure you get the help you need,
                whenever you need it.
                <br />
                <br />
                📞 Call us now:{" "}
                <a
                  href="tel:+18001234567"
                  className="text-blue-500 font-medium hover:underline"
                >
                  +1 800 123 4567
                </a>{" "}
                or{" "}
                <a
                  href="tel:+18007654321"
                  className="text-blue-500 font-medium hover:underline"
                >
                  +1 800 765 4321
                </a>
              </p>
            </div>
          </div>

          {/* Additional Hospital Services Section */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
              Additional Hospital Services
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">ICU & Critical Care</h3>
                <p className="text-gray-700 text-sm">
                  Fully-equipped ICU with expert staff for intensive care support.
                </p>
              </div>
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">24/7 Pharmacy</h3>
                <p className="text-gray-700 text-sm">
                  On-site pharmacy providing essential medicines round-the-clock.
                </p>
              </div>
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">Diagnostics</h3>
                <p className="text-gray-700 text-sm">
                  Modern labs with advanced diagnostic and radiology facilities.
                </p>
              </div>
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">Maternity Ward</h3>
                <p className="text-gray-700 text-sm">
                  Compassionate maternity and neonatal care with experienced OB-GYNs.
                </p>
              </div>
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">Outpatient Clinics</h3>
                <p className="text-gray-700 text-sm">
                  Multiple specialties for daily outpatient consultations.
                </p>
              </div>
              <div className="bg-blue-50 p-5 rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">Operation Theaters</h3>
                <p className="text-gray-700 text-sm">
                  Equipped for general and advanced surgeries with expert teams.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
