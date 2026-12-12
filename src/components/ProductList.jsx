import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onRequestPiece, loading }) {
  if (loading) {
    return <p className="text-center">Loading the ÉLARA collection...</p>;
  }

  if (products.length === 0) {
    return <p className="text-center">Please start the NestJS server to load the collection.</p>;
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onRequestPiece={onRequestPiece}
        />
      ))}
    </div>
  );
}
