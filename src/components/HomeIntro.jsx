import "./HomeIntro.css";
import Acsample from "../assets/Acsample.jpg";
import { useNavigate } from "react-router-dom";

const HomeIntro = () => {
  const navigate = useNavigate();

  return (
    <section className="home-intro">
      <div className="home-intro-container">
        
        {/* LEFT IMAGE */}
        <div className="intro-image-wrapper">
          <img src={Acsample} alt="AC Technician" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="intro-content">
          <span className="intro-label">ABOUT US</span>

          <h2 className="intro-title">
            We are AC Experts
          </h2>

          <div className="intro-line"></div>

          <p className="intro-text">
            We provide all kinds of air conditioning services, including
            maintenance, installation, and repair.
          </p>

          <p className="intro-text light">
            We are located in Madurai, and our work is to make sure that your
            air conditioner works just fine, and you feel comfortable.
          </p>

          <div className="intro-features">
            <div className="feature">
              <span className="feature-icon">📄</span>
              <div>
                <h4>Customer Satisfaction</h4>
                <p>
                   We focus on timely service, transparent pricing, and complete customer
  satisfaction in every job we do.
                </p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-icon">👷</span>
              <div>
                <h4>Professional Team</h4>
                <p>
                  Each of our experts is highly trained and familiar with the
                  latest HVAC technology.
                </p>
              </div>
            </div>
          </div>

          {/* ✅ NEW BUTTON */}
          <button
            className="intro-readmore-btn"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>

        </div>
      </div>
    </section>
  );
};

export default HomeIntro;
