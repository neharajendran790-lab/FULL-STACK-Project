export default function CampaignCard({ c }) {
  return (
    <div className="card">
      <img src={c.image} />
      <h3>{c.title}</h3>
      <p>₹{c.collectedAmount} raised</p>
      <a href={`/donate/${c._id}`}>Donate</a>
    </div>
  );
}
