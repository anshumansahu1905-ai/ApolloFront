import { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import "./patientauth.css";

export default function AuthPage() {

  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);

  const [loginData, setLoginData] = useState({
    username: "",
    password: ""
  });

  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    name: "",
    licenseNumber: "",
    specialization: ""
  });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignupChange = (e) => {
    setSignupData({
      ...signupData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
  
    try {
  
      const res = await axios.post(
        "http://localhost:4444/doctors/login",
        loginData,
        { withCredentials: true }
      );
  
      alert("Login Successful");
  
      navigate("/doctor-dashboard");   // ✅ redirect to dashboard
  
    } catch (error) {
  
      alert(error.response?.data?.message || "Login Failed");
  
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:4444/doctors/signup",
        signupData,
        {withCredentials:true}
      );

      alert("Signup Successful");

      setIsActive(false);

    } catch (error) {

      alert(error.response?.data?.message || "Signup Failed");

    }
  };

  return (
    <div className="auth-body">

      <div className={`container ${isActive ? "active" : ""}`}>

        {/* SIGN UP */}

        <div className="form-container sign-up-container">

          <form onSubmit={handleSignup}>

            <h2>Create Account</h2>

            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleSignupChange}
              required
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleSignupChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleSignupChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              onChange={handleSignupChange}
              required
            />

            <input
              type="text"
              name="licenseNumber"
              placeholder="License Number"
              onChange={handleSignupChange}
              required
            />

            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              onChange={handleSignupChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleSignupChange}
              required
            />

            <button>Sign Up</button>

          </form>

        </div>

        {/* SIGN IN */}

        <div className="form-container sign-in-container">

          <form onSubmit={handleLogin}>

            <h2>Doctor Login</h2>

            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleLoginChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleLoginChange}
              required
            />

            <button>Login</button>

          </form>

        </div>

        {/* OVERLAY */}

        <div className="overlay-container">

          <div className="overlay">

            <div className="overlay-panel overlay-left">

              <h2>Welcome Back!</h2>

              <p>Login with your credentials</p>

              <button
                className="ghost"
                onClick={() => setIsActive(false)}
              >
                Sign In
              </button>

            </div>

            <div className="overlay-panel overlay-right">

              <h2>Hello Doctor!</h2>

              <p>Create an account to start managing patients</p>

              <button
                className="ghost"
                onClick={() => setIsActive(true)}
              >
                Sign Up
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}