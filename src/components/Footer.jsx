import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h3>❄️ Coolcare</h3>
          <p>
            Reliable air conditioning services including installation,
            maintenance, and emergency repairs. Serving you with fast, 
            professional service every time.
          </p>
        </div>

        {/* LINKS */}
        <div className="footer-links">

          {/* NAVIGATION */}
          <div>
            <h4>Navigation</h4>
            <a href="/about">About Us</a>
            <a href="/#services">Our Services</a>
            <a href="/#contact">Contact</a>
            <a href="/#review">Reviews</a>
          </div>

          {/* SERVICES */}
          <div>
            <h4>Services</h4>
            <span>AC Installation</span>
            <span>AC Repair</span>
            <span>Gas Refill</span>
            <span>Annual Maintenance</span>
          </div>

          {/* TIPS & GUIDES */}
          <div>
            <h4>Tips & Guides</h4>
            <span>AC Maintenance Tips</span>
            <span>Energy Saving Guide</span>
            <span>Common AC Problems</span>
          </div>

          {/* CONTACT & SOCIAL */}
          <div>
            <h4>Contact & Social</h4>
            <a href="tel:+916374762249">Call Us</a>
            <a href="mailto:info@coolcare.com">Email Us</a>
            <a href="https://www.instagram.com/cool_care_expert_?igsh=eXdpbjFsd2FwYmV2" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/share/1PVGhUxgoC/" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()}{" "}
        <a
          href="https://react-portfolio-tau.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Rahul
        </a>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
