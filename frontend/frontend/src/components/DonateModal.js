import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Donate.css";
import "../styles/Donate1.css";

export default function DonateModal({ close }) {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const presetAmounts = [10000, 7000, 5000, 3000, 2000, 1000];

  const handleDonate = async () => {
    if (!amount || !name || !email || !phone) {
      alert("Please fill all details");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/donations", // ✅ FIXED URL
        { amount, name, email, phone }
      );

      alert(res.data.message || "Donation successful");

      navigate("/receipt", {
        state: { amount, name, email, phone },
      });

    } catch (err) {
      console.error(err);
      alert("Donation failed");
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal">
        <span className="close" onClick={close}>×</span>

        <h3>Donate</h3>

        <div className="amounts">
          {presetAmounts.map((amt) => (
            <button
              key={amt}
              className={amount === amt ? "active" : ""}
              onClick={() => setAmount(amt)}
            >
              ₹{amt}
            </button>
          ))}
        </div>

        <input
          type="number"
          placeholder="Enter other amount"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button className="donate-btn" onClick={handleDonate}>
          Donate
        </button>
      </div>
    </div>
  );
}
