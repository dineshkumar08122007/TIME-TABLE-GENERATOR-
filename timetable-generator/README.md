# Timetable Generator

A simple full-stack starter project for managing teachers, subjects, classes, and generating weekly class timetables.

## Project Structure

```text
timetable-generator/
├── backend/
├── frontend/
└── README.md
```

## Backend

- Express-based REST API
- Models for teachers, subjects, classes, and timetables
- Route handlers for CRUD-style creation and listing
- Utility function to generate a weekly timetable

## Frontend

- React + Vite application
- Dashboard and data entry pages
- Timetable generation screen with a grid view

## Run

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

The backend defaults to `http://localhost:5000` and the frontend to `http://localhost:5173`.
