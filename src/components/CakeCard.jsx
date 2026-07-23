import "../styles/CakeCard.css";

function CakeCard({ image, title, description, price }) {
  return (
    <div className="cake-card">
      <img src={image} alt={title} />

      <div className="cake-content">
        <h3>{title}</h3>

        <p>{description}</p>

        <div className="cake-footer">
          <span>{price}</span>

          <button type="button">Order Now</button>
        </div>
      </div>
    </div>
  );
}

export default CakeCard;