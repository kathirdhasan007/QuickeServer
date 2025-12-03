import { useState } from 'react';
import './Login.css';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function LoginPopup({ isOpen, closeModal, checkLogin }) {

  
  const [message, setMessage] = useState('');
  const [credential, setCredential] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredential({ ...credential, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/login',
        credential
      );
      localStorage.setItem('token', response.data.token);
      checkLogin();
      setMessage('Login Successful');
      closeModal()
      navigate('/home');
      
    } catch (error) {
      setMessage(
        'Login failed: ' +
          (error.response?.data?.message || 'Server error')
      );
    }
  };

  if (!isOpen) return null;

  return (
    <div className="popup-container">
      <div className="popup-content">
        <span className="close" onClick={closeModal}>
          &times;
        </span>
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            onChange={handleChange}
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            onChange={handleChange}
          />
          <button type="submit">Submit</button>
        </form>
        <p>{message}</p>
        <Link to="/register">Don't have an account? Register</Link>
      </div>
    </div>
  );
}

export default LoginPopup;