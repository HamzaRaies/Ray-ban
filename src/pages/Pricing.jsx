// src/pages/Pricing.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const Pricing = () => {
  return (
    <div className="w-[100%] h-[100vh] relative flex items-center justify-center" style={{ backgroundColor: '#062E1F' }}>
      <Navbar />
      <h1 className="text-white text-5xl" style={{ fontFamily: 'GilroyBlack' }}>Pricing</h1>
    </div>
  );
};

export default Pricing;


