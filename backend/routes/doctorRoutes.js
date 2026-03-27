const express = require("express");
const { addDoctor, removeDoctor,getAllDoctors } = require("../controllers/doctorController");
const router = express.Router();

router.post("/add", addDoctor);
router.delete("/remove", removeDoctor);
router.get("/get-doctors",getAllDoctors)

module.exports = router;