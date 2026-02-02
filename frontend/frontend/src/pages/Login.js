 
 import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password)
      return setError("All fields are required");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      alert(res.data.message);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");

    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };
return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="logo-section">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSktI9HMYrBp9r5QWansnepTOz_qZjghNjt8w&s"
            alt="Charity Logo"
            className="logo"
          />
          <h1>DONATE CART</h1>
        </div>
        <p>Making the world a better place, one donation at a time.</p>
      </div>

      <div className="auth-right">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit" className="auth-btn">
            LOGIN
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}
