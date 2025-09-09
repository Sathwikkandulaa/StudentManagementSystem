import React from "react";

const StudentDetailsModal = ({ student, onClose }) => {
  if (!student) return null;
  return (
    <div className="modal" style={{
      display: "block",
      background: "rgba(0,0,0,0.5)",
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      zIndex: 9999
    }}>
      <div className="modal-dialog" style={{ margin: "10% auto", maxWidth: 400 }}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Student Details</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p><strong>Roll No:</strong> {student.studentRollNo}</p>
            <p><strong>Name:</strong> {student.studentName}</p>
            <p><strong>Address:</strong> {student.studentAddress}</p>
            <p><strong>Email:</strong> {student.studentEmail}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailsModal;