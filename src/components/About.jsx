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
                 For years, Cool Care Experts has been helping homeowners and businesses keep their essential systems running without interruption. From air conditioners that stop cooling on the hottest days to unexpected plumbing leaks and electrical issues, our experienced technicians provide practical solutions that customers can rely on.

We believe professional service isn't just about fixing a problem—it's about arriving on time, identifying the real cause, explaining the solution clearly, and completing every job with attention to detail. That's why every service call is handled by skilled technicians using the right tools and proven repair methods.

Our expertise includes AC repair, AC installation, AC maintenance, plumbing services, electrical works, motor repairs, and home maintenance solutions for residential and commercial properties. Whether it's routine servicing or an urgent repair, we focus on delivering long-lasting results instead of temporary fixes.

Over the years, we've earned the trust of customers through honest pricing, transparent communication, quality workmanship, and dependable after-service support. Our goal is simple—to make home and business maintenance stress-free by providing reliable service whenever you need it.

When you choose Cool Care Experts, you're choosing a team that values quality, customer satisfaction, and professional service above everything else.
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
