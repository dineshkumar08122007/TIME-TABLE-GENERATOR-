import express from "express";
import SchoolClass from "../models/Class.js";

export default function classRoutes(store) {
  const router = express.Router();

  router.get("/", (_req, res) => {
    res.json(store.classes);
  });

  router.post("/", (req, res) => {
    const schoolClass = new SchoolClass({
      id: `class-${Date.now()}`,
      name: req.body.name,
      section: req.body.section,
      subjects: req.body.subjects || []
    });

    store.classes.push(schoolClass);
    res.status(201).json(schoolClass);
  });

  return router;
}
