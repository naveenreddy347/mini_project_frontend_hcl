import './App.css';
import Register from './Components/Register';
import Login from './Components/Login';
import DoctorOperationsDashboard from './Components/DoctorOperationsDashboard';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* Updated route to accept doctorId as a parameter */}
        <Route path="/dashboard/:doctorId" element={<DoctorOperationsDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;