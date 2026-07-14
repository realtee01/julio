import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Story', path: '/story' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="bg-[#F4EBE1] font-inter text-[#2c1608] antialiased min-h-screen flex flex-col relative overflow-hidden">
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <div className="flex items-center space-x-2 md:space-x-4">
            {location.pathname !== '/' && (
              <button 
                onClick={() => navigate(-1)} 
                className={`flex items-center justify-center transition-colors hover:text-[#f91814] ${isScrolled ? 'text-zinc-600' : 'text-zinc-800'}`}
                aria-label="Go Back"
              >
                <iconify-icon icon="solar:arrow-left-linear" class="text-3xl"></iconify-icon>
              </button>
            )}
            <Link to="/" className="uppercase text-4xl text-[#f91814] font-modak tracking-wider">Julio</Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`text-xs uppercase tracking-tight transition-colors ${location.pathname === link.path ? 'text-[#f91814] font-semibold' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <Link to="/menu" className="bg-[#f91814] hover:bg-red-700 transition-colors duration-300 text-white rounded-full px-6 py-2.5 text-sm font-medium hidden md:block shadow-md shadow-red-500/20">
            Order Now
          </Link>
          <button 
            className="md:hidden text-zinc-900 text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <iconify-icon icon={mobileMenuOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"} stroke-width="1.5"></iconify-icon>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-500 ease-in-out md:hidden ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`text-2xl font-mouse uppercase tracking-widest ${location.pathname === link.path ? 'text-[#f91814]' : 'text-zinc-800'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/menu" className="bg-[#f91814] text-white rounded-full px-8 py-4 text-lg font-medium mt-8 font-mouse tracking-widest uppercase">
            Order Now
          </Link>
        </div>
      </div>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-[#f91814] text-white pt-12 md:pt-16 pb-6 px-6 relative overflow-hidden flex flex-col items-center mt-auto">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6 relative z-10">
          
          <div className="col-span-1 md:col-span-12 lg:col-span-5 flex flex-col space-y-4 md:space-y-6">
            <Link to="/" className="uppercase text-5xl md:text-6xl text-white font-modak tracking-wider">Julio</Link>
            <p className="text-white/80 font-inter max-w-sm text-sm leading-relaxed">
              Elevating the art of pizza making. Artisanal ingredients, traditional methods, and a passion for culinary excellence.
            </p>
            <div className="flex space-x-6 pt-2">
              <a href="https://instagram.com" className="text-white/70 hover:text-white transition-colors duration-300">
                <iconify-icon icon="mdi:instagram" class="text-xl"></iconify-icon>
              </a>
              <a href="https://facebook.com" className="text-white/70 hover:text-white transition-colors duration-300">
                <iconify-icon icon="mdi:facebook" class="text-xl"></iconify-icon>
              </a>
              <a href="https://twitter.com" className="text-white/70 hover:text-white transition-colors duration-300">
                <iconify-icon icon="mdi:twitter" class="text-xl"></iconify-icon>
              </a>
            </div>
          </div>
          
          <div className="col-span-1 md:col-span-4 lg:col-span-3 flex flex-col space-y-4 md:space-y-6">
            <h4 className="font-inter text-xs uppercase tracking-[0.2em] text-white/90 font-semibold">Explore</h4>
            <ul className="flex flex-col space-y-3">
              {navLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-white/70 hover:text-white transition-colors text-sm font-inter">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="col-span-1 md:col-span-8 lg:col-span-4 flex flex-col space-y-4 md:space-y-6">
            <h4 className="font-inter text-xs uppercase tracking-[0.2em] text-white/90 font-semibold">Stay Inspired</h4>
            <p className="text-white/80 text-sm font-inter">Subscribe to receive exclusive offers and updates from our kitchen.</p>
            <div className="relative mt-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-b border-white/30 text-white placeholder:text-white/60 w-full py-3 pr-10 focus:outline-none focus:border-white transition-colors text-sm font-inter" 
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors">
                <iconify-icon icon="solar:arrow-right-linear" class="text-xl"></iconify-icon>
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-8 md:mt-12 w-full flex justify-center overflow-hidden pointer-events-none">
          <span className="text-[18vw] leading-none font-modak text-[#d9120e] select-none translate-y-3 md:translate-y-4">JULIO</span>
        </div>
        
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-4 md:mt-6 pt-4 md:pt-6 border-t border-[#d9120e] relative z-10 text-xs text-white/70 font-inter gap-4 md:gap-0">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} JULIO Pizza.</p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-white/30"></span>
            <span className="uppercase tracking-[0.2em] text-[10px] font-medium opacity-80 hover:opacity-100 transition-all cursor-default">BUILDWITHTOBI</span>
          </div>
          <div className="flex space-x-6 uppercase tracking-wider text-[10px]">
            <Link to="#" className="hover:text-white transition-colors duration-300">Legal Notice</Link>
            <Link to="#" className="hover:text-white transition-colors duration-300">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
