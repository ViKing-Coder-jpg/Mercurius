import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Mercurius. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
