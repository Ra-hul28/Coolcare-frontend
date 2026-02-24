import "./Testimonials.css";
import { useRef } from "react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";
import img8 from "../assets/img8.png";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.jpg";

const testimonials = [
  {
    name: "Arun Kumar A",
    image: img1,
    text: "We contacted him for AC service in our computer training lab because water was leaking from the indoor unit and affecting the systems. He inspected the drainage line, cleaned the indoor unit thoroughly, and cleared the blockage causing the leakage. After servicing, the leakage stopped completely and the AC is cooling properly. His work was careful, clean, and completed on time. Reliable service.",
    date: "January 10, 2026",
  },
  {
    name: "Ashwanth vignesh raj",
    image: img2,
    text: "We arranged AC installation service in our textile shop godown. He inspected the space, fixed the indoor and outdoor units securely, and completed the piping and wiring work neatly. He ensured proper airflow and tested the AC after installation. The installation was done professionally and on time without any issues. Satisfied with the service.",
    date: "January 09 , 2026",
  },
  {
    name: "ROHITH PONRAJ",
    image: img3,
    text: "We needed AC uninstallation service due to house shifting. He arrived on time, safely removed both indoor and outdoor units, and sealed everything properly to avoid damage. The work was done carefully without any gas loss. Very smooth and tension-free uninstallation service. Good technician.",
    date: "January 06 , 2026",
  },
   {
    name: "M.Vigneshwaran",
    image: img4,
    text: "We booked his service for our home office AC and RO water purifier. The AC had frequent auto cut-off problems and the RO water taste had changed. He checked the electrical connections of the AC, serviced the unit thoroughly, and replaced the necessary RO filters. After servicing, the AC is stable and RO water quality has improved. Good technical knowledge and clear explanation.",
    date: "January 04 , 2026",
  },
   {
    name: "Sandhiya L.n",
    image: img5,
    text: "The AC uninstallation was done in a very professional and organized manner. The technicians arrived on time and first checked the unit properly before starting the work. They safely recovered and closed the gas, then carefully removed both the indoor and outdoor units without causing any damage to the wall, wiring, or surroundings. All pipes and cables were handled neatly, and the place was left clean after the work. They also explained answered all our questions patiently. Overall, the service was smooth, safe, and completely satisfactory.",
    date: "January 03 , 2026",
  },
  {
    name: "Lokesh Loki",
    image: img6,
    text: "We contacted him for AC servicing in our guest bedroom because the AC was giving very weak cooling and the room was taking a long time to become comfortable. He checked the unit properly, cleaned the filters and indoor coils, and adjusted the airflow settings. After servicing, the cooling improved significantly and the AC is working smoothly. He was punctual, explained the issue clearly, and completed the work neatly. Overall, a reliable home AC service.",
    date: "December 30 , 2025",
  },
  {
    name: "Dharshini N",
    image: img7,
    text: "We called him for AC servicing in our gym because the AC was not handling continuous usage and the cooling dropped during peak hours. There was also excess water dripping from the indoor unit. He inspected the drainage system, cleaned the filters and coils, corrected the water leakage issue, and optimized airflow. After the service, the cooling is consistent even during crowded hours. Very practical and efficient service. Good technician.",
    date: "December 27 , 2025",
  },
    {
    name: "Dharani",
    image: img8,
    text: "Our showroom AC had frequent power tripping and sudden shutdown issues during peak business hours. We contacted him for servicing, and he diagnosed the problem as electrical connection and capacitor-related faults. He repaired the issue, cleaned the unit, and tested the AC under full load conditions. Since the service, the AC has been working smoothly without interruptions, even during busy hours. His technical knowledge, clear explanation, and professional approach were impressive. Good value for money and dependable service.",
    date: "December 25 , 2025",
  },
    {
    name: "Karthi Karthi",
    image: img9,
    text: "We hired his AC service for our college laboratory block where multiple AC units were not cooling properly. He arrived on time, identified the issues quickly, and did thorough cleaning and maintenance. He explained the problem clearly and completed the work neatly without disturbing college hours. Cooling performance has improved a lot after the service. Highly satisfied with his work.",
    date: "December 24 , 2025",
  },
    {
    name: "Atchaya Madhaven",
    image: img10,
    text: "Our refrigerator had not been cooling properly for a long time and was making unusual noises, which had been a persistent concern for us. We reached out to the Cool Care Experts team, and from the start, their response was prompt and professional. The technicians conducted a thorough inspection of the appliance, carefully examined all components, and diagnosed the underlying issues accurately. They approached the repair systematically, ensuring that every step was carried out with care and attention to detail. Throughout the process, they maintained cleanliness and handled the refrigerator with care, which we really appreciated. After the repair, the refrigerator is now functioning efficiently and cooling consistently without any noise or problems. The technicians also took the time to explain the work done and provided useful tips for maintenance. Overall, the service provided by Cool Care Experts was highly professional, well-coordinated, and gave us complete peace of mind. We are very satisfied with the outcome and the smooth experience.",
    date: "December 22 , 2025",
  },
];

export default function Testimonials() {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -600, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 600, behavior: "smooth" });
  };

  return (
    <section className="testimonials-section">
      <span className="testimonials-label">TESTIMONIALS</span>
      <h2 className="testimonials-title">A Service They Trust</h2>
      <p className="testimonials-subtitle">
        Thank you for your testimonials! They are the highest praise of our job!
      </p>

      <div className="testimonials-wrapper">
        <button className="testimonials-arrow left" onClick={scrollLeft}>
          &#10094;
        </button>

        <div className="testimonials-slider" ref={sliderRef}>
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="avatar">
                <img src={item.image} alt={item.name} />
              </div>
              <h3>{item.name}</h3>
              <p className="quote">“{item.text}”</p>
              <span className="date">{item.date}</span>
            </div>
          ))}
        </div>

        <button className="testimonials-arrow right" onClick={scrollRight}>
          &#10095;
        </button>
      </div>
    </section>
  );
}

