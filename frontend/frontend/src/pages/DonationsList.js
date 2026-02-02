import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ ADDED
import axios from "axios";
import "../styles/DonationList.css";

export default function DonationsList() {
  const [donations, setDonations] = useState([]);
  const navigate = useNavigate();                 // ✅ ADDED

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/donations");
      setDonations(res.data);
    } catch (err) {
      console.error("Error fetching donations", err);
    }
  };

  return (
    <div className="donations-page">
  <h2>Donation History</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Amount (₹)</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {donations.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No donations found
              </td>
            </tr>
          ) : (
            donations.map((donation) => (
              <tr key={donation._id}>
                <td>{donation.name}</td>
                <td>{donation.email}</td>
                <td>{donation.phone}</td>
                <td>{donation.amount}</td>
                <td className="status">{donation.status}</td>
                <td>
                  {new Date(donation.createdAt).toLocaleString()}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
       <div className="back-btn-wrapper">
    <button
      className="back-btn"
      onClick={() => navigate("/home")}
    >
       Back to Home
    </button>
    </div>
    </div>
 
  );
}
