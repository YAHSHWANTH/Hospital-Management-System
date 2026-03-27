const Appointment = require('../models/Appointment');


// const addAppointment = async (req, res) => {
//   try {
//     console.log("DATA:",req.body);
//     const {
//       patient,
//       phone,
//       doctor,
//       appointmentDate,
//       time,
//       reason = "",  // If reason is optional, set a default value
//       email,
//     } = req.body;

//     // Validate required fields
//     if (!patient || !phone || !doctor || !appointmentDate || !time || !email ) {
//       return res.status(400).json({ message: "Please fill all required fields." });
//     }

//     // Create a new appointment
//     const newAppointment = new Appointment({
//       patient,
//       phone,
//       doctor,
//       appointmentDate,
//       time,
//       reason,
//       email,
    
//     });

//     // Save the new appointment to the database
//     await newAppointment.save();

//     // Respond with success message and created appointment details
//     res.status(201).json({
//       message: "Appointment added successfully",
//       appointment: newAppointment,
//     });

//   } catch (err) {
//     console.error("Error adding appointment:", err.message);
//     res.status(500).json({
//       message: "Server error while adding appointment",
//       error: err.message,  // Optionally add error details for debugging
//     });
//   }
// };


const addAppointment = async (req, res) => {
  try {
    console.log("DATA:", req.body);
    const {
      patient,
      phone,
      doctor,
      appointmentDate,
      time,
      reason = "",
      email,
      medicines = []
    } = req.body;

    if (!patient || !phone || !doctor || !appointmentDate || !time || !email) {
      return res.status(400).json({ message: "Please fill all required fields." });
    }

    const newAppointment = new Appointment({
      patient,
      phone,
      doctor,
      appointmentDate,
      time,
      reason,
      email,
      medicines
    });

    await newAppointment.save();

    res.status(201).json({
      message: "Appointment added successfully",
      appointment: newAppointment,
    });

  } catch (err) {
    console.error("Error adding appointment:", err.message);
    res.status(500).json({
      message: "Server error while adding appointment",
      error: err.message,
    });
  }
};


const updateMedicines = async (req, res) => {
  try {
    const { appointmentId, medicines } = req.body;
    console.log("miedincesssssssssssssssss",medicines)

    if (!appointmentId || !Array.isArray(medicines)) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const updated = await Appointment.findByIdAndUpdate(
      appointmentId,
      { medicines:medicines },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({
      message: "Medicines updated successfully",
      appointment: updated,
    });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};



// @desc    Get all appointments
// @route   GET /appointment/get-appointments
// @access  Public
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ appointmentDate: 1 });
    res.status(200).json(appointments);
  } catch (err) {
    console.error("Error fetching appointments:", err.message);
    res.status(500).json({ message: "Server error while fetching appointments" });
  }
};


const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Appointment.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Appointment not found" });

    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (err) {
    console.error("Error deleting appointment:", err.message);
    res.status(500).json({ message: "Server error while deleting appointment" });
  }
};

module.exports = {
  updateMedicines,
  addAppointment,
  getAppointments,
  deleteAppointment,
};
