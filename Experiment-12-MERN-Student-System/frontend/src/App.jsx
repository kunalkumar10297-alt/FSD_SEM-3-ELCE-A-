import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import { getStudents, addStudent, deleteStudent } from "./services/studentService.js";

export default function App() {
  const [students, setStudents] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function loadStudents() {
    try {
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleAdd(student) {
    setBusy(true);
    setMessage("");
    setError("");
    try {
      await addStudent(student);
      setMessage("Student added");
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <header>
        <span className="eyebrow">FSD Workshop-I · Experiment 12</span>
        <h1>Student Management System</h1>
        <p className="subtitle">MERN Stack (MongoDB · Express · React · Node.js)</p>
      </header>

      <section className="card">
        <h2>Add Student</h2>
        <StudentForm onAdd={handleAdd} busy={busy} />
        {message && <p className="alert success">{message}</p>}
        {error && <p className="alert error">{error}</p>}
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Students</h2>
          <span className="count">{students.length} record{students.length === 1 ? "" : "s"}</span>
        </div>
        <StudentList students={students} onDelete={handleDelete} />
      </section>
    </div>
  );
}
