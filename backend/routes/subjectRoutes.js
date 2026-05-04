const express = require("express");
const Subject = require("../models/Subject");

const router = express.Router();

// Add Subject
router.post("/", async (req, res) => {
  try {
    const subject = await Subject.create(req.body);
    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Subjects
router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.find().populate("teacher");
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;