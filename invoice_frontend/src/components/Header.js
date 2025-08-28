import React from 'react';

const Header = () => {
  return (
    <nav className="navbar navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1">
          <i className="fas fa-file-invoice-dollar me-2"></i>
          Airline Invoice Processor
        </span>
      </div>
    </nav>
  );
};

export default Header;