import React from 'react';

export default function OrderForm({
  formData,
  onChange,
  onSubmit,
  products,
  message
}) {
  return (
    <form onSubmit={onSubmit} className="order-form mx-auto">
      <div className="row g-3 text-start">
        <div className="col-md-6">
          <label htmlFor="customerName">Your Name</label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={onChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="product">Select a Piece</label>
          <select
            id="product"
            name="product"
            value={formData.product}
            onChange={onChange}
            required
          >
            <option value="">Choose from collection</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12">
          <label htmlFor="message">Message (Optional)</label>
          <textarea
            id="message"
            name="message"
            rows="3"
            value={formData.message}
            onChange={onChange}
          />
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="gold-filled">
            SUBMIT REQUEST
          </button>
          <p className="mt-3" role="status">{message}</p>
        </div>
      </div>
    </form>
  );
}
