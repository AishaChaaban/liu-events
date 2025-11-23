import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRoleState] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password && role) {
      localStorage.setItem('role', role);
      navigate('/myevents');
    } else {
      alert('Please fill all fields.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@liu.edu.lb" required />

      <label htmlFor="password">Password</label>
      <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />

      <label htmlFor="role">Role</label>
      <select id="role" value={role} onChange={(e) => setRoleState(e.target.value)} required>
        <option value="" disabled>Select role</option>
        <option value="student">Student</option>
        <option value="dr">Dr</option>
      </select>

      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;