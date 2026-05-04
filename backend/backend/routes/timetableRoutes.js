import express from "express";
import Timetable from "../models/Timetable.js";
import { generateTimetable } from "../utils/generateTimetable.js";

export default function timetableRoutes(store) {
  const router = express.Router();

  router.get("/", (_req, res) => {
    res.json(store.timetables);
  });

  router.post("/generate", (req, res) => {
    const { classId, days, periodsPerDay } = req.body;
    const schoolClass = store.classes.find((item) => item.id === classId);

    if (!schoolClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    const subjects = store.subjects.filter((subject) =>
      schoolClass.subjects.includes(subject.id)
    );

    const timetableData = generateTimetable({
      schoolClass,
      subjects,
      teachers: store.teachers,
      days,
      periodsPerDay
    });

    const timetable = new Timetable({
      id: `timetable-${Date.now()}`,
      ...timetableData
    });

    store.timetables = store.timetables.filter((item) => item.classId !== classId);
    store.timetables.push(timetable);

    return res.status(201).json(timetable);
  });

  router.get("/:classId", (req, res) => {
    const timetable = store.timetables.find((item) => item.classId === req.params.classId);

    if (!timetable) {
      return res.status(404).json({ message: "Timetable not found" });
    }

    return res.json(timetable);
  });

  return router;
}
