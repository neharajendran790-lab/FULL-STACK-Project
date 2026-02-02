import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Receipt.css";

export default function Receipt() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <h2 style={{ textAlign: "center" }}>No receipt data found</h2>;
  }

  const { amount, name, email, phone } = state;

  return (
    <div className="receipt-container">
      <div className="receipt-card">
        <h2>Donation Receipt</h2>
        <p className="success">✔ Payment Successful</p>

        <div className="receipt-amount">₹ {amount}</div>

        <div className="receipt-details">
          <p><span>Name:</span> {name}</p>
          <p><span>Email:</span> {email}</p>
          <p><span>Phone:</span> {phone}</p>
          <p><span>Status:</span> Completed</p>
        </div>

        <button className="receipt-btn" onClick={() => navigate("/donations")}>
          Donation List
        </button>
      </div>
    </div>
  );
}
