import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Flame, X } from 'lucide-react';
import { useLoyalty } from '../context/LoyaltyContext';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'JULIO | Artisan Pizzas',
  '/menu': 'Menu | JULIO Artisan Pizzas',
  '/rewards': 'Loyalty Rewards | JULIO Artisan Pizzas',
  '/story': 'Our Story | JULIO Artisan Pizzas',
  '/locations': 'Locations | JULIO Artisan Pizzas',
  '/contact': 'Contact | JULIO Artisan Pizzas',
};

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const {
    points,
    currentTier,
    nextRewardGoal,
    rewardProgressPercent,
    notification,
    dismissNotification,
  } = useLoyalty();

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
    document.title = ROUTE_TITLES[location.pathname] ?? 'JULIO | Artisan Pizzas';
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Loyalty Rewards', path: '/rewards' },
    { name: 'Story', path: '/story' },
    { name: 'Locations', path: '/locations' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="bg-[#F4EBE1] font-inter text-[#2c1608] antialiased min-h-screen flex flex-col relative overflow-x-clip">
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 gap-4">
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
          <div className="hidden lg:flex items-center space-x-7">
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
          <div className="hidden md:flex items-center space-x-3">
            <Link
              to="/rewards"
              className={`flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border transition-all duration-300 ${
                location.pathname === '/rewards'
                  ? 'bg-[#FFF9F2] border-[#f91814] shadow-sm'
                  : 'bg-white/85 hover:bg-white border-zinc-200/80 shadow-xs'
              }`}
              title={`${currentTier.name} · ${points} / ${nextRewardGoal.pointsCost} pts toward ${nextRewardGoal.title}`}
            >
              <Flame className="w-4 h-4 text-[#f91814] flex-shrink-0" />
              <div className="flex flex-col min-w-[82px]">
                <div className="flex items-center justify-between text-[10px] leading-none mb-1">
                  <span className="font-semibold text-[#2c1608]">{points} pts</span>
                  <span className="text-zinc-400 font-mono">{rewardProgressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-200/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#f91814] to-[#F4A804] rounded-full transition-all duration-500"
                    style={{ width: `${rewardProgressPercent}%` }}
                  />
                </div>
              </div>
            </Link>
            <Link to="/menu" className="bg-[#f91814] hover:bg-red-700 transition-colors duration-300 text-white rounded-full px-6 py-2.5 text-sm font-medium shadow-md shadow-red-500/20 whitespace-nowrap">
              Order Now
            </Link>
          </div>
          <button 
            className="lg:hidden text-zinc-900 text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <iconify-icon icon={mobileMenuOpen ? "solar:close-circle-linear" : "solar:hamburger-menu-linear"} stroke-width="1.5"></iconify-icon>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-500 ease-in-out lg:hidden ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-6 px-6">
          <Link
            to="/rewards"
            className="w-full max-w-xs bg-[#FFF9F2] border border-[#eaddcf] rounded-2xl p-4 shadow-xs"
          >
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="inline-flex items-center space-x-1.5 font-semibold text-[#f91814] uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5" />
                <span>{currentTier.name}</span>
              </span>
              <span className="font-mono font-bold text-[#2c1608]">{points} pts</span>
            </div>
            <div className="w-full h-2 bg-zinc-200 rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full bg-gradient-to-r from-[#f91814] to-[#F4A804] rounded-full transition-all duration-500"
                style={{ width: `${rewardProgressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-zinc-500 truncate">
              {points >= nextRewardGoal.pointsCost
                ? `Reward unlocked: ${nextRewardGoal.title}`
                : `${nextRewardGoal.pointsCost - points} pts to ${nextRewardGoal.title}`}
            </p>
          </Link>

          {navLinks.map((link) => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`text-2xl font-mouse uppercase tracking-widest ${location.pathname === link.path ? 'text-[#f91814]' : 'text-zinc-800'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/menu" className="bg-[#f91814] text-white rounded-full px-8 py-4 text-lg font-medium mt-4 font-mouse tracking-widest uppercase">
            Order Now
          </Link>
        </div>
      </div>

      {/* Loyalty Points Toast */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#2c1608] text-white px-5 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-start space-x-3">
          <Flame className="w-5 h-5 text-[#F4A804] flex-shrink-0 mt-0.5" />
          <div className="text-sm leading-snug flex-grow">
            <p className="font-medium">{notification.message}</p>
            <Link
              to="/rewards"
              className="text-xs uppercase tracking-wider text-[#F4A804] hover:underline font-semibold inline-block mt-1"
            >
              View Loyalty Rewards
            </Link>
          </div>
          <button
            type="button"
            onClick={dismissNotification}
            aria-label="Dismiss notification"
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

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
