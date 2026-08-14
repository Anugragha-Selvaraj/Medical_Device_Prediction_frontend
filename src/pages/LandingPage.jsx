import { useNavigate } from "react-router-dom";
import { MdHealthAndSafety } from "react-icons/md";
import { AiOutlineBarChart } from "react-icons/ai";
import { TiHeartFullOutline } from "react-icons/ti";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-content">
        {/* Left Section */}
        <div className="left-section">
          <div className="content-wrapper">
            <h1 className="project-title">
              MedGuard Predict
            </h1>

            <h3 className="project-subtitle">
              AI-Powered Medical Device Risk Prediction & Preventive Maintenance System
            </h3>

            <p className="project-description">
              Predict medical device failures before they happen, analyze historical recall patterns, generate risk scores, and provide preventive maintenance recommendations to improve patient safety.
            </p>

            <div className="feature-container">
              <div className="feature-card">
                <MdHealthAndSafety size={35} />
                <p>Risk Assessment</p>
              </div>

              <div className="feature-card">
                <AiOutlineBarChart size={35} />
                <p>AI Analytics</p>
              </div>

              <div className="feature-card">
                <TiHeartFullOutline size={35} />
                <p>Patient Safety</p>
              </div>
            </div>

            <div className="button-group">
              <button className="login-btn" onClick={() => navigate("/login")}>
                Login
              </button>
              <button className="register-btn" onClick={() => navigate("/register")}>
                Register
              </button>
            </div>
          </div>
        </div>

        {/* Right Section - Hospital Vector Illustration */}
        <div className="right-section">
          <svg viewBox="0 0 500 520" fill="none" xmlns="http://www.w3.org/2000/svg" className="hospital-illustration">
            {/* Background Circle */}
            <circle cx="250" cy="260" r="240" fill="#E3F2FD" opacity="0.8"/>
            
            {/* Hospital Building */}
            <rect x="80" y="140" width="340" height="280" rx="15" fill="#FFFFFF" stroke="#0091D9" strokeWidth="3"/>
            
            {/* Roof */}
            <path d="M 80 140 L 250 60 L 420 140" fill="#0091D9" stroke="#0066A1" strokeWidth="2"/>
            <circle cx="250" cy="70" r="20" fill="#E53935" stroke="#C62828" strokeWidth="2"/>
            
            {/* Medical Cross on Roof */}
            <g transform="translate(250, 70)">
              <rect x="-4" y="-12" width="8" height="24" fill="#FFFFFF"/>
              <rect x="-12" y="-4" width="24" height="8" fill="#FFFFFF"/>
            </g>
            
            {/* Building Levels */}
            <line x1="80" y1="220" x2="420" y2="220" stroke="#B0BEC5" strokeWidth="2"/>
            <line x1="80" y1="300" x2="420" y2="300" stroke="#B0BEC5" strokeWidth="2"/>
            
            {/* Windows - Level 1 */}
            <rect x="110" y="160" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="180" y="160" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="285" y="160" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="355" y="160" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            
            {/* Windows - Level 2 */}
            <rect x="110" y="240" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="180" y="240" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="285" y="240" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="355" y="240" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            
            {/* Windows - Level 3 */}
            <rect x="110" y="320" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="180" y="320" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="285" y="320" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            <rect x="355" y="320" width="35" height="35" fill="#FDD835" stroke="#0091D9" strokeWidth="1.5" rx="3"/>
            
            {/* Door */}
            <rect x="225" y="360" width="50" height="60" rx="5" fill="#8B6F47" stroke="#654321" strokeWidth="2"/>
            <circle cx="268" cy="390" r="3" fill="#FFD700"/>
            
            {/* Entrance Steps */}
            <line x1="210" y1="420" x2="290" y2="420" stroke="#90A4AE" strokeWidth="3"/>
            <line x1="205" y1="430" x2="295" y2="430" stroke="#90A4AE" strokeWidth="3"/>
            <line x1="200" y1="440" x2="300" y2="440" stroke="#90A4AE" strokeWidth="3"/>
            
            {/* Medical Devices - Left */}
            <g transform="translate(50, 260)">
              <rect x="0" y="0" width="45" height="50" rx="4" fill="#E3F2FD" stroke="#0091D9" strokeWidth="2"/>
              <rect x="5" y="8" width="35" height="25" fill="#4CAF50" stroke="#45a049" strokeWidth="1" rx="2"/>
              <circle cx="22.5" cy="38" r="4" fill="#0091D9"/>
              <circle cx="22.5" cy="45" r="3" fill="#BDBDBD"/>
            </g>
            
            {/* Medical Devices - Right */}
            <g transform="translate(405, 260)">
              <rect x="0" y="0" width="45" height="50" rx="4" fill="#FFE3E3" stroke="#0091D9" strokeWidth="2"/>
              <rect x="5" y="8" width="35" height="25" fill="#FF6B6B" stroke="#E63946" strokeWidth="1" rx="2"/>
              <circle cx="22.5" cy="38" r="4" fill="#0091D9"/>
              <circle cx="22.5" cy="45" r="3" fill="#BDBDBD"/>
            </g>
            
            {/* Heartbeat Pulse Line */}
            <path d="M 100 490 L 130 490 L 145 470 L 160 510 L 175 490 L 250 490 L 260 485 L 270 495 L 280 490 L 330 490" 
                  stroke="#E53935" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            
            {/* Decorative Elements */}
            <circle cx="450" cy="100" r="5" fill="#0091D9" opacity="0.4"/>
            <circle cx="40" cy="80" r="4" fill="#4CAF50" opacity="0.5"/>
            <circle cx="480" cy="320" r="4" fill="#FF6B6B" opacity="0.4"/>
            <circle cx="30" cy="450" r="3" fill="#0091D9" opacity="0.3"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;