const express = require('express');
const router = express.Router(); // ✅ This line must be present
const multer = require("multer");
const upload = multer();

const {
  addAppointment,
  getAppointments,
  deleteAppointment,
  updateMedicines, // Make sure this exists in the controller
} = require('../controllers/appointmentController');

// Routes
router.post('/add-appointment', upload.none(), addAppointment);
router.get('/get-appointments', getAppointments);
router.delete('/delete/:id', deleteAppointment);
router.put('/update-medicines', updateMedicines); // Optional if you added this route

module.exports = router;
