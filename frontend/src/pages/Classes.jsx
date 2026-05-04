import { useEffect, useState } from "react";
import axios from "axios";

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    section: "",
    semester: "",
    subjects: [],
  });

  const [subjectInput, setSubjectInput] = useState({
    name: "",
    code: "",
    weeklyHours: "",
    teacher: "",
  });

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classes");
      setClasses(res.data);
    } catch (error) {
      console.error("Error fetching classes:", error);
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
    fetchClasses();
    fetchTeachers();
  }, []);

  const handleClassChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubjectChange = (e) => {
    setSubjectInput({ ...subjectInput, [e.target.name]: e.target.value });
  };

  const addSubject = () => {
    if (
      !subjectInput.name ||
      !subjectInput.code ||
      !subjectInput.weeklyHours ||
      !subjectInput.teacher
    ) {
      return;
    }

    setForm({
      ...form,
      subjects: [...form.subjects, subjectInput],
    });

    setSubjectInput({
      name: "",
      code: "",
      weeklyHours: "",
      teacher: "",
    });
  };

  const handleEdit = (cls) => {
    setForm({
      name: cls.name,
      section: cls.section,
      semester: cls.semester,
      subjects: cls.subjects.map((sub) => ({
        name: sub.name,
        code: sub.code,
        weeklyHours: sub.weeklyHours,
        teacher: sub.teacher?._id || sub.teacher,
      })),
    });

    setEditingId(cls._id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/classes/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/api/classes", form);
      }

      setForm({
        name: "",
        section: "",
        semester: "",
        subjects: [],
      });

      setSubjectInput({
        name: "",
        code: "",
        weeklyHours: "",
        teacher: "",
      });

      setEditingId(null);
      fetchClasses();
    } catch (error) {
      console.error("Error saving class:", error);
    }
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "20px" }}>
      <h1>Classes Management</h1>

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Class Name"
            value={form.name}
            onChange={handleClassChange}
            style={{ padding: "10px", flex: "1" }}
          />
          <input
            type="text"
            name="section"
            placeholder="Section"
            value={form.section}
            onChange={handleClassChange}
            style={{ padding: "10px", width: "150px" }}
          />
          <input
            type="text"
            name="semester"
            placeholder="Semester"
            value={form.semester}
            onChange={handleClassChange}
            style={{ padding: "10px", width: "150px" }}
          />
        </div>

        <h3>Add Subjects for this Class</h3>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "10px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Subject Name"
            value={subjectInput.name}
            onChange={handleSubjectChange}
            style={{ padding: "10px" }}
          />
          <input
            type="text"
            name="code"
            placeholder="Subject Code"
            value={subjectInput.code}
            onChange={handleSubjectChange}
            style={{ padding: "10px" }}
          />
          <input
            type="number"
            name="weeklyHours"
            placeholder="Weekly Hours"
            value={subjectInput.weeklyHours}
            onChange={handleSubjectChange}
            style={{ padding: "10px", width: "150px" }}
          />
          <select
            name="teacher"
            value={subjectInput.teacher}
            onChange={handleSubjectChange}
            style={{ padding: "10px" }}
          >
            <option value="">Select Teacher</option>
            {teachers.map((teacher) => (
              <option key={teacher._id} value={teacher._id}>
                {teacher.name}
              </option>
            ))}
          </select>

          <button type="button" onClick={addSubject} style={{ padding: "10px 20px" }}>
            Add Subject
          </button>
        </div>

        {form.subjects.length > 0 && (
          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "20px",
            }}
          >
            <thead>
              <tr>
                <th>Subject</th>
                <th>Code</th>
                <th>Weekly Hours</th>
              </tr>
            </thead>
            <tbody>
              {form.subjects.map((sub, index) => (
                <tr key={index}>
                  <td>{sub.name}</td>
                  <td>{sub.code}</td>
                  <td>{sub.weeklyHours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <button type="submit" style={{ padding: "12px 25px", marginBottom: "30px" }}>
          {editingId ? "Update Class" : "Save Class"}
        </button>
      </form>

      <h2>Saved Classes</h2>

      {classes.map((cls) => (
        <details
          key={cls._id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
            background: "#f9f9f9",
          }}
        >
          <summary
            style={{
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "16px",
            }}
          >
            {cls.name} - {cls.section} ({cls.semester}) | {cls.subjects.length} Subjects
          </summary>

          <button
            onClick={() => handleEdit(cls)}
            style={{
              marginTop: "10px",
              padding: "8px 15px",
              cursor: "pointer",
            }}
          >
            Edit
          </button>

          <div style={{ marginTop: "10px" }}>
            <table
              border="1"
              cellPadding="10"
              style={{ width: "100%", borderCollapse: "collapse" }}
            >
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Code</th>
                  <th>Weekly Hours</th>
                  <th>Teacher</th>
                </tr>
              </thead>
              <tbody>
                {cls.subjects.map((sub, i) => (
                  <tr key={i}>
                    <td>{sub.name}</td>
                    <td>{sub.code}</td>
                    <td>{sub.weeklyHours}</td>
                    <td>{sub.teacher?.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ))}
    </div>
  );
}