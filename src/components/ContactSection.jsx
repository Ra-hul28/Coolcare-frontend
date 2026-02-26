import { useState } from "react";
import "./ContactSection.css";

const ContactSection = () => {
  const [status, setStatus] = useState(""); // "" | "sending" | "success" | "error"
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // ← CRITICAL: Stops page reload & ? in URL
    setStatus("sending");
    setMessage("Connecting to our secure server... (This may take up to 60 seconds on the first request)");

    const formData = new FormData(e.target);
    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      address: formData.get("address"),
      message: formData.get("message"),
    };

    // Add this line at the very top of your handleSubmit function to debug
    console.log("Connecting to:", import.meta.env.VITE_API_URL);

    try {
      // Updated to use the environment variable for production
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setMessage("Thank you! Your message has been sent. We'll contact you soon.");
        e.target.reset(); // Clear form
      } else {
        setStatus("error");
        setMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setMessage("Failed to connect to the server. Please check your internet or try again later.");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* LEFT */}
        <div className="contact-left">
          <span className="contact-tag">CONTACT US</span>
          <h2>
            Need AC Repair or <br />
            Installation Services in <span>Madurai?</span>
          </h2>
          <p className="contact-desc">
            Call us for urgent requests or fill out the form and we’ll get back
            to you quickly.
          </p>
          <div className="contact-info">
            <div>
              <h4>Address</h4>
              <p>59/5, kanpalayam 1st Munisalai road, Madurai-625009.</p>
            </div>
            <div>
              <h4>Hours</h4>
              <p>Monday – Sunday || 24 Hours Service.</p>
            </div>
            <div>
              <h4>Contacts</h4>
              <p>+91 6374762249</p>
              <h4>EMail</h4>
              <p>dhamotharan232@gmail.com</p>
            </div>
            <div className="contact-map">
             <iframe
                 title="Company Location"
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.193324332025!2d78.12863517315616!3d9.917851274446686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c547192f2201%3A0xb193210df92a513f!2sCool%20care%20Experts!5e0!3m2!1sen!2sin!4v1768112443636!5m2!1sen!2sin"
                 loading="lazy"
                 referrerpolicy="no-referrer-when-downgrade">
             </iframe>
            </div>
          </div>
        </div>
        {/* RIGHT */}
        <div className="contact-right">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Enter your full name*" required />
            <input type="tel" name="phone" placeholder="Enter your phone number*" required />
            <input type="email" name="email" placeholder="Enter your e-mail*" required />
            <input type="text" name="address" placeholder="Enter your address*" required />
            <textarea name="message" placeholder="Type your message" rows="4" required></textarea>

            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send"}
            </button>

            {status === "success" && <p style={{ color: "green", marginTop: "15px" }}>{message}</p>}
            {status === "error" && <p style={{ color: "red", marginTop: "15px" }}>{message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;