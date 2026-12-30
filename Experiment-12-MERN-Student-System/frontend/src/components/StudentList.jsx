export default function StudentList({ students, onDelete }) {
  if (!students.length) {
    return <p className="empty">No student records yet. Add a student above.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Age</th>
            <th>Branch</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td><code>{student.rollNo}</code></td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td><span className="pill">{student.branch}</span></td>
              <td>
                <button className="btn-danger" onClick={() => onDelete(student._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
