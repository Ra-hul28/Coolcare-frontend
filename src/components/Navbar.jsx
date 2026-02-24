import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/CCE-Logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollLink = (e, targetId) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  const goHome = () => {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goAbout = () => {
    navigate("/about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goServiceDetail = (slug) => {
    navigate(`/services/${slug}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="navbar-container-outer" style={{ width: "100%", padding: "10px" }}>
      <div
        className="navbar-card-wrapper"
        style={{
          width: "100%",
          background: "#ffffff",
          borderRadius: "26px",
          border: "1px solid #e5e7eb",
          boxShadow: `
            0 6px 12px rgba(0,0,0,0.06),
            0 0 18px rgba(56,189,248,0.35)
          `,
        }}
      >
        <nav className="navbar navbar-expand-lg w-100">
          <div className="container-fluid px-2 px-md-5">

            {/* LOGO */}
            <div
              className="navbar-brand d-flex align-items-center"
              style={{ cursor: "pointer", flex: "1" }}
              onClick={goHome}
            >
              <img
                src={logo}
                alt="CCE Logo"
                className="navbar-logo"
              />
            </div>

            {/* TOGGLER */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* MENU */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto gap-lg-4">
                <li className="nav-item">
                  <span className="nav-link" onClick={goHome} style={{ cursor: "pointer" }}>
                    Home
                  </span>
                </li>
                <li className="nav-item">
                  <span className="nav-link" onClick={goAbout} style={{ cursor: "pointer" }}>
                    About
                  </span>
                </li>
                <li className="nav-item dropdown">
                  <span className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown">
                    Service
                  </span>
                  <ul className="dropdown-menu shadow-sm border-0 mt-2">
                    <li><span className="dropdown-item" onClick={() => goServiceDetail("ac")} style={{ cursor: "pointer" }}>AC Service</span></li>
                    <li><span className="dropdown-item" onClick={() => goServiceDetail("washing-machine")} style={{ cursor: "pointer" }}>Washing Machine</span></li>
                    <li><span className="dropdown-item" onClick={() => goServiceDetail("fridge")} style={{ cursor: "pointer" }}>Fridge</span></li>
                    <li><span className="dropdown-item" onClick={() => goServiceDetail("cctv")} style={{ cursor: "pointer" }}>CCTV Camera</span></li>
                    <li><span className="dropdown-item" onClick={() => goServiceDetail("ro-purifier")} style={{ cursor: "pointer" }}>RO Purifier</span></li>
                  </ul>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#testimonials" onClick={(e) => handleScrollLink(e, "testimonials")} style={{ cursor: "pointer" }}>
                    Review
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact" onClick={(e) => handleScrollLink(e, "contact")} style={{ cursor: "pointer" }}>
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
