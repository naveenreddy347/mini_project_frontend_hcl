import React, { useState } from "react";
import "../Styles/AddOperations.css";

export default function AddOperation({ doctorId }) {
    const [operationData, setOperationData] = useState({
        operationName: "",
        patientName: "",
        notes: ""
    });

    const handleAddOperation = async () => {
        const payload = {
            operationname: operationData.operationName,
            patientname: operationData.patientName,
            notes: operationData.notes,
            doctorId: doctorId
        };

        try {
            const response = await fetch("http://localhost:8080/operation/add", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error("Failed to add operation");
            alert("Operation added successfully!");
            setOperationData({
                operationName: "",
                patientName: "",
                notes: ""
            });
        } catch (error) {
            console.error("Add operation error:", error);
            alert("Error adding operation");
        }
    };

    return (
        <div className="section">
            <h3>Add Operation</h3>
            <input
                name="operationName"
                placeholder="Operation Name"
                value={operationData.operationName}
                onChange={(e) => setOperationData({ ...operationData, operationName: e.target.value })}
            />
            <input
                name="patientName"
                placeholder="Patient Name"
                value={operationData.patientName}
                onChange={(e) => setOperationData({ ...operationData, patientName: e.target.value })}
            />
            <input
                name="notes"
                placeholder="Notes"
                value={operationData.notes}
                onChange={(e) => setOperationData({ ...operationData, notes: e.target.value })}
            />
            <button onClick={handleAddOperation}>Add Operation</button>
        </div>
    );
}