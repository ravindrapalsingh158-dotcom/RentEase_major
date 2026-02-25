import { Home, BarChart2, Users } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeaderLandingPage = () => {
  const navigate = useNavigate();
  const [showMobileMenu, setShowMobileMenu] = React.useState(false);

  return (
    <nav className="max-w-full mx-auto px-4 py-2 flex justify-between items-center bg-white/90 shadow-sm text-white sticky top-0 z-30">
      {/* Logo */}
      <div className="flex items-center">
        <span 
          onClick={()=>navigate('/')}
          className="text-xl md:text-2xl font-bold text-gray-700 cursor-pointer select-none">EasyRenting</span>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        <a onClick={()=>navigate('/properties')} className="text-gray-600 hover:text-blue-600 font-medium cursor-pointer">Properties</a>
      </div>

      {/* CTA Button (Desktop) */}
      <button
        onClick={() => navigate('/auth')}
        className="hidden md:inline px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
      >
        Get Started
      </button>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center">
        <button
          onClick={() => setShowMobileMenu && setShowMobileMenu((prev) => !prev)}
          className="p-2 text-gray-700 hover:bg-gray-50 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-200"
          aria-label="Open menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-40 bg-black/30 flex justify-end md:hidden">
          <div className="w-2/4 s:w-1/4 max-w-xs bg-white h-64 shadow-lg p-6 flex flex-col gap-6 animate-slideInRight">
            <button
              onClick={() => setShowMobileMenu(false)}
              className="self-end mb-4 text-gray-500 hover:text-blue-600"
              aria-label="Close menu"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>

            <div className='flex flex-col items-start gap-4'>
              <a onClick={()=>{navigate('/properties'); setShowMobileMenu(false);}} className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer text-lg">Properties</a>
            <button
              onClick={() => {navigate('/auth'); setShowMobileMenu(false);}}
              className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer text-lg"
            >
              Get Started
            </button>
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default HeaderLandingPage;