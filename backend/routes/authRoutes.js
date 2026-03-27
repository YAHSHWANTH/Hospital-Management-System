const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();

// Signup route
router.post("/signup", registerUser);

// Signin route
router.post("/signin", loginUser);

module.exports = router;
