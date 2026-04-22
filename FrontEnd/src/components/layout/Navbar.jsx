import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">Mercurius</div>
        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>Bookings</li>
          <li>Login</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
