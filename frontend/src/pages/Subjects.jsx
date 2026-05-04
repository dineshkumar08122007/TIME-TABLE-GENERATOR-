import { useEffect, useState } from "react";
import axios from "axios";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    code: "",
    weeklyHours: "",
    teacher: "",
  });

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects");
      setSubjects(res.data);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teachers");
      setTeachers(res.data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  useEffect(() => {
    fetchSubjects();
    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/subjects", form);
      setForm({ name: "", code: "", weeklyHours: "", teacher: "" });
      fetchSubjects();
    } catch (error) {
      console.error("Error adding subject:", error);
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto" }}>
      <h1>Subjects Management</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Subject Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        />

        <input
          type="text"
          name="code"
          placeholder="Subject Code"
          value={form.code}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        />

        <input
          type="number"
          name="weeklyHours"
          placeholder="Weekly Hours"
          value={form.weeklyHours}
          onChange={handleChange}
          required
          style={{ padding: "10px", width: "150px" }}
        />

        <select
          name="teacher"
          value={form.teacher}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        >
          <option value="">Select Teacher</option>
          {teachers.map((teacher) => (
            <option key={teacher._id} value={teacher._id}>
              {teacher.name}
            </option>
          ))}
        </select>

        <button type="submit" style={{ padding: "10px 20px" }}>
          Add Subject
        </button>
      </form>

      <div>
        <h2>Subject List</h2>
        {subjects.length === 0 ? (
          <p>No subjects added yet.</p>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Code</th>
                <th>Weekly Hours</th>
                <th>Teacher</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject) => (
                <tr key={subject._id}>
                  <td>{subject.name}</td>
                  <td>{subject.code}</td>
                  <td>{subject.weeklyHours}</td>
                  <td>{subject.teacher?.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}