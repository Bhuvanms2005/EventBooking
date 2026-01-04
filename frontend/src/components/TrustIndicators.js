import React from 'react';
import '../styles/TrustIndicators.css';

const TrustIndicators = () => {
  const indicators = [
    {
      icon: '⚡',
      title: 'Instant Confirmation',
      description: 'Email & SMS Sent'
    },
    {
      icon: '🔒',
      title: 'Secure Payments',
      description: '100% Safe Transactions'
    },
    {
      icon: '🛟',
      title: '24/7 Support',
      description: 'We\'re Here to Help'
    }
  ];

  return (
    <div className="trust-indicators">
      <div className="indicators-grid">
        {indicators.map((indicator, index) => (
          <div key={index} className="indicator-card">
            <div className="indicator-icon">{indicator.icon}</div>
            <div className="indicator-content">
              <h4 className="indicator-title">{indicator.title}</h4>
              <p className="indicator-description">{indicator.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustIndicators;