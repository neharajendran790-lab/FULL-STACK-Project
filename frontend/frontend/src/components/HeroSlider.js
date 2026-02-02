import { useState, useEffect } from "react";
import "../styles/donateCart.css";

const images = [
  "https://www.indiaspend.com/h-upload/old_images/1500x900_342925-health-insurance1440.jpg",
  "https://www.compassion.com/multimedia/make-a-donation-children-in-togo.jpg",
  "https://www.smilefoundationindia.org/blog/wp-content/uploads/2022/11/152533069_4305230916167510_8344033647187796104_o-1.jpg"
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // ▶️ Auto slide every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval); // cleanup
  }, []);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="hero-slider">
      <button className="prev" onClick={prevImage}>
        &#10094;
      </button>

      <img src={images[current]} alt="Donation" className="slider-image" />

      <button className="next" onClick={nextImage}>
        &#10095;
      </button>
    </div>
  );
}
