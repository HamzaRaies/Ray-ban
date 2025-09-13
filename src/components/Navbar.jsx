import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = ({ containerClassName = '' }) => {
  return (
    <div className="absolute top-0 left-0 w-[100%]">
      <div className={`relative w-[80%] max-w-[1920px] m-0 m-auto -ml-2 ${containerClassName}`}>
        <div className="nav w-[100%] pt-14 flex space-x-[80vh] pointer-events-auto">
          <div className="nleft flex align-items-centerv content-center gap-[38px]">
            <img src="/raybanlogo.png" alt="RayBan Logo" className='h-[60px] -mt-2' />
            <Link to="/product" className='text-white cursor-pointer' style={{ fontFamily: 'GilroyBlack' }}>PRODUCTS</Link>
            <Link to="/about" className='text-white cursor-pointer' style={{ fontFamily: 'GilroyBlack' }}>ABOUT</Link>
          </div>
          <div className="nright text-white flex align-middle gap-[40px]" style={{ fontFamily: 'GilroyBlack' }}>
            <Link to="/luxe">LUXE</Link>
            <Link to="/pricing">PRICING</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar


