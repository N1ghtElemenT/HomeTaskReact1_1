import { useState } from "react";
import "./Card.css";

type CardProps = {
  image: string;
  title: string;
  price: number;
};

const Card: React.FC<CardProps> = ({ image, title, price }) => {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };
  return (
    <div className="card">
      <button 
        className={`like-btn ${liked ? "liked" : ""}`} 
        onClick={toggleLike}
      >
        ♡
      </button>

      <img src={image} alt={title} className="card-img" />

      <div className="card-title">{title}</div>

      <div className="card-bottom">
        <div className="card-price">{price}₴</div>
        <button className="cart-btn">🛒</button>
      </div>
    </div>
  );
};

export default Card;

