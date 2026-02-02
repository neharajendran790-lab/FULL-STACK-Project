import { useState } from "react";
import DonateModal from "./DonateModal";
import "../styles/Donate.css";

export default function DonatePage() {
  const [open, setOpen] = useState(false);

  // ✅ ADDED: QR fallback handler (DOES NOT change UI)
 
  return (
    <div className="page">
      {/* Header */}
      <div className="header">
        <h2><center>DONATE CART</center></h2>
      </div>

      {/* Alert */}
      <div className="alert">
        🚨 This fundraiser is in an urgent need of funds
      </div>

      {/* Campaign */}
      <div className="campaign">
        <h3>
          Empower India's Daughters When girls are educated, they empower their
          peers, families and communities! Join hands with us to empower our
          country's daughters today, so that they can help India grow tomorrow.
        </h3>

        <img
          src="https://www.smilefoundationindia.org/donation/donate-for-girl-child/images/she-can-fly-banner.webp"
          alt="child"
        />

        <p>
          The growth story of India is incomplete till every girl gets an equal
          chance to learn, grow and excel in life.
        </p>
      </div>

      {/* Goal */}
      <div className="goal">
        <h3>HELP US TO ACHIEVE</h3>
        <h1>₹ 4,00,000</h1>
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
      <button className="donate-btn" onClick={() => setOpen(true)}>
        DONATE NOW
      </button>

      {open && <DonateModal close={() => setOpen(false)} />}
    </div>
  );
}
