const Patient = require("../models/Patient");

// Add patient
exports.addPatient = async (req, res) => {
  try {
    const { name, age, gender, disease, email } = req.body;

    // Validate email
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Ensure the email is unique
    const existingPatient = await Patient.findOne({ email });
    if (existingPatient) {
      return res.status(400).json({ message: "A patient with this email already exists" });
    }

    const newPatient = new Patient(req.body);
    await newPatient.save();
    res.status(201).json({ message: "Patient added successfully", patient: newPatient });
  } catch (error) {
    console.error("Error adding patient:", error); // 🔍 See full error in terminal
    res.status(500).json({ message: "Error adding patient", error: error.message });
  }
};




// Remove patient by ID
exports.removePatient = async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Patient removed successfully" });
  } catch (error) {
    console.error("Error removing patient:", error);
    res.status(500).json({ message: "Error removing patient", error });
  }
};
