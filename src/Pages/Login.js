import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <span className="back-link" onClick={() => navigate("/")}>
          ← Back To Landing Page
        </span>

        <h2 className="title">Sign in to your account</h2>

        <div className="tabs">
          <span className="active">Sign In</span>
          <span onClick={() => navigate("/register")}>Create Account</span>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />

          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>

          <button type="submit" className="primary-btn">
            Sign In
          </button>
        </form>

        <div className="divider">Or continue with</div>

        <button
          className="google-btn"
          onClick={() => navigate("/auth/google")}
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
