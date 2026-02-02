import "./DonateModal.css";

export default function DonateModal({ close }) {

  const handlePayment = () => {
    const options = {
      key: "rzp_test_XXXXXXXXXXXXXXXX", // 🔴 Replace with your Razorpay Key
      amount: 50000, // Amount in paise (₹500)
      currency: "INR",
      name: "DonateCart",
      description: "Donation for Girl Child Education",
      image: "/logo.png",
      handler: function (response) {
        alert("Payment Successful!");
        alert("Payment ID: " + response.razorpay_payment_id);
        close();
      },
      prefill: {
        name: "Donor",
        email: "donor@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#0a7cff",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Donate Now</h2>
        <p>Your contribution helps educate a girl child ❤️</p>

        <button className="pay-btn" onClick={handlePayment}>
          Pay via UPI / Card
        </button>

        <button className="close-btn" onClick={close}>
          Cancel
        </button>
      </div>
    </div>
  );
}
