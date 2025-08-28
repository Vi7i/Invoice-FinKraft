import React from 'react';

const LoadingSpinner = ({ size = 'sm', text = 'Loading...' }) => {
  const spinnerSize = size === 'lg' ? 'spinner-border-lg' : '';
  
  return (
    <div className="d-flex align-items-center">
      <div className={`spinner-border ${spinnerSize} text-primary me-2`} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <span>{text}</span>
    </div>
  );
};

export default LoadingSpinner;