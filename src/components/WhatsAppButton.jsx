import { FaWhatsapp } from "react-icons/fa";
import "../styles/WhatsAppButton.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210?text=Hi%20Velvet%20Crumbs!%20I%20would%20like%20to%20order%20a%20cake."
      className="whatsapp-btn"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppButton;