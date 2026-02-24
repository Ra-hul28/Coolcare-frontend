import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import ServiceDetailsPage from "./pages/ServiceDetailsPage";
import ContactSection from "./components/ContactSection.jsx";
import Testimonials from "./components/Testimonials.jsx";


function App() {
  return (
    <>
      <Navbar />   {/* ✅ ONE TIME ONLY */}
      <WhatsAppButton />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/#contact" element={<ContactSection/>} />
        <Route path="/#review" element={<Testimonials/>} />
        <Route path="/services/:slug" element={<ServiceDetailsPage />} />
      </Routes>
    </>
  );
}

export default App;

