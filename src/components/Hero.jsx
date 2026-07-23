import "../styles/Hero.css";
import HeroCake from "../assets/cakes/chocolate-cake.jpg";

const Hero = () => {
  return (
    <section className="hero" aria-label="Welcome to Velvet Crumbs">
      <div className="hero-container">

        <div className="hero-content" data-aos="fade-right">
          <span className="hero-tagline">✨ Handcrafted Bakery</span>

          <h1 className="hero-title">
            Freshly Baked Happiness for Every Celebration
          </h1>

          <p className="hero-description">
            Delicious handcrafted cakes for birthdays, weddings, anniversaries, and every special moment.
          </p>

          <div className="hero-actions">
            <a href="#order" className="btn btn-primary">
              Order Now
            </a>

            <a href="#cakes" className="btn btn-secondary">
              Explore Cakes
            </a>
          </div>

          <div className="hero-features">
            <span className="feature-badge">🎂 Freshly Baked</span>
            <span className="feature-badge">🚚 Same-Day Delivery</span>
            <span className="feature-badge">⭐ 5-Star Rated</span>
            <span className="feature-badge">💝 Custom Cakes</span>
          </div>
        </div>

        <div className="hero-image-wrapper" data-aos="fade-left">
          <img
            className="hero-image"
            src={HeroCake}
            alt="Chocolate Cake"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;