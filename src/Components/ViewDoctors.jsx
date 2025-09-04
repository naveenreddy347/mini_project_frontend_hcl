import React, { useEffect, useState } from "react";
import "../Styles/ViewDoctor.css";

export default function ViewDoctors() {
    const [allDoctors, setAllDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [doctorId, setDoctorId] = useState("");
    const [searchedDoctor, setSearchedDoctor] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/api/doctors")
            .then((res) => res.json())
            .then((data) => setAllDoctors(data))
            .catch((err) => console.error("All doctors fetch error:", err));
    }, []);

    const fetchDoctorById = () => {
        if (!doctorId) return;

        fetch(`http://localhost:8080/api/doctor/${doctorId}`)
            .then((res) => {
                if (!res.ok) {
                    return res.json().then((error) => {
                        throw new Error(error.message);
                    });
                }
                return res.json();
            })
            .then((doctor) => {
                setSearchedDoctor(doctor);
                setErrorMessage("");
            })
            .catch((err) => {
                setSearchedDoctor(null);
                setErrorMessage(err.message);
            });
    };

    const filteredDoctors = [...allDoctors].sort((a, b) => {
        const fullNameA = `${a.firstname} ${a.lastname}`.toLowerCase();
        const fullNameB = `${b.firstname} ${b.lastname}`.toLowerCase();
        const search = searchTerm.toLowerCase();

        const aMatches = fullNameA.includes(search);
        const bMatches = fullNameB.includes(search);

        if (aMatches && !bMatches) return -1;
        if (!aMatches && bMatches) return 1;
        return 0;
    });

    return (
        <div className="section">
            <h3>All Doctors</h3>

            <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />

            <div className="search-by-id">
                <input
                    type="number"
                    placeholder="Enter Doctor ID"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="search-input"
                />
                <button onClick={fetchDoctorById} className="search-button">
                    Search Doctor by ID
                </button>
            </div>

            {errorMessage && (
                <div className="error-message">
                    {errorMessage}
                </div>
            )}

            {searchedDoctor && (
                <div className="doctor-details">
                    <h4>Doctor Details</h4>
                    <p><strong>ID:</strong> {searchedDoctor.id}</p>
                    <p><strong>Name:</strong> {searchedDoctor.firstname} {searchedDoctor.lastname}</p>
                    <p><strong>Specialization:</strong> {searchedDoctor.specialization}</p>
                    <p><strong>Qualification:</strong> {searchedDoctor.qualification}</p>
                </div>
            )}

            <table className="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Qualification</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredDoctors.map((doc) => (
                        <tr key={doc.id}>
                            <td>{doc.id}</td>
                            <td>{doc.firstname} {doc.lastname}</td>
                            <td>{doc.specialization}</td>
                            <td>{doc.qualification}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}