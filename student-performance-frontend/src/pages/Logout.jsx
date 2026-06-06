import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, Loader2, ShieldCheck } from "lucide-react";

export default function Logout() {
  const navigate = useNavigate(); //[cite: 5]

  useEffect(() => {
    localStorage.removeItem("user"); //[cite: 5]
    
    // Added a small delay for a smooth transition UX[cite: 5]
    const timer = setTimeout(() => {
      navigate("/"); //[cite: 5]
    }, 1500); //[cite: 5]
    
    return () => clearTimeout(timer); //[cite: 5]
  }, [navigate]); //[cite: 5]

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200 overflow-hidden font-sans">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-red-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Outer animated glow ring */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-red-500/20 to-orange-500/20 animate-pulse blur-2xl" />

        <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-slate-700/50 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center text-center w-80 lg:w-96">
          
          <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
            {/* Spinning loader behind the icon */}
            <Loader2 className="absolute inset-0 w-full h-full text-red-500/40 animate-spin" strokeWidth={1.5} />
            
            <div className="w-14 h-14 bg-slate-800 rounded-2xl border border-slate-700 flex items-center justify-center shadow-inner z-10">
              <LogOut className="w-7 h-7 text-red-400" />
            </div>
          </div>

          <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-3 tracking-tight">
            Terminating Session... //[cite: 5]
          </h2>
          
          <p className="text-slate-400 text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Redirecting to portal //[cite: 5]
          </p>
          
          {/* Animated Progress Bar syncing with the 1.5s timeout */}
          <div className="w-full h-1.5 bg-slate-800/80 rounded-full mt-8 overflow-hidden border border-slate-700/50">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "linear" }}
              className="h-full bg-gradient-to-r from-red-500 to-orange-400 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.8)]"
            />
          </div>

        </div>
      </motion.div>
    </div>
  );
}