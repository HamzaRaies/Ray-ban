// src/pages/Product.jsx
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Product = () => {
  const menVideoRef = useRef(null);
  const womenVideoRef = useRef(null);

  const handleEnter = (videoRef) => {
    const video = videoRef.current;
    if (video) {
      try {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.catch(() => {});
        }
      } catch (_) {}
    }
  };

  const handleLeave = (videoRef) => {
    const video = videoRef.current;
    if (video) {
      try {
        video.pause();
        video.currentTime = 0;
      } catch (_) {}
    }
  };

  return (
    <div style={{ backgroundColor: '#F8092E' }} className="w-[100%] h-[100vh] relative overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-70">
        <source src="/vidbg.mp4" type="video/mp4" />
      </video>
      <Navbar containerClassName="ml-0" />
      <div className="w-[100%] h-[100%] flex items-center justify-center relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-0">
          <Link to="/product/men" className="group">
            <div
              className="relative h-[50vh] w-[85vw] md:w-[32vw] rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
              onMouseEnter={() => handleEnter(menVideoRef)}
              onMouseLeave={() => handleLeave(menVideoRef)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/10 z-[1]" />
              <img src="/manpic.jpg" alt="Men" className="h-full w-full object-cover transition-opacity duration-300 ease-out group-hover:opacity-0" />
              <video ref={menVideoRef} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" muted playsInline>
                <source src="/man.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 flex items-end p-6 z-[2]">
                <span className="text-white text-5xl tracking-wide" style={{ fontFamily: 'KajiroBold' }}>MEN</span>
              </div>
            </div>
          </Link>
          <Link to="/product/women" className="group">
            <div
              className="relative h-[50vh] w-[85vw] md:w-[32vw] rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]"
              onMouseEnter={() => handleEnter(womenVideoRef)}
              onMouseLeave={() => handleLeave(womenVideoRef)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-black/10 z-[1]" />
              <img src="/womanpic.jpg" alt="Women" className="h-full w-full object-cover transition-opacity duration-300 ease-out group-hover:opacity-0" />
              <video ref={womenVideoRef} className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out" muted playsInline>
                <source src="/woman.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 flex items-end p-6 z-[2]">
                <span className="text-white text-5xl tracking-wide" style={{ fontFamily: 'KajiroBold' }}>WOMEN</span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Product;
