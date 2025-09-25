import React from "react";
import "./Card.css";

const Card = ({ currentdata }) => {
  return (
    <div className="card-container">
      {currentdata.map((coin) => (
        <div key={coin.id} className="card">
          <img src={coin.image} alt={coin.name} className="card-image" />
          <h2 className="card-name">{coin.name}</h2>
          <p className="card-id">ID: {coin.id}</p>
        </div>
      ))}
    </div>
  );
};

export default Card;
