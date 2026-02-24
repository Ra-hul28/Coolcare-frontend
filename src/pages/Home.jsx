import HomeBanner from "../components/HomeBanner";
import HomeIntro from "../components/HomeIntro";
import HomeBrands from "../components/HomeBrands";
import ServicesCarousel from "../components/ServicesCarousel";
import Testimonials from "../components/Testimonials";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Services from "../components/Services"
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <HomeBanner />
      <HomeIntro />
      <ServicesCarousel/>
      <Services />
      <HomeBrands />
      {/* Target for Reviews link */}
      <section id="testimonials">
        <Testimonials />
      </section>
      {/* Target for Contact link */}
      <section id="contact">
        <ContactSection />
      </section>
      <Footer />
    </div>
  );
};
export default Home;

