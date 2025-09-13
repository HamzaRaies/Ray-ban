// src/pages/Women.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const Women = () => {
  return (
    <div className="w-[100%] h-[100vh] relative" style={{ backgroundColor: '#0f0f0f' }}>
      <Navbar />
      <div className="w-[100%] h-[100%] pt-32 px-6">
        <h1 className="text-white text-4xl mb-6" style={{ fontFamily: 'GilroyBlack' }}>Women's Glasses</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <div key={i} className="bg-white/10 backdrop-blur rounded-xl p-3 hover:bg-white/20 transition">
              <div className="h-36 w-full bg-white rounded-md" />
              <div className="mt-2 text-white" style={{ fontFamily: 'GilroyBlack' }}>Model {i}</div>
              <div className="text-white/70 text-sm">$199</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Women;


