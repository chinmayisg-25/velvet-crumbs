import "../styles/Gallery.css";

import Chocolate from "../assets/gallery/chocolate.jpg";
import RedVelvet from "../assets/gallery/red-velvet.jpg";
import Strawberry from "../assets/gallery/strawberry.jpg";
import Mango from "../assets/gallery/mango.jpg";
import BlackForest from "../assets/gallery/black-forest.jpg";
import Blueberry from "../assets/gallery/blueberry.jpg";

const cakes = [
  {
    image: Chocolate,
    name: "Chocolate Truffle",
    tag: "Best Seller",
  },
  {
    image: RedVelvet,
    name: "Red Velvet",
    tag: "Popular",
  },
  {
    image: Strawberry,
    name: "Strawberry Delight",
    tag: "Fresh",
  },
  {
    image: Mango,
    name: "Mango Bliss",
    tag: "Seasonal",
  },
  {
    image: BlackForest,
    name: "Black Forest",
    tag: "Classic",
  },
  {
    image: Blueberry,
    name: "Blueberry Cheesecake",
    tag: "Premium",
  },
];

function Gallery() {
  return (
    <section className="gallery" id="gallery" data-aos="fade-up">
      <div className="gallery-header">
        <span>OUR COLLECTION</span>

        <h2>Signature Cakes</h2>

        <p>
          Every cake is handcrafted with love, premium ingredients,
          and elegant designs for every celebration.
        </p>
      </div>

      <div className="gallery-grid">
        {cakes.map((cake, index) => (
          <div className="gallery-card" key={index}>
            <img src={cake.image} alt={cake.name} />

            <div className="gallery-overlay">
              <span>{cake.tag}</span>
              <h3>{cake.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;