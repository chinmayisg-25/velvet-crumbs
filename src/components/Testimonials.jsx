import "../styles/Testimonials.css";

const testimonials = [
  {
    name: "Priya S.",
    review:
      "The chocolate truffle cake was absolutely delicious! Everyone at the party loved it.",
    rating: "★★★★★",
  },
  {
    name: "Rahul K.",
    review:
      "Beautiful design and amazing taste. The custom cake exceeded our expectations!",
    rating: "★★★★★",
  },
  {
    name: "Sneha M.",
    review:
      "Velvet Crumbs made our anniversary extra special. Fresh, elegant, and perfectly baked.",
    rating: "★★★★★",
  },
];

function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonial-header">
        <span>💖 CUSTOMER LOVE</span>
        <h2>What Our Customers Say</h2>
        <p>
          Every cake is handcrafted with love, and our customers say it best.
        </p>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">{item.rating}</div>

            <p className="review">
              "{item.review}"
            </p>

            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;