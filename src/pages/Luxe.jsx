// src/pages/Luxe.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const Luxe = () => {
  const premiumGlasses = [
    { id: 1, name: "Aviator Gold", price: "$299", category: "Premium" },
    { id: 2, name: "Wayfarer Crystal", price: "$349", category: "Luxury" },
    { id: 3, name: "Clubmaster Diamond", price: "$399", category: "Exclusive" },
    { id: 4, name: "Round Gold", price: "$279", category: "Premium" },
    { id: 5, name: "Square Crystal", price: "$329", category: "Luxury" },
    { id: 6, name: "Oval Diamond", price: "$379", category: "Exclusive" },
    { id: 7, name: "Cat Eye Gold", price: "$319", category: "Premium" },
    { id: 8, name: "Oversized Crystal", price: "$359", category: "Luxury" }
  ];

  return (
    <div className="w-[100%] h-[100vh] relative overflow-hidden" style={{ backgroundColor: '#0A2540' }}>
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-70">
        <source src="/luxebg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" />
      <Navbar />
      <div className="w-[100%] h-[100%] pt-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-6xl mb-4 text-center" style={{ fontFamily: 'KajiroBold' }}>LUXE COLLECTION</h1>
          <p className="text-white/80 text-lg text-center mb-12" style={{ fontFamily: 'GilroyBlack', fontWeight: '300' }}>
            Discover our most exclusive and premium eyewear collection
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {premiumGlasses.map((glasses) => (
              <div key={glasses.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20">
                <div className="h-48 w-full bg-gradient-to-br from-yellow-400/20 to-amber-600/20 rounded-xl mb-4 flex items-center justify-center">
                  <div className="text-white/60 text-sm" style={{ fontFamily: 'GilroyBlack' }}>Premium Frame</div>
                </div>
                <div className="space-y-2">
                  <div className="text-white text-lg font-semibold" style={{ fontFamily: 'GilroyBlack' }}>
                    {glasses.name}
                  </div>
                  <div className="text-yellow-400 text-sm font-medium" style={{ fontFamily: 'GilroyBlack' }}>
                    {glasses.category}
                  </div>
                  <div className="text-white text-xl font-bold" style={{ fontFamily: 'KajiroBold' }}>
                    {glasses.price}
                  </div>
                  <button className="w-full bg-white/20 hover:bg-white/30 text-white py-2 px-4 rounded-lg transition-colors duration-200 text-sm font-medium" style={{ fontFamily: 'GilroyBlack' }}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Luxe;


