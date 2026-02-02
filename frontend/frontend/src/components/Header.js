import { useNavigate } from "react-router-dom"; import "./Header.css";
export default function Header() {
  const navigate = useNavigate();

  return (
    <div className="topbar">
      {/* Logo on left */}
      <div className="logo" onClick={() => navigate("/")}>
        donateCart
      </div>

      {/* Buttons on right */}
      <div className="nav-buttons">
         <button
          className="donor-btn"
          onClick={() => navigate("/donations")}
        >
         Donors
        </button>
        <button
          className="signin-btn"
          onClick={() => navigate("/Login")}
        >
          Sign In
        </button>

        <button
          className="signup-btn"
          onClick={() => navigate("/Signup")}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
