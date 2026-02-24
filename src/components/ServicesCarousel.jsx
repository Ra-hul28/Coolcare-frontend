import "./ServicesCarousel.css";
import { useRef } from "react";
import { Link } from "react-router-dom";
import AcTechnician2 from "../assets/AcTechnician2.jpg";
import OurservicesWashingMachine from "../assets/OurservicesWashingMachine.jpg";
import Ourservicesfridge from "../assets/Ourservicesfridge.jpg";
import OurservicesRO from "../assets/OurservicesRO.jpg";
import OurservicesCCTVCamera from "../assets/OurservicesCCTVCamera.jpg";

const services = [
  {
    title: "Air Conditioner",
    desc: "Complete AC installation, repair and maintenance services.",
    image: AcTechnician2,
    slug: "ac",
  },
  {
    title: "Washing Machine",
    desc: "Expert repair and servicing for all washing machine brands.",
    image: OurservicesWashingMachine,
    slug: "washing-machine",
  },
  {
    title: "Refrigerator",
    desc: "Reliable fridge repair services for cooling issues.",
    image: Ourservicesfridge,
    slug: "fridge",
  },
  {
    title: "RO Purifier",
    desc: "RO installation, filter change and servicing solutions.",
    image: OurservicesRO,
    slug: "ro-purifier",
  },
  {
    title: "CCTV Camera",
    desc: "CCTV installation and troubleshooting for homes & offices.",
    image: OurservicesCCTVCamera,
    slug: "cctv",
  },
];

export default function ServicesCarousel() {
  const sliderRef = useRef(null);

  // Dynamic scroll based on 85% of the viewport width for mobile accuracy
  const scrollLeft = () => {
    const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 350;
    sliderRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollRight = () => {
    const scrollAmount = window.innerWidth < 768 ? window.innerWidth * 0.85 : 350;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section className="services-carousel-section">
      <h2 className="services-title">Our Services</h2>
      <p className="services-subtitle">
        Professional solutions for all your home appliance needs.
      </p>

      <div className="carousel-wrapper">
        <button className="arrow left" onClick={scrollLeft}>
          &#10094;
        </button>

        <div className="services-carousel" ref={sliderRef}>
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.image} alt={service.title} />

              <div className="service-card-content">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>

              <Link to={`/services/${service.slug}`} className="learn-more">
                Learn More →
              </Link>
            </div>
          ))}
        </div>

        <button className="arrow right" onClick={scrollRight}>
          &#10095;
        </button>
      </div>
    </section>
  );
}
