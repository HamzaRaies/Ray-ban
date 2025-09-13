// src/pages/About.jsx
import React from 'react';
import Navbar from '../components/Navbar';

const About = () => {
  return (
    <div className="w-[100%] h-[100vh] relative overflow-hidden" style={{ backgroundColor: '#111111' }}>
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-80">
        <source src="/aboutbg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/30" />
      <Navbar />
      <div className="w-[100%] h-[100%] flex items-center justify-center relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-white text-6xl mb-8" style={{ fontFamily: 'KajiroBold' }}>About Ray-Ban</h1>
          <p className="text-white text-lg leading-relaxed" style={{ fontFamily: 'GilroyBlack', fontWeight: '300' }}>
            Ray-Ban has been crafting premium eyewear since 1936, revolutionizing the way we see the world through innovative design and uncompromising quality. 
            Our iconic sunglasses blend timeless style with cutting-edge technology, offering protection from harmful UV rays while maintaining crystal-clear vision. 
            From the legendary Aviator to the classic Wayfarer, each frame tells a story of adventure, sophistication, and authentic American heritage. 
            We believe that great sunglasses should not only shield your eyes but also express your personality and enhance your confidence. 
            Every pair is meticulously crafted using the finest materials and precision engineering, ensuring durability and comfort that lasts for years. 
            Whether you're exploring city streets or mountain peaks, Ray-Ban glasses are designed to be your perfect companion, combining functionality with fashion-forward aesthetics. 
            Our commitment to excellence has made us the world's most trusted eyewear brand, trusted by pilots, celebrities, and everyday heroes alike.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;


