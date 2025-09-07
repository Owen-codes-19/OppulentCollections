import React, { useEffect } from 'react';
import './orderConfirmation.css';

const OrderConfirmation = ({ onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(); // Auto-close after 3 seconds
    }, 5000);

    return () => clearTimeout(timer); // Cleanup
  }, [onClose]);

  return (
    <div className="modalOverlay fadeIn">
      <div className="modalContent">
        <h2>✅ Order Confirmed!</h2>
        <p>Thank you for shopping with us. Your items are on the way!</p>
        <button className="redirectBtn" onClick={onClose}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
