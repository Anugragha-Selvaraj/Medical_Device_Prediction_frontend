import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <button className="back-btn" onClick={() => navigate("/")}>
        <FaArrowLeft /> Back to Home
      </button>

      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p className="auth-subtitle">
            Access MedGuard Predict Dashboard
          </p>
        </div>

        <form className="auth-form">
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
              placeholder="Enter your password"
              className="auth-input"
            />
          </div>

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); navigate("/register"); }}>Sign up here</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;