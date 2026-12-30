import { useState } from "react";

export default function StudentForm({ onAdd, busy }) {
  const [form, setForm] = useState({ rollNo: "", name: "", age: "", branch: "" });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await onAdd({
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim(),
    });
    if (ok) {
      setForm({ rollNo: "", name: "", age: "", branch: "" });
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        name="rollNo"
        placeholder="Roll No (e.g. CSE301)"
        value={form.rollNo}
        onChange={handleChange}
        required
      />
      <input
        name="name"
        placeholder="Student Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="age"
        type="number"
        min="1"
        max="120"
        placeholder="Age"
        value={form.age}
        onChange={handleChange}
        required
      />
      <input
        name="branch"
        placeholder="Branch (e.g. ELCE)"
        value={form.branch}
        onChange={handleChange}
        required
      />
      <button type="submit" disabled={busy}>
        {busy ? "Adding..." : "Add Student"}
      </button>
    </form>
  );
}
