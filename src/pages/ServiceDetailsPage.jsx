import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom"; // Added useNavigate
import { servicesData } from "../data/servicesData";
import Footer from "../components/Footer";
import "./ServiceDetailsPage.css";

const ServiceDetailsPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate(); // Hook for navigation

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) return <div className="not-found">Service not found</div>;

  // UPDATED: Smooth scroll to Contact Form on Home Page
  const handleBookNow = () => {
    navigate("/"); // Navigate to Home Page first
    setTimeout(() => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100); // Small delay to allow home page to mount
  };

  return (
    <div className="service-details-page">
      {/* 1. HERO SECTION */}
      <section className="detail-hero">
        <img src={service.banner} alt={service.title} />
        <div className="detail-hero-overlay">
          <h1>{service.title}</h1>
          <p>Expert Maintenance & Repair Services in Madurai</p>
        </div>
      </section>

      {/* 2. TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-item"><span>🛡️</span> 30-Day Warranty</div>
        <div className="trust-item"><span>👨‍🔧</span> Certified Techs</div>
        <div className="trust-item"><span>⚡</span> 60-Min Response</div>
        <div className="trust-item"><span>💰</span> Upfront Pricing</div>
      </div>

      {/* 3. MAIN CONTENT GRID */}
      <div className="details-layout-wrapper">
        <div className="container-custom main-flex-container">
          
          {/* STICKY SIDEBAR */}
          <aside className="details-sidebar">
            <h3>Our Categories</h3>
            <nav className="sidebar-nav">
              {servicesData.map((item) => (
                <Link 
                  key={item.slug} 
                  to={`/services/${item.slug}`} 
                  className={slug === item.slug ? "active-link" : ""}
                >
                  {item.title}
                </Link>
              ))}
            </nav>

            {/* UPDATED: Direct Support Button with tel: protocol */}
            <div className="sidebar-contact modern-support-card">
              <h4>Direct Support</h4>
              <p>Speak to our expert now</p>
              <a href="tel:+919999999999" className="call-btn-main">
                +91 6374762249
              </a>
            </div>
          </aside>

          {/* SERVICE ROWS */}
          <main className="details-main-content">
            <h2 className="content-title">Why choose our {service.title}?</h2>
            
            <div className="sub-services-list">
              {service.subServices.map((sub, index) => (
                <div className="service-row-card" key={index}>
                  <div className="row-info">
                    <div className="title-price-flex">
                      <h3>{sub.name}</h3>
                    </div>
                    <p className="detailed-desc">{sub.desc}</p>
                    
                    {/* Checklist for heavy units */}
                    {(sub.name.includes("Cassette") || sub.name.includes("Ductable")) && (
                      <div className="tech-checklist">
                        <p><strong>Package Includes:</strong></p>
                        <div className="checklist-grid">
                          <span>✔ Jet Pump Wash</span>
                          <span>✔ Water Leakage Repair</span>
                          <span>✔ Gas Top-up & Leakage</span>
                          <span>✔ Board/PCB Service</span>
                          <span>✔ Full Installation</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="row-image-box">
                    <img src={sub.image} alt={sub.name} />
                  </div>

                  <div className="row-action-box">
                    <button className="book-btn-pill" onClick={handleBookNow}>
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ServiceDetailsPage;