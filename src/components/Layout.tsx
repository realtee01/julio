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

      <footer className="bg-[#2c1608] border-t border-[#40220d] pt-24 pb-8 px-6 relative overflow-hidden flex flex-col items-center mt-auto">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-6">
            <Link to="/" className="uppercase text-5xl text-white font-modak tracking-wider">Julio</Link>
            <p className="text-zinc-400 font-inter max-w-sm">The ultimate artisanal pizzas. Fresh ingredients, perfect bake, unforgettable taste.</p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#40220d] flex items-center justify-center text-white hover:bg-[#f91814] transition-colors">
                <iconify-icon icon="mdi:instagram" class="text-xl"></iconify-icon>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#40220d] flex items-center justify-center text-white hover:bg-[#f91814] transition-colors">
                <iconify-icon icon="mdi:facebook" class="text-xl"></iconify-icon>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#40220d] flex items-center justify-center text-white hover:bg-[#f91814] transition-colors">
                <iconify-icon icon="mdi:twitter" class="text-xl"></iconify-icon>
              </a>
            </div>
          </div>
          
          <div className="flex flex-col space-y-6">
            <h4 className="font-mouse text-2xl uppercase tracking-wider text-white">Useful Links</h4>
            <ul className="flex flex-col space-y-3">
              {navLinks.map(link => (
                <li key={link.path}><Link to={link.path} className="text-zinc-400 hover:text-white transition-colors text-sm uppercase tracking-tight">{link.name}</Link></li>
              ))}
            </ul>
          </div>
          
          <div className="flex flex-col space-y-6">
            <h4 className="font-mouse text-2xl uppercase tracking-wider text-white">Newsletter</h4>
            <p className="text-zinc-400 text-sm">Subscribe for our exclusive offers.</p>
            <div className="flex mt-2">
              <input type="email" placeholder="Your email" className="bg-[#40220d] border border-[#583115] text-white placeholder:text-zinc-500 rounded-l-full px-4 py-2 w-full focus:outline-none focus:border-[#f91814] transition-colors text-sm" />
              <button className="bg-[#f91814] hover:bg-red-700 transition-colors text-white rounded-r-full px-4 py-2 flex items-center justify-center">
                <iconify-icon icon="solar:arrow-right-linear" class="text-xl"></iconify-icon>
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-24 w-full flex justify-center overflow-hidden">
          <span className="text-[25vw] leading-none font-modak text-[#f91814] opacity-20 select-none translate-y-12">JULIO</span>
        </div>
        
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mt-12 pt-8 border-t border-[#40220d]/50 relative z-10 text-xs text-zinc-500">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <p>&copy; {new Date().getFullYear()} JULIO Pizza. All rights reserved.</p>
            <span className="hidden md:block w-1 h-1 rounded-full bg-zinc-700"></span>
            <span className="uppercase tracking-[0.2em] text-[9px] font-medium opacity-60 hover:opacity-100 transition-all cursor-default">BUILDWITHTOBI</span>
          </div>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Legal Notice</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
