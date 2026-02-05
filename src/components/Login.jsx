import React, { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', formData);
      console.log("hmmmm")
      const token = res.data.token;
      console.log(res)
      console.log(res.data.role)
      console.log(token)
      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);
    localStorage.setItem("email", decoded.sub); 

      const role = decoded.role;
console.log(decoded)
      // Redirect based on role
      if (res.data.role=== "admin") navigate("/admin-dashboard");
      else if (res.data.role === "hr") navigate("/hr-dashboard");
      else if (res.data.role === "it") navigate("/it-dashboard");
      else if (res.data.role === "driver") navigate("/driver-dashboard");
      else navigate("/");

    } catch (err) {
      console.log("hiiiii")
      console.log(err.response)
       alert(err.response ? err.response.data : "Login failed");
      //alert(err.response.data)
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email:</label><br />
        <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br /><br />

        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange} required /><br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
