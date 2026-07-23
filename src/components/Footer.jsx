import "../styles/Footer.css";
import Logo from "./Logo";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer" data-aos="fade-up">
      <div className="footer-container">

        <div className="footer-brand">
          <Logo light />
          <p>
            Handcrafted cakes made with love for birthdays,
            weddings, anniversaries, and every special celebration.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#cakes">Cakes</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📍 Shivamogga, Karnataka</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 hello@velvetcrumbs.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Velvet Crumbs. All Rights Reserved.
        </p>
      </div>
      <div className="social-icons">
  <FaInstagram />
  <FaFacebook />
  <FaWhatsapp />
</div>
    </footer>
  );
}

export default Footer;