import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Teachers from "./pages/Teachers";
import Subjects from "./pages/Subjects";
import Classes from "./pages/Classes";
import Timetable from "./pages/Timetable";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ display: "flex", gap: "15px", padding: "15px", background: "#f5f5f5" }}>
          <Link to="/">Dashboard</Link>
          <Link to="/teachers">Teachers</Link>
          <Link to="/subjects">Subjects</Link>
          <Link to="/classes">Classes</Link>
          <Link to="/timetable">Timetable</Link>
        </nav>

        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/timetable" element={<Timetable />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}