import express from "express";
import Teacher from "../models/Teacher.js";

export default function teacherRoutes(store) {
  const router = express.Router();

  router.get("/", (_req, res) => {
    res.json(store.teachers);
  });

  router.post("/", (req, res) => {
    const teacher = new Teacher({
      id: `teacher-${Date.now()}`,
      name: req.body.name,
      subjects: req.body.subjects || [],
      availability: req.body.availability || []
    });

    store.teachers.push(teacher);
    res.status(201).json(teacher);
  });

  return router;
}
