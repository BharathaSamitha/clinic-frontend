import React from "react";
import "./Login.css";

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title">Welcome Back</h2>
        <p className="subtitle">Log in to continue</p>

        <form className="login-form">
          <label>Email Address</label>
          <input type="email" placeholder="name@example.com" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit" className="login-btn">Log In</button>
        </form>
      </div>
    </div>
  );
}
