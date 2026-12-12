import React from 'react';

export default function ProductCard({ product, onRequestPiece }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3">
      <div className="jewel-card">
        <div className="image-box">
          <img src={product.image} alt={product.alt} />
          <div className="number">{product.number}</div>
        </div>
        <div className="card-content">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <a
            href="#appointment"
            className="request-piece"
            onClick={() => onRequestPiece(product.name)}
          >
            REQUEST THIS PIECE
          </a>
        </div>
      </div>
    </div>
  );
}
