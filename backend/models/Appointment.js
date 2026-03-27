// const mongoose = require('mongoose');

// const appointmentSchema = new mongoose.Schema({
//   patient: { type: String, required: true },
//   phone: { type: String, required: true },
//   doctor: { type: String, required: true },
//   appointmentDate: { type: String, required: true },
//   time: { type: String, required: true },
//   reason: { type: String },
//   email: { type: String, required: true },
  
// }, { timestamps: true });

// module.exports = mongoose.model("Appointment", appointmentSchema);


// const mongoose = require('mongoose');

// const appointmentSchema = new mongoose.Schema({
//   patient: { type: String, required: true },
//   phone: { type: String, required: true },
//   doctor: { type: String, required: true },
//   appointmentDate: { type: String, required: true },
//   time: { type: String, required: true },
//   reason: { type: String },
//   email: { type: String, required: true },
  
// }, { timestamps: true });

// module.exports = mongoose.model("Appointment", appointmentSchema);


const mongoose = require('mongoose');

// const medicineSchema = new mongoose.Schema({
//   tablet: { type: String, required: true },
//   type: { type: String, enum: ['tablet', 'tonic'], required: true },
//   quantity: { type: Number, required: true }, // Capsules for tablets or ml for tonics
//   morning: { type: Number, default: 0 },
//   afternoon: { type: Number, default: 0 },
//   night: { type: Number, default: 0 }
// }, { _id: false });
const medicineSchema = new mongoose.Schema({
  tablet: { type: String, required: true }, // Name of the tablet
  capsuleCount: { type: Number, required: true }, // Quantity of capsules (as a number)
  dosage: {
    morning: { type: Number, required: true },
    afternoon: { type: Number, required: true },
    night: { type: Number, required: true }
  },
  tonic: { type: String, required: true }, // Name of the tonic
  tonicAmount: { type: Number, required: true } // Amount of tonic (in milliliters, for example)
}, { _id: false });


const appointmentSchema = new mongoose.Schema({
  patient: { type: String, required: true },
  phone: { type: String, required: true },
  doctor: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  time: { type: String, required: true },
  reason: { type: String },
  email: { type: String, required: true },
  medicines: [medicineSchema]  // New field for medicine details
}, { timestamps: true });

module.exports = mongoose.model("Appointment", appointmentSchema);