import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-content" data-aos="fade-right">
          <span className="about-subtitle">About Velvet Crumbs</span>

          <h2 className="about-title">
            Every Cake is Baked with Love & Creativity
          </h2>

          <p className="about-text">
            At Velvet Crumbs, every cake is handcrafted using premium
            ingredients and designed to make your celebrations truly
            unforgettable. From birthdays and anniversaries to weddings and
            special occasions, we believe every slice should taste as beautiful
            as it looks.
          </p>

          <p className="about-text">
            Our passion is creating elegant desserts that combine delicious
            flavors with artistic designs, making every celebration sweeter.
          </p>

          <button className="about-btn">
            Learn More
          </button>
        </div>

        <div className="about-image" data-aos="fade-left">
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
            alt="Beautiful Cake"
          />
        </div>

      </div>
    </section>
  );
}

export default About;