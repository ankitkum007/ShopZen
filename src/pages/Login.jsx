import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Logins.css";

import { FaUser, FaLock } from "react-icons/fa";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSigIn = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const response = await fetch(
        "http://localhost:9090/api/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          credentials: "include",

          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {

        console.log("User logged in successfully:", data);

        if (data.role === "CUSTOMER") {

          navigate("/customer-home");

        } else if (data.role === "ADMIN") {

          navigate("/adminhome");

        } else {

          throw new Error("Invalid user role");
        }

      } else {

        throw new Error(data.error || "Login failed");
      }

    } catch (err) {

      setError(err.message);
    }
  };

  return (

    <div className="login-page">

      <div className="login-card">

        <h1 className="login-title">
          Login
        </h1>

        {error && (
          <p className="login-error">
            {error}
          </p>
        )}

        <form onSubmit={handleSigIn} className="login-form">

          {/* Username */}
          <div className="login-group">

            <label htmlFor="username" className="login-label">
              Username
            </label>

            <div className="login-input-box">

              <FaUser className="login-icon" />

              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                onChange={(e) => setUsername(e.target.value)}
                required
                className="login-input"
              />

            </div>
          </div>

          {/* Password */}
          <div className="login-group">

            <label htmlFor="password" className="login-label">
              Password
            </label>

            <div className="login-input-box">

              <FaLock className="login-icon" />

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-input"
              />

            </div>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>

        </form>

        <div className="login-footer">
          <Link to="/" className="login-link">
            <span className="new-User">New User?</span> Sign up here
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;