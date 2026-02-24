import "./HomeBanner.css";
import OurservicesAC from "../assets/OurservicesAC.jpg";

const HomeBanner = () => {
  // Scrolls to the Our Services section
  const scrollToServices = () => {
    document
      .getElementById("services")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // Scrolls to the Contact Form section
  const scrollToContact = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="home-banner">
      <img src={OurservicesAC} alt="Home Banner" />

      <div className="banner-cta">
        {/* UPDATED: Added onClick to scroll to contact */}
        <button className="btn-primary" onClick={scrollToContact}>
          Book an Appointment
        </button>

        {/* UPDATED: Added onClick to scroll to services */}
        <button className="btn-outline" onClick={scrollToServices}>
          Our Services
        </button>
      </div>
    </section>
  );
};

export default HomeBanner;

