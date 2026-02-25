import { Link } from "react-router-dom";
import "./HomeBrands.css";

import Bluestar from "../assets/brands/Bluestar.jpg";
import Carrier from "../assets/brands/Carrier.jpg";
import Daikin from "../assets/brands/Daikin.jpg";
import Godrej from "../assets/brands/Godrej.jpg";
import Haier from "../assets/brands/Haier.jpg";
import Hitachi from "../assets/brands/Hitachi.jpg";
import LG from "../assets/brands/logolg.jpg";
import Lloyd from "../assets/brands/Lloyd.jpg";
import mitsubishi from "../assets/brands/mitsubishi.jpg";
import Panasonic from "../assets/brands/Panasonic.jpg";
import Samsung from "../assets/brands/Samsung.jpg";
import Toshiba from "../assets/brands/Toshiba.jpg";

const brands = [
  Bluestar,
  Carrier,
  Daikin,
  Godrej,
  Haier,
  Hitachi,
  LG,
  Lloyd,
  mitsubishi,
  Panasonic,
  Samsung,
  Toshiba,
];

const HomeBrands = () => {
  return (
    <section className="brands-section">
      <p className="brands-top">Precision Cooling with Proven Brands</p>
      <h2 className="brands-title">Our Brands</h2>
      <p className="brands-sub">Best AC service Dealer in Madurai</p>
      <div className="brands-divider"></div>

      <div className="brands-grid">
        {brands.map((logo, index) => (
          /* Link removed - now just a static card */
          <div className="brand-card" key={index}>
            <img src={logo} alt="AC Brand" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeBrands;
