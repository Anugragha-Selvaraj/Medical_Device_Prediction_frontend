import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Home
      </button>

      <div className="auth-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p className="auth-subtitle">
            Set up your hospital account
          </p>
        </div>

        <form className="auth-form">
          <div className="form-group">
            <label htmlFor="hospitalName">Hospital Name</label>
            <input
              id="hospitalName"
              type="text"
              placeholder="Your hospital name"
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="your@hospital.com"
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Create a strong password"
              className="auth-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Confirm your password"
              className="auth-input"
            />
          </div>

          <button type="submit" className="auth-btn">
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/login"); }}>Login here</a></p>
        </div>
      </div>
    </div>
  );
}

export default Register;