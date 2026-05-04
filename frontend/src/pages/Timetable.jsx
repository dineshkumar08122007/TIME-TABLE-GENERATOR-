import { useEffect, useState } from "react";
import axios from "axios";

export default function Timetable() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [timetable, setTimetable] = useState(null);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/classes");
      setClasses(res.data);
    } catch (error) {
  console.error("Error generating timetable:", error);
  alert(error.response?.data?.message || "Failed to generate timetable");
}
  };
const generateTimetable = async () => {
  if (!selectedClass) {
    alert("Please select a class");
    return;
  }

  try {
    console.log("Generating timetable for:", selectedClass);

    const res = await axios.get(
      `http://localhost:5000/api/timetable/${selectedClass}`
    );

    console.log("Timetable response:", res.data);
    setTimetable(res.data);
  } catch (error) {
    console.error("Error generating timetable:", error);
    alert(error.response?.data?.message || error.message || "Failed to generate timetable");
  }
};


  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1>Timetable Generator</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          style={{ padding: "10px", minWidth: "250px" }}
        >
          <option value="">Select Class</option>
          {classes.map((cls) => (
            <option key={cls._id} value={cls._id}>
              {cls.name} - {cls.section} ({cls.semester})
            </option>
          ))}
        </select>

        <button onClick={generateTimetable} style={{ padding: "10px 20px" }}>
          Generate Timetable
        </button>
      </div>

      {timetable && (
        <div>
          <h2>
            {timetable.className} - {timetable.section} ({timetable.semester})
          </h2>

          <table
            border="1"
            cellPadding="10"
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th>Day</th>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                  <th key={p}>Period {p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(timetable.timetable).map(([day, periods]) => (
                <tr key={day}>
                  <td><strong>{day}</strong></td>
                  {periods.map((slot, index) => (
                    <td key={index}>
                      <div>{slot.name}</div>
                      <small>{slot.teacher}</small>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}