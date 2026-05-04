import { useEffect, useState } from "react";
import axios from "axios";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });

  const fetchTeachers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/teachers");
      setTeachers(res.data);
    } catch (error) {
      console.error("Error fetching teachers:", error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/teachers", form);
      setForm({ name: "", email: "", department: "" });
      fetchTeachers();
    } catch (error) {
      console.error("Error adding teacher:", error);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <h1>Teachers Management</h1>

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
          placeholder="Teacher Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        />

        <input
          type="email"
          name="email"
          placeholder="Teacher Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
          style={{ padding: "10px", flex: "1" }}
        />

        <button type="submit" style={{ padding: "10px 20px" }}>
          Add Teacher
        </button>
      </form>

      <div>
        <h2>Teacher List</h2>
        {teachers.length === 0 ? (
          <p>No teachers added yet.</p>
        ) : (
          <table
            border="1"
            cellPadding="10"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher._id}>
                  <td>{teacher.name}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}