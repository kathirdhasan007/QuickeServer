import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:8080/api/auth/register',
        formData
      );
      setMessage('Registered Successfully');
      setVisible(true);
      setFormData({ username: '', password: '', email: '' }); 
      navigate("/login");  
    } catch (error) {
      setMessage(
        'Register Failed ' +
          (error.response?.data?.message || 'Server Error')
      );
      setVisible(true);
    }
  };

  return (
    <div className="popup-container">
      <div className="popup-content">
        <h2>Register</h2>
        {!visible ? (
          <form onSubmit={handleRegister}>
            <label>Username</label>
            <input type="text" name="username" required onChange={handleChange} />
            <label>Password</label>
            <input type="password" name="password" required onChange={handleChange} />
            <label>Email</label>
            <input type="email" name="email" required onChange={handleChange} />
            <button type="submit">Submit</button>
          </form>
        ) : (
          <>
            <p>{message}</p>
            <button onClick={() => navigate("/login")}>Go to Login</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Register;