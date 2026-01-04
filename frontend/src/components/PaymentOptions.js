import React from 'react';
import '../styles/PaymentOptions.css';

const PaymentOptions = ({ paymentMethod, onPaymentMethodChange, cardDetails, onCardDetailsChange, isLoading }) => {
  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\D/g, '').slice(0, 16);
      if (formattedValue.length > 0) {
        formattedValue = formattedValue.match(/.{1,4}/g).join(' ');
      }
    } else if (name === 'expiryDate') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
      if (formattedValue.length > 2) {
        formattedValue = formattedValue.slice(0, 2) + '/' + formattedValue.slice(2);
      }
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 3);
    }
    
    onCardDetailsChange({
      ...cardDetails,
      [name]: formattedValue
    });
  };

  const paymentMethods = [
    { id: 'card', name: 'Credit / Debit Card', icon: '💳' },
    { id: 'upi', name: 'UPI', icon: '📱' }
  ];

  const cardIcons = ['visa', 'mastercard', 'rupay'];

  return (
    <div className="payment-options">
      <h3 className="section-title">Select Payment Method</h3>
      
      <div className="payment-methods">
        {paymentMethods.map(method => (
          <label 
            key={method.id}
            className={`payment-method ${paymentMethod === method.id ? 'selected' : ''} ${isLoading ? 'disabled' : ''}`}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.id}
              checked={paymentMethod === method.id}
              onChange={() => onPaymentMethodChange(method.id)}
              className="payment-radio"
              disabled={isLoading}
            />
            <span className="method-icon">{method.icon}</span>
            <span className="method-name">{method.name}</span>
          </label>
        ))}
      </div>
      
      {paymentMethod === 'card' && (
        <div className="card-details">
          <div className="card-input-group">
            <label className="card-label">Card Number</label>
            <input
              type="text"
              name="cardNumber"
              value={cardDetails.cardNumber}
              onChange={handleCardInputChange}
              className="card-input"
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              disabled={isLoading}
            />
            <div className="card-icons">
              {cardIcons.map(icon => (
                <span key={icon} className={`card-icon ${icon}`}>{icon === 'visa' ? 'Visa' : icon === 'mastercard' ? 'MasterCard' : 'RuPay'}</span>
              ))}
            </div>
          </div>
          
          <div className="card-row">
            <div className="card-input-group half">
              <label className="card-label">Expiry Date (MM/YY)</label>
              <input
                type="text"
                name="expiryDate"
                value={cardDetails.expiryDate}
                onChange={handleCardInputChange}
                className="card-input"
                placeholder="MM/YY"
                maxLength="5"
                disabled={isLoading}
              />
            </div>
            
            <div className="card-input-group half">
              <label className="card-label">CVV</label>
              <input
                type="password"
                name="cvv"
                value={cardDetails.cvv}
                onChange={handleCardInputChange}
                className="card-input"
                placeholder="123"
                maxLength="3"
                disabled={isLoading}
              />
            </div>
          </div>
        </div>
      )}
      
      {paymentMethod === 'upi' && (
        <div className="upi-details">
          <div className="upi-info">
            <span className="upi-icon">📱</span>
            <div className="upi-text">
              <p className="upi-title">Pay with UPI</p>
              <p className="upi-description">Scan QR code or use your UPI ID to complete payment</p>
            </div>
          </div>
          <div className="qr-placeholder">
            <div className="qr-code"></div>
            <p className="qr-text">Scan to pay</p>
          </div>
        </div>
      )}
      
      <div className="security-badge">
        <span className="security-icon">🔒</span>
        <span className="security-text">Your payment is 100% secure and encrypted</span>
      </div>
    </div>
  );
};

export default PaymentOptions;