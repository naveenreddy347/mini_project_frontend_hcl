import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../Styles/Register.css';

function Register() {
    const navigate = useNavigate();

    const [doctorData, setDoctorData] = useState({
        firstname: '',
        lastname: '',
        gender: '',
        address: '',
        specialization: '',
        qualification: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setDoctorData({ ...doctorData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/adddoctor', doctorData);
            console.log('Saved Doctor:', response.data);
            alert('Doctor added successfully');
            setDoctorData({
                firstname: '',
                lastname: '',
                gender: '',
                address: '',
                specialization: '',
                qualification: '',
                email: '',
                password: ''
            });
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to add doctor');
        }
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <h2>Register Doctor</h2>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="firstname">Firstname</label>
                        <input type="text" name="firstname" id="firstname" value={doctorData.firstname} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="lastname">Lastname</label>
                        <input type="text" name="lastname" id="lastname" value={doctorData.lastname} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="gender">Gender</label>
                        <input type="text" name="gender" id="gender" value={doctorData.gender} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <input type="text" name="address" id="address" value={doctorData.address} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="specialization">Specialization</label>
                        <input type="text" name="specialization" id="specialization" value={doctorData.specialization} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="qualification">Qualification</label>
                        <input type="text" name="qualification" id="qualification" value={doctorData.qualification} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" value={doctorData.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" name="password" id="password" value={doctorData.password} onChange={handleChange} required />
                    </div>
                </div>

                <div className="button-group">
                    <button type="submit">Submit</button>
                    <button type="button" onClick={() => navigate('/login')}>Login</button>
                </div>
            </form>
        </div>
    );
}

export default Register;