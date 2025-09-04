import React, { useEffect, useState } from "react";
import "../Styles/ViewOperations.css";

export default function ViewOperations({ doctorId }) {
    const [operations, setOperations] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetch(`http://localhost:8080/operation/doctor/${doctorId}`)
            .then((res) => res.json())
            .then((data) => setOperations(data))
            .catch((err) => console.error("Operations fetch error:", err));
    }, [doctorId]);

    const filteredOperations = operations.filter((op) =>
        op.operationname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        op.patientname.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="section">
            <h3>My Operations</h3>

            <input
                type="text"
                placeholder="Search by patient or operation name"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-box"
            />

            {filteredOperations.length === 0 ? (
                <p>No operations found.</p>
            ) : (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Operation Name</th>
                            <th>Patient Name</th>
                            <th>Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOperations.map((op) => (
                            <tr key={op.id}>
                                <td>{op.operationname}</td>
                                <td>{op.patientname}</td>
                                <td>{op.notes}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}