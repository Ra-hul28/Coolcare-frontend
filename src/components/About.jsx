import { useNavigate } from "react-router-dom"; // Add this import
import "./About.css";
import Aboutusbannerimg from '../assets/Aboutusbannerimg.jpg'
import Aboutusimg from "../assets/Aboutusimg.jpg"
import Howweworkimg from "../assets/Howweworkimg.jpg"
import Footer from "../components/Footer";

const About = () => {
  const navigate = useNavigate();

  // Professional Update: Navigate to Contact Form instead of WhatsApp
  const handleBookNow = () => {
    navigate("/"); // Go to home
    setTimeout(() => {
      const element = document.getElementById("contact");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div className="about-page-wrapper">
      {/* 1. HERO BANNER */}
      <section className="about-hero-section">
        <div className="hero-img-container">
          <img src={Aboutusbannerimg} alt="CoolCare Banner" className="hero-main-img" />
          <div className="hero-overlay-box">
            <h1>About Us</h1>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="section-padding">
        <div className="container">
          <div className="modern-about-card">
            <div className="card-image-side">
              <img src={Aboutusimg} alt="Technician" />
            </div>
            <div className="card-text-side">
              <span className="badge-text">WHO WE ARE</span>
              <h2>Trusted Service Provider</h2>
              <p>
                Cool Care Experts is a leading AC service and AC repair company in Madurai, trusted for fast response, expert technicians, and affordable pricing. We specialize mainly in AC repair, AC installation, AC gas filling, AC maintenance, inverter AC service, split AC service, window AC service, compressor repair, and complete cooling solutions for homes, offices, and commercial spaces. When customers search for “AC service near me” or “Best AC repair in Madurai,” we aim to be the first and most reliable choice with same-day service, genuine spare parts, and long-lasting performance.
Along with AC services as our core focus, we also provide washing machine repair, refrigerator (fridge) service, CCTV camera installation, and Aqua (RO) water purifier service, making us a complete home service solution. Our mission is to become the No.1 AC service provider in Madurai through quality workmanship, transparent pricing, strong customer reviews, and 100% satisfaction — delivering dependable service every time you call.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS SECTION - Structure Unchanged */}
      <section className="stats-background">
        <div className="container">
          <div className="responsive-stats-grid">
            <div className="stat-box">
              <div className="stat-icon">👥</div> {/* Added only an icon */}
              <h3>4845+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">❄️</div>
              <h3>1500+</h3>
              <p>AC Installed</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">🔧</div>
              <h3>1200+</h3>
              <p>AC Repaired</p>
            </div>
            <div className="stat-box">
              <div className="stat-icon">👨‍🔧</div>
              <h3>50+</h3>
              <p>Specialists</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK */}
      <section className="section-padding">
        <div className="container">
          <div className="modern-about-card reverse-mobile">
            <div className="card-text-side">
              <span className="badge-text">OUR PROCESS</span>
              <h2>How We Work</h2>
              
              <div className="process-list">
                <div className="process-step">
                  <div className="step-num">01</div>
                  <div className="step-content">
                    <p><strong>We Book:</strong> Appointment via call.</p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-num">02</div>
                  <div className="step-content">
                    <p><strong>Diagnose:</strong> Site visit & transparent quote provided by our expert team.</p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-num">03</div>
                  <div className="step-content">
                    <p><strong>Satisfaction:</strong> Efficient repair & long-term cooling comfort for your home.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-image-side">
              <img src={Howweworkimg} alt="Our Work Process" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA BAR */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-flex-box">
            <h3>We're here for you 7 days a week</h3>
            <button className="cta-white-btn" onClick={handleBookNow}>
              Book Now
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;