import { MoreVertical, User, UserPen } from 'lucide-react';
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = ( {home, user} ) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isDashboardVisible = location.pathname !== '/' && location.pathname !== '/auth' && location.pathname !== '/OwnerDashboard' && location.pathname !== '/TenantDashboard';

  return (
    <header className="sticky top-0 left-0 w-full z-50 bg-white/50 backdrop-blur-md shadow-md px-6 py-4 flex items-center justify-between ">
      {/* Logo */}
      <div className="font-extrabold text-sky-800 text-2xl tracking-wide">EasyRenting</div>

      <div className='border-t flex p-3'>
      </div>

      <div className="flex items-center gap-4">
        {isDashboardVisible && (
          <div
            onClick={home} 
            className='hover:text-blue-700 text-normal font-semibold'>Dashboard
          </div>
        )}

        <User
          size={32}
          onClick={() => navigate(user)}
          className='flex-shrink-0 rounded-full p-1.5 bg-blue-500 text-white hover:scale-105'
        />
      </div>
    </header>
  );
};

export default Header;
