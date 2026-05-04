const express = require("express");
const ClassModel = require("../models/Class");

const router = express.Router();

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function pickNextSubject(subjectPool, previousSubjectName) {
  if (subjectPool.length === 0) return null;

  // Try to find a subject different from previous one
  let index = subjectPool.findIndex(
    (subject) => subject.name !== previousSubjectName
  );

  // If all remaining are same, just take first
  if (index === -1) index = 0;

  return subjectPool.splice(index, 1)[0];
}

router.get("/:classId", async (req, res) => {
  try {
    const classData = await ClassModel.findById(req.params.classId).populate("subjects.teacher");

    if (!classData) {
      return res.status(404).json({ message: "Class not found" });
    }

    if (!classData.subjects || classData.subjects.length === 0) {
      return res.status(400).json({ message: "This class has no subjects assigned" });
    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    const periodsPerDay = 8;
    const lunchPeriodIndex = 3; // Period 4

    const timetable = {};
    days.forEach((day) => {
      timetable[day] = [];
    });

    let subjectPool = [];

    classData.subjects.forEach((subject) => {
      if (subject && subject.name && subject.weeklyHours && subject.teacher) {
        for (let i = 0; i < subject.weeklyHours; i++) {
          subjectPool.push({
            name: subject.name,
            code: subject.code || "-",
            teacher: subject.teacher?.name || "N/A",
          });
        }
      }
    });

    if (subjectPool.length === 0) {
      return res.status(400).json({
        message: "No valid subjects found for timetable generation",
      });
    }

    subjectPool = shuffleArray(subjectPool);

    for (const day of days) {
      let previousSubjectName = null;

      for (let period = 0; period < periodsPerDay; period++) {
        if (period === lunchPeriodIndex) {
          timetable[day].push({
            name: "Lunch",
            code: "-",
            teacher: "-",
          });
          previousSubjectName = null;
          continue;
        }

        if (subjectPool.length > 0) {
          const nextSubject = pickNextSubject(subjectPool, previousSubjectName);
          timetable[day].push(nextSubject);
          previousSubjectName = nextSubject.name;
        } else {
          timetable[day].push({
            name: "Free",
            code: "-",
            teacher: "-",
          });
          previousSubjectName = null;
        }
      }
    }

    res.json({
      className: classData.name,
      section: classData.section,
      semester: classData.semester,
      timetable,
    });
  } catch (error) {
    console.error("Timetable Error:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;