import React from 'react';

const Home = () => {
  return (
    <section className="home-page">
      <div className="hero">
        <h1>Welcome to Mercurius</h1>
        <p>Your premium marketplace for renting products.</p>
        <button className="btn-primary">Browse Products</button>
      </div>
      <div className="featured-sections">
        <h2>Featured Rentals</h2>
        {/* Product Grid Component will go here */}
      </div>
    </section>
  );
};

export default Home;
