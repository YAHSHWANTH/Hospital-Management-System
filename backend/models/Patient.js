const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  disease: { type: String, required: true },
  email: { type: String }  // Removed the unique constraint
});


module.exports = mongoose.model("Patient", patientSchema);
