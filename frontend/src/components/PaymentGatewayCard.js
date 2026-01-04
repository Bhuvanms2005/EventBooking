import React, { useState } from 'react';
import '../styles/PaymentGatewayCard.css';

const PaymentGatewayCard = ({ 
  booking, 
  paymentMethods, 
  banks, 
  wallets, 
  onPaymentConfirm, 
  isLoading 
}) => {
  const [activeTab, setActiveTab] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedWallet, setSelectedWallet] = useState('');
  const [couponCode, setCouponCode] = useState('');

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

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
    
    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const handlePayment = () => {
    const paymentDetails = {
      method: activeTab,
      ...(activeTab === 'card' && { cardDetails }),
      ...(activeTab === 'netbanking' && { bank: selectedBank }),
      ...(activeTab === 'wallets' && { wallet: selectedWallet }),
      ...(couponCode && { couponCode })
    };

    onPaymentConfirm(activeTab, paymentDetails);
  };

  const cardIcons = [
    { name: 'Visa', color: '#1a1f71' },
    { name: 'MasterCard', color: '#eb001b' },
    { name: 'RuPay', color: '#003087' }
  ];

  return (
    <div className="payment-gateway-card">
      <div className="payment-provider-header">
        <div className="provider-brand">
          <span className="provider-icon">💳</span>
          <span className="provider-name">SecurePay</span>
        </div>
        <div className="provider-tag">100% Secure</div>
      </div>

      <div className="event-summary-payment">
        <div className="event-image-payment">
          <img src={booking.event.image} alt={booking.event.title} />
        </div>
        <div className="event-info-payment">
          <h4 className="event-title-payment">{booking.event.title}</h4>
          <div className="event-details-payment">
            <span className="detail-item">📅 {formatDate(booking.event.date)}</span>
            <span className="detail-item">📍 {booking.event.venue}, {booking.event.city}</span>
          </div>
          <div className="event-amount-payment">
            <span className="amount-label">Total Amount</span>
            <span className="amount-value">{formatPrice(booking.totalAmount)}</span>
          </div>
        </div>
      </div>

      <div className="payment-tabs">
        {paymentMethods.map(method => (
          <button
            key={method.id}
            className={`payment-tab ${activeTab === method.id ? 'active' : ''} ${!method.available ? 'disabled' : ''}`}
            onClick={() => method.available && setActiveTab(method.id)}
            disabled={!method.available || isLoading}
          >
            <span className="tab-icon">{method.icon}</span>
            <span className="tab-name">{method.name}</span>
          </button>
        ))}
      </div>

      <div className="payment-form">
        {activeTab === 'card' && (
          <div className="card-form">
            <div className="form-group">
              <label className="form-label">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={cardDetails.cardNumber}
                onChange={handleCardInputChange}
                className="form-input"
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                disabled={isLoading}
              />
              <div className="card-icons-row">
                {cardIcons.map(icon => (
                  <span 
                    key={icon.name} 
                    className="card-icon-payment"
                    style={{ color: icon.color }}
                  >
                    {icon.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label className="form-label">Expiry Date (MM/YY)</label>
                <input
                  type="text"
                  name="expiryDate"
                  value={cardDetails.expiryDate}
                  onChange={handleCardInputChange}
                  className="form-input"
                  placeholder="MM/YY"
                  maxLength="5"
                  disabled={isLoading}
                />
              </div>
              <div className="form-group half">
                <label className="form-label">CVV</label>
                <input
                  type="password"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleCardInputChange}
                  className="form-input"
                  placeholder="123"
                  maxLength="3"
                  disabled={isLoading}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'upi' && (
          <div className="upi-form">
            <div className="upi-info">
              <div className="upi-icon-large">📱</div>
              <div className="upi-text">
                <h4 className="upi-title">Pay with UPI</h4>
                <p className="upi-description">Enter your UPI ID or scan the QR code to complete payment</p>
              </div>
            </div>
            <div className="qr-container">
              <div className="qr-code-large">
                <div className="qr-pattern"></div>
              </div>
              <p className="qr-instruction">Scan QR code to pay</p>
            </div>
          </div>
        )}

        {activeTab === 'netbanking' && (
          <div className="netbanking-form">
            <label className="form-label">Select Your Bank</label>
            <div className="bank-options">
              {banks.map(bank => (
                <label 
                  key={bank.id} 
                  className={`bank-option ${selectedBank === bank.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="bank"
                    value={bank.id}
                    checked={selectedBank === bank.id}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="bank-radio"
                    disabled={isLoading}
                  />
                  <span className="bank-name">{bank.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'wallets' && (
          <div className="wallets-form">
            <label className="form-label">Select Wallet</label>
            <div className="wallet-options">
              {wallets.map(wallet => (
                <label 
                  key={wallet.id} 
                  className={`wallet-option ${selectedWallet === wallet.id ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="wallet"
                    value={wallet.id}
                    checked={selectedWallet === wallet.id}
                    onChange={(e) => setSelectedWallet(e.target.value)}
                    className="wallet-radio"
                    disabled={isLoading}
                  />
                  <span className="wallet-icon">{wallet.id === 'paytm' ? '📱' : wallet.id === 'phonepe' ? '📞' : wallet.id === 'googlepay' ? 'G' : 'A'}</span>
                  <span className="wallet-name">{wallet.name}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'emi' && (
          <div className="emi-form">
            <div className="emi-info">
              <span className="emi-icon">💰</span>
              <div className="emi-text">
                <h4 className="emi-title">EMI Options Available</h4>
                <p className="emi-description">Select your preferred EMI tenure at checkout</p>
              </div>
            </div>
            <div className="emi-options">
              <label className="emi-option">
                <input type="radio" name="emi" disabled={isLoading} />
                <span className="emi-details">3 months EMI • No Cost</span>
              </label>
              <label className="emi-option">
                <input type="radio" name="emi" disabled={isLoading} />
                <span className="emi-details">6 months EMI • ₹99 processing</span>
              </label>
              <label className="emi-option">
                <input type="radio" name="emi" disabled={isLoading} />
                <span className="emi-details">9 months EMI • ₹199 processing</span>
              </label>
            </div>
          </div>
        )}
      </div>

      <button 
        className="pay-now-btn"
        onClick={handlePayment}
        disabled={isLoading || 
          (activeTab === 'card' && (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv)) ||
          (activeTab === 'netbanking' && !selectedBank) ||
          (activeTab === 'wallets' && !selectedWallet)
        }
      >
        {isLoading ? (
          <>
            <span className="spinner-small"></span>
            Processing...
          </>
        ) : (
          `Pay ${formatPrice(booking.totalAmount)}`
        )}
      </button>

      <div className="coupon-section">
        <button 
          className="coupon-btn"
          onClick={() => setCouponCode(prompt('Enter coupon code'))}
          disabled={isLoading}
        >
          <span className="coupon-icon">🎟️</span>
          Apply Coupon Code
        </button>
        {couponCode && (
          <span className="applied-coupon">Applied: {couponCode}</span>
        )}
      </div>

      <div className="security-note">
        <span className="security-icon">🔒</span>
        <span className="security-text">100% Secure, PCI DSS Compliant</span>
      </div>
    </div>
  );
};

export default PaymentGatewayCard;