import React, { useState } from "react";
import "../styles/Register.css";
import { Link, useNavigate } from "react-router-dom";

import { FaUser, FaEnvelope, FaLock, FaUserTag } from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      const response = await fetch("http://localhost:9090/api/users/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      const data = await response.text();

      if (response.ok) {
        setSuccess("User Registered Successfully");

        // console.log(data);

        // Redirect to login page after 2 seconds
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        setError(data || "Registration Failed");
      }
    } catch (err) {
      console.log(err);

      setError("Server Error");
    }
  };

  return (
    <div className="register-container">
      <h1 className="title">Register</h1>

      {/* Success Message */}
      {success && <p className="success-message">{success}</p>}

      {/* Error Message */}
      {error && <p className="error-message">{error}</p>}

      <form onSubmit={handleSubmit}>
        {/* Username */}
        <label htmlFor="username">Username</label>

        <div className="input-box">
          <FaUser className="input-icon" />

          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter your username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <label htmlFor="email">Email</label>

        <div className="input-box">
          <FaEnvelope className="input-icon" />

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <label htmlFor="password">Password</label>

        <div className="input-box">
          <FaLock className="input-icon" />

          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Role */}
        <label htmlFor="role">Select Role</label>

        <div className="input-box">
          <FaUserTag className="input-icon" />

          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="">-- Select Role --</option>

            <option value="ADMIN">Admin</option>

            <option value="CUSTOMER">Customer</option>
          </select>
        </div>

        <button type="submit">Sign Up</button>
      </form>

      <p className="login-text">
        <span className="already-user">Already a user?</span>
        <Link to="/login">Log in here</Link>
      </p>
    </div>
  );
}

export default Register;
