import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-content" data-aos="fade-right">
          <span className="contact-subtitle">Get In Touch</span>

          <h2 className="contact-title">
            Let's Make Your Celebration Sweeter
          </h2>

          <p className="contact-text">
            We'd love to hear from you! Whether you need a custom cake,
            have questions about our menu, or want to place an order,
            we're here to help.
          </p>

          <div className="contact-info">
            <p>📍 Shivamogga, Karnataka</p>
            <p>📞 +91 98765 43210</p>
            <p>📧 hello@velvetcrumbs.com</p>
          </div>
        </div>

        <div className="contact-form"data-aos="fade-left">
          <form>
            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;