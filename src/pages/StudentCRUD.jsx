import { useEffect, useState } from "react";

function StudentCRUD() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleSubmit = () => {
    if (name.trim() === "") return;

    if (editId) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, name }
            : student
        )
      );
      setEditId(null);
    } else {
      setStudents([
        ...students,
        {
          id: Date.now(),
          name,
        },
      ]);
    }

    setName("");
  };

  const handleEdit = (student) => {
    setName(student.name);
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1>🎓 Student Management System</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: "10px", marginRight: "10px" }}
      />

      <button onClick={handleSubmit}>
        {editId ? "Update Student" : "Add Student"}
      </button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <h3>Total Students: {filteredStudents.length}</h3>

      {filteredStudents.length === 0 ? (
        <p>No students found.</p>
      ) : (
        filteredStudents.map((student) => (
          <div
            key={student.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginTop: "10px",
            }}
          >
            <span>{student.name}</span>

            <div>
              <button
                onClick={() => handleEdit(student)}
                style={{ marginRight: "10px" }}
              >
                Edit
              </button>

              <button onClick={() => handleDelete(student.id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentCRUD;