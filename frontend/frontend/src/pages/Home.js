import { useEffect } from "react";
import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import FooterNav from "../components/FooterNav";
import "../styles/donateCart.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  // 🔐 AUTH CHECK (INSERTED)

  return (
    <div className="home-wrapper">
      <Header />

      <main className="container">
        {/* Hero Section */}
        <HeroSlider />

        {/* Feature Sections */}
        <section className="feature-section">
          
          {/* Feature 1 */}
          <div className="feature-row">
            <div className="feature-image">
              <img
                src="https://savioursfoundation.org/wp-content/uploads/2021/09/1_VtkWJ2QtjrSey6XqFw-u5w-2.jpeg"
                alt="Education Support"
              />
            </div>

            <div className="feature-text">
              <h2>Education Support</h2>
              <p>
                Empower India's
                Daughters When girls are educated, they empower their peers,
                families and communities! Join hands with us to empower our
                country's daughters today, so that they can help India grow
                tomorrow.
              </p>

              <button
                className="donate-btn-large"
                onClick={() => nav("/DonatePage")}
              >
                Donate Now
              </button>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="feature-row reverse">
            <div className="feature-image">
              <img
                src="https://www.narayanseva.org/wp-content/uploads/2022/10/11-help-poor-people.jpg"
                alt="Poor people Support"
              />
            </div>

            <div className="feature-text">
              <h2>Help poor and Needy in INDIA</h2>
              <p>
                Poverty is an issue that India has been dealing with for many
                years. In 2015, India was one of the 193 countries that signed
                Agenda 2030 which includes eradication of poverty in all its
                forms as one of its sustainable development goals.
              </p>
              <button
                className="donate-btn-large"
                onClick={() => nav("/DonatePage1")}
              >
                Donate Now
              </button>
            </div>
          </div>

        </section>
      </main>

      <FooterNav />
    </div>
  );
}
