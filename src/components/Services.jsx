import "./Services.css";

const servicesData = [
  {
    title: "AC",
    icon: "❄️",
    items: [
      "AC general service",
      "AC jet pump service",
      "AC deep clean service",
      "AC water leakage",
      "AC installation",
      "AC uninstallation",
      "AC gas top-up",
      "AC gas leakage",
      "AC indoor & outdoor PCB board service",
    ],
  },
  {
    title: "Cassette AC",
    icon: "🌀",
    items: [
      "Cassette AC general service",
      "Cassette AC jet pump service",
      "Cassette AC water leakage service",
      "Cassette AC gas top-up",
      "Cassette AC gas leakage",
      "Cassette AC installation",
      "Cassette AC board service",
    ],
  },
  {
    title: "Ductable AC",
    icon: "🏭",
    items: [
      "Ductable AC general service",
      "Ductable AC jet pump service",
      "Ductable AC water leakage service",
      "Ductable AC gas top-up",
      "Ductable AC gas leakage",
      "Ductable AC installation",
      "Ductable AC board service",
    ],
  },
  {
    title: "Fridge",
    icon: "🧊",
    items: [
      "Fridge water leakage",
      "Fridge short circuit complete",
      "Fridge duct cleaning service",
      "Fridge board service",
      "Fridge gas leakage service",
    ],
  },
  {
    title: "Washing Machine",
    icon: "🧺",
    items: [
      "Jet pump service",
      "Inlet water complaint",
      "Deep clean service",
      "Drain complaint",
      "Vibration complaint",
      "Board complaint",
    ],
  },
  {
    title: "RO Purifier",
    icon: "💧",
    items: [
      "Purifier installation",
      "Purifier general service",
      "Purifier membrane service",
      "Purifier outside filter service",
      "Purifier motor service",
    ],
  },
];

const Services = () => {
  return (
    <section className="services-section" id="services">
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div
            className="service-card"
            key={index}
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>

            <ul className="service-list">
              {service.items.map((item, i) => (
                <li key={i}>
                  <span className="dot" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
