const express = require("express");
const ClassModel = require("../models/Class");

const router = express.Router();

// Add Class
router.post("/", async (req, res) => {
  try {
    const newClass = await ClassModel.create(req.body);
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const updatedClass = await ClassModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Classes
router.get("/", async (req, res) => {
  try {
    const classes = await ClassModel.find().populate("subjects.teacher");
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;