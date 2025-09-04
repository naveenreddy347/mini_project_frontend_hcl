import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../Styles/Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    axios.post('http://localhost:8080/api/login', {
      email: email,
      password: password
    })
      .then((response) => {
        const doctorId = response.data.id;
        setMessage('Login successful. Welcome!');
        navigate(`/dashboard/${doctorId}`); // pass doctorId via route
      })
      .catch((error) => {
        setMessage('Invalid email or password');
      });
  };

  return (
    <div className="form-container">
      <form onSubmit={handleLogin}>
        <h2>Login Form</h2>

        <div>
          <label htmlFor="email">Enter your Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="password">Enter your Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default Login;