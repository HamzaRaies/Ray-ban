import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import Product from './pages/Product';
import About from './pages/About';
import Luxe from './pages/Luxe';
import Pricing from './pages/Pricing';
import Navbar from './components/Navbar';
import Men from './pages/Men';
import Women from './pages/Women';

const Home = () => {
  return (
    <>
      <div className='main w-[100%] h-[100vh] ' >
        <div className="back w-[100%] h-[100vh] ">
          <img src="/bgimg.jpg" alt="RayBan Logo" className='h-[100%] w-[100%] object-cover' />
        </div>
        <div className="top absolute top-0 left-0 w-[100%] h-[100vh] ">
          <div className="workingarea relative w-[80%] max-w-[1920px] h-[100vh] m-0 m-auto ">
            <Navbar />
            <div className="hero absolute top-[15%] left-0 w-[100%] flex justify-between">
              <div className="heroleft min-w-[38%] space-y-[-8vh] ">
                <div className="elem text-white text-[23vh]  h-[28vh] overflow-hidden" style={{ fontFamily: 'KajiroBold' }}>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                </div>
                <div className="elem text-white text-[23vh]  h-[28vh] overflow-hidden" style={{ fontFamily: 'KajiroBold' }}>
                  <h1>GIVES ZERO</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                </div>
                <div className="elem text-white text-[23vh]  h-[28vh] overflow-hidden" style={{ fontFamily: 'KajiroBold' }}>
                  <h1>FUNKS.</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                  <h1>DAVID CHANG</h1>
                </div>
                <Link to="/product" className='absolute top-[70vh] left-0 bg-white text-black text-5xl px-14 py-2 transition-colors duration-200 hover:bg-black hover:text-white' style={{ fontFamily: 'KajiroBold' }} >Explore Now</Link>
              </div>
              <div className="heroright absolute right-0 top-7 text-white text-right text-[2vh] w-[20%] flex flex-col gap-7" style={{ fontFamily: 'GilroyBlack', fontWeight: '300' }}>
                <p>Lorem ipsum dolor sit amet.</p>
                <div className="imagediv  h-30 w-52">
                  <img src="/henry.jpg" alt="RayBan Logo" className='bg-cover' />
                </div>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Neque voluptate velit id similique, quod, culpa iure nulla eligendi facere deserunt doloribus accusantium deleniti atque in, minima sapiente perspiciatis corporis laudantium vel aliquam! Nisi, iusto?</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur magni repellendus ea nisi adipisci non veritatis autem eveniet vel explicabo id, deleniti fugit perferendis.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/men" element={<Men />} />
        <Route path="/product/women" element={<Women />} />
        <Route path="/about" element={<About />} />
        <Route path="/luxe" element={<Luxe />} />
        <Route path="/pricing" element={<Pricing />} />
      </Routes>
    </>
  )
}

export default App
