import "../styles/FeaturedCakes.css";
import CakeCard from "./CakeCard";

import ChocolateCake from "../assets/cakes/chocolate-cake.jpg";
import RedVelvet from "../assets/cakes/red-velvet.jpg";
import StrawberryCake from "../assets/cakes/strawberry-cake.jpg";

function FeaturedCakes() {
  return (
    <section className="featured-cakes" id="cakes">
      {/* Section Heading */}
      <div className="section-header" data-aos="fade-up">
        <span>OUR SPECIALS</span>
        <h2>Featured Cakes</h2>
        <p>
          Handcrafted with love, premium ingredients, and designed to make every
          celebration unforgettable.
        </p>
      </div>

      {/* Cake Cards */}
      <div className="cakes-grid">
        <div data-aos="zoom-in" data-aos-delay="100">
          <CakeCard
            image={ChocolateCake}
            title="Chocolate Truffle"
            description="Rich chocolate sponge layered with silky ganache."
            price="₹799"
          />
        </div>

        <div data-aos="zoom-in" data-aos-delay="200">
          <CakeCard
            image={RedVelvet}
            title="Red Velvet"
            description="Classic red velvet with smooth cream cheese frosting."
            price="₹899"
          />
        </div>

        <div data-aos="zoom-in" data-aos-delay="300">
          <CakeCard
            image={StrawberryCake}
            title="Strawberry Delight"
            description="Fresh strawberries with light whipped cream."
            price="₹849"
          />
        </div>
      </div>
    </section>
  );
}

export default FeaturedCakes;