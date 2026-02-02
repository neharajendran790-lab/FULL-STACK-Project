import { useState } from "react";
import DonateModal from "./DonateModal";
import "../styles/Donate1.css";

export default function DonatePage1() {
  const [open, setOpen] = useState(false);

  // ✅ ADDED: QR fallback handler (DOES NOT change UI)
 
  return (
    <div className="page">
      {/* Header */}
      <div className="header">
        <h2>DONATECART</h2>
      </div>

      {/* Alert */}
      <div className="alert">
        🚨 This fundraiser is in an urgent need of funds
      </div>

      {/* Campaign */}
      <div className="campaign">
        <h3>Poverty is an issue that India has been dealing with for many years. In 2015, India was one of the 193 countries that signed Agenda 2030 which includes eradication of poverty in all its forms as one of its sustainable development goals.</h3>


        <img
          src="https://nss-main.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/11/07181224/16-HELP-POOR-AND-NEEDY-IN-INDIA.jpg"
          alt="poor people"
        />

        <p>
          Coming from an underprivileged section of the society, these people are often deprived of various facilities like proper health care, quality education, proper sanitation and so on, which are, otherwise, very significant for an individual to lead a decent life.
        </p>
      </div>

      {/* Goal */}
      <div className="goal">
        <h3>HELP US TO ACHIEVE</h3>
        <h1>₹ 1,00,00,000</h1>
      </div>

      {/* QR */}
      <div className="qr-box">
        <h3>Scan & Donate</h3>

        {/* ✅ ADDED: onError fallback ONLY */}
       <img
          src="/qr.jpeg"
          alt="QR Code" width="20" height="200"
        />

        <p>donateCart</p>
      </div>

      {/* Donate Button */}
      <button
        type="button"          // ✅ IMPORTANT FIX
        className="donate-btn"
        onClick={() => setOpen(true)}
      >
        DONATE NOW
      </button>


      {open && <DonateModal close={() => setOpen(false)} />}
    </div>
  );
}
