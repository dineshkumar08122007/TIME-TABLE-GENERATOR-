import express from "express";
import Subject from "../models/Subject.js";

export default function subjectRoutes(store) {
  const router = express.Router();

  router.get("/", (_req, res) => {
    res.json(store.subjects);
  });

  router.post("/", (req, res) => {
    const subject = new Subject({
      id: `subject-${Date.now()}`,
      name: req.body.name,
      weeklyPeriods: Number(req.body.weeklyPeriods || 0),
      teacherId: req.body.teacherId
    });

    store.subjects.push(subject);
    res.status(201).json(subject);
  });

  return router;
}
