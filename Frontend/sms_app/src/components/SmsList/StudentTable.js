import React from "react";

const StudentTable = ({
  students,
  onUpdate,
  onDelete,
  onShow,
}) => (
  <table className="table">
    <thead className="thead-dark">
      <tr>
        <th scope="col">Student RollNo</th>
        <th scope="col">Student Name</th>
        <th scope="col">Student Address</th>
        <th scope="col">Student Email</th>
        <th scope="col">Actions</th>
      </tr>
    </thead>
    <tbody>
      {students.length === 0 ? (
        <tr>
          <td colSpan="5" style={{ textAlign: "center", color: "#888" }}>
            No students found.
          </td>
        </tr>
      ) : (
        students.map(student => (
          <tr key={student.id}>
            <td>{student.studentRollNo}</td>
            <td>{student.studentName}</td>
            <td>{student.studentAddress}</td>
            <td>{student.studentEmail}</td>
            <td>
              <div className="action-buttons" style={{ display: "flex", gap: "0.5rem" }}>
                <button className="btn btn-dark action-btns" onClick={() => onUpdate(student.id)}>Update</button>
                <button className="btn btn-danger action-btns" onClick={() => onDelete(student.id)}>Delete</button>
                <button className="btn btn-info action-btns" onClick={() => onShow(student)}>Show</button>
              </div>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
);

export default StudentTable;