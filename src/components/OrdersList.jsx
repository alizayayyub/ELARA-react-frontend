import React from 'react';

export default function OrdersList({ orders, onLoadOrders, message }) {
  return (
    <div className="mt-4">
      <button type="button" className="outline-btn" onClick={onLoadOrders}>
        VIEW MY STORE REQUESTS
      </button>

      <div className="orders-list mt-3">
        {message && <p>{message}</p>}

        {orders.map((order) => (
          <div className="order-row" key={order.id}>
            <strong>Request #{order.id}</strong> — {order.product}
            <br />
            Name: {order.customerName} | Status: {order.status}
          </div>
        ))}
      </div>
    </div>
  );
}
