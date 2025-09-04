import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ViewDoctors from "./ViewDoctors";
import ViewOperations from "./ViewOperations";
import AddOperation from "./AddOperation";
import "../Styles/DoctorOperationsDashboard.css";

export default function DoctorOperationsDashboard() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("viewOperations");
  const [showDeleteForm, setShowDeleteForm] = useState(false);
  const [deleteDoctorId, setDeleteDoctorId] = useState("");

  const handleLogout = () => {
    navigate("/");
  };

  const handleDeleteDoctor = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:8080/api/deletedoctor/${deleteDoctorId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert(`Doctor with ID ${deleteDoctorId} deleted successfully.`);
        setDeleteDoctorId("");
        setShowDeleteForm(false);
      } else {
        alert("Failed to delete doctor. Please check the ID.");
      }
    } catch (error) {
      console.error("Error deleting doctor:", error);
      alert("An error occurred while deleting the doctor.");
    }
  };

  return (
    <div className="layout-container">
      <div className="sidebar">
        <h2>Doctor Dashboard</h2>
        <button onClick={() => setActiveSection("viewDoctors")}>View All Doctors</button>
        <button onClick={() => setActiveSection("viewOperations")}>View My Operations</button>
        <button onClick={() => setActiveSection("addOperation")}>Add Operation</button>
        <button onClick={() => setShowDeleteForm(true)}>Delete a Doctor</button>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>

      <div className="main-content">
        {activeSection === "viewDoctors" && <ViewDoctors />}
        {activeSection === "viewOperations" && <ViewOperations doctorId={doctorId} />}
        {activeSection === "addOperation" && <AddOperation doctorId={doctorId} />}

        {showDeleteForm && (
          <form onSubmit={handleDeleteDoctor} className="delete-form">
            <h3>Delete Doctor</h3>
            <input
              type="text"
              placeholder="Enter Doctor ID"
              value={deleteDoctorId}
              onChange={(e) => setDeleteDoctorId(e.target.value)}
              required
            />
            <button type="submit">Delete</button>
            <button type="button" onClick={() => setShowDeleteForm(false)}>Cancel</button>
          </form>
        )}
      </div>
    </div>
  );
}