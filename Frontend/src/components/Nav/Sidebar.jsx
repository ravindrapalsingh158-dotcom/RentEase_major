import { ChevronFirst, ChevronLast, ChevronDown, Plus, Minus, MoreVertical, UserPen } from 'lucide-react';
import React, { createContext, useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const SidebarContext = createContext();

const Sidebar = ({ children, to }) => {
    const navigate = useNavigate();
    const [expanded, setExpanded] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* Desktop/Tablet Sidebar */}
            <aside className='hidden sm:block h-screen max-w-64 overflow-x-hidden'>
                <nav className=' h-screen inline-flex flex-col bg-white border-r shadow-sm'>
                    <div className='p-4 pb-2 flex justify-between items-center'>
                        <button onClick={() => setExpanded((curr) => !curr)} className='p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100'>
                            {expanded ? <ChevronFirst /> : <ChevronLast />}
                        </button>
                    </div>

                    <SidebarContext.Provider value={{ expanded }}>
                        <ul className='flex-1 px-3'>{children}</ul>
                    </SidebarContext.Provider>
                </nav>
            </aside>

            {/* Mobile View */}
            <div className='block sm:hidden'>
                {/* Mobile Toggle Button */}
                <button 
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className='fixed bottom-7 right-7 p-4 rounded-full bg-blue-500 text-white shadow-lg z-50 transition-transform duration-300'
                >
                    {mobileOpen ? <ChevronDown size={24} /> : <Plus size={24} />}
                </button>

                {/* Mobile Sidebar Overlay */}
                {mobileOpen && (
                    <div 
                        className='fixed inset-0 bg-black bg-opacity-50 z-40' 
                        onClick={() => setMobileOpen(false)}
                    >
                        <div 
                            className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-xl p-4 
                                transform transition-transform duration-300 ease-in-out
                                ${mobileOpen ? 'translate-y-0' : 'translate-y-full'}`}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className='w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4'></div>
                            <SidebarContext.Provider value={{ expanded: true }}>
                                <ul className='flex-1 px-3 max-h-[70vh] overflow-y-auto'>
                                    {children}
                                </ul>
                            </SidebarContext.Provider>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

const SidebarItem = ({ icon, text, active, alert, to }) => {
    const { expanded } = useContext(SidebarContext);
    const location = useLocation();
    const isActive = location.pathname === to;
    
    return (
        <Link to={to}>
            <li className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors
                ${isActive ? "bg-gradient-to-tr from-blue-100 to-blue-200 text-blue-800" : "hover:bg-blue-100 text-gray-600"}
                ${!expanded ? "sm:justify-center" : ""}
            `}>
                {icon}

                <span className={`overflow-hidden transition-all ${expanded ? 'w-52 ml-3' : "sm:w-0 w-52 ml-3"}`}>
                    {text}
                </span>

                {alert && (
                    <div className={`absolute right-2 w-2 h-2 rounded bg-blue-400 ${expanded ? "" : "top-2"}`}></div>
                )}

                {!expanded && (
                    <div className={`
                        absolute left-full rounded-md px-2 py-1 ml-6
                        bg-indigo-100 text-indigo-800 text-sm
                        invisible opacity-20 -translate-x-3 transition-all
                        group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                        sm:block hidden
                    `}>
                        {text}
                    </div>
                )}
            </li>
        </Link>
    );
};

export { Sidebar, SidebarItem };
