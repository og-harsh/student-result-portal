import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Info, 
  LayoutDashboard, 
  LogIn, 
  LogOut, 
  BarChart3, 
  GraduationCap,
  Sparkles
} from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const [hoveredPath, setHoveredPath] = useState(location.pathname);

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: Info },
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Analysis", path: "/analysis", icon: BarChart3 },
    { name: "Login", path: "/login", icon: LogIn },
    { name: "Logout", path: "/logout", icon: LogOut, isLogout: true },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] flex justify-center p-6 pointer-events-none">
      {/* Main Glassmorphism Container */}
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-2 px-6 py-3 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl pointer-events-auto relative overflow-hidden"
      >
        {/* Animated Glow Border */}
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />

        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 mr-6 group">
          <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-110 transition-transform">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-white font-bold tracking-tight hidden md:block">
            Student Result <span className="text-blue-400">Portal</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-1 relative" onMouseLeave={() => setHoveredPath(location.pathname)}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onMouseEnter={() => setHoveredPath(item.path)}
                className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-300 flex items-center gap-2 group
                  ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}
                  ${item.isLogout ? 'hover:text-red-400' : ''}
                `}
              >
                {/* 3D Sliding Background Effect */}
                {hoveredPath === item.path && (
                  <motion.div
                    layoutId="nav-hover"
                    className={`absolute inset-0 z-0 rounded-xl shadow-inner
                      ${item.isLogout ? 'bg-red-500/10' : 'bg-slate-800/80'}
                    `}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}

                <item.icon className={`w-4 h-4 relative z-10 transition-transform group-hover:scale-110 ${isActive && !item.isLogout ? 'text-blue-400' : ''}`} />
                <span className="relative z-10 hidden lg:block">{item.name}</span>

                {/* Active Indicator Dot */}
                {isActive && (
                  <motion.div 
                    layoutId="active-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,1)]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Performance Badge (Extra Next-Level Detail) */}
        <div className="ml-4 pl-4 border-l border-slate-700/50 hidden md:block">
          <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1.5 rounded-lg border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
           
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;