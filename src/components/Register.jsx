import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'admin'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => 
  {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:8080/api/auth/register', formData);
      console.log(res)
      console.log(res.data)
      alert(res.data); // or show some success message
      
    } catch (err) 
    {
      console.log(err)
      alert(err.response?.data || 'Error registering user');
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <label>Username:</label><br />
        <input type="text" name="username" value={formData.username} onChange={handleChange} required /><br /><br />

        <label>Email:</label><br />
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br /><br />

        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange} required /><br /><br />

        <label>Role:</label><br />
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="admin">Admin</option>
          <option value="it">IT</option>
          <option value="hr">HR</option>
          <option value="driver">Driver</option>
        </select><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
