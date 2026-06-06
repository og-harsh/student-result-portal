import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Lock, UserPlus, AlertCircle, Loader2, ShieldCheck, ArrowLeft } from "lucide-react";

// --- 3D Tilt Wrapper Component ---
const TiltWrapper = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative perspective-1000 z-10 w-full max-w-md mx-auto"
    >
      {children}
    </motion.div>
  );
};

function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSignup = async () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    // Simulating secure network request delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    
    setSuccess(true);
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 text-slate-200 overflow-hidden font-sans px-6">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <TiltWrapper>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/50 to-purple-600/50 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-300" />
          
          <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-slate-700/50 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl" />

            <div style={{ transform: "translateZ(40px)" }} className="relative text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-inner mb-6 text-indigo-400">
                <UserPlus className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
                Initialize Account
              </h2>
              <p className="text-slate-400 mt-2 text-sm">Register a new identity on the portal</p>
            </div>
            
            <div style={{ transform: "translateZ(30px)" }} className="relative space-y-5">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none peer-focus:text-indigo-400 transition-colors" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading || success}
                  className="peer w-full bg-slate-800/50 text-white placeholder-slate-500 pl-12 pr-5 py-4 rounded-xl border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all disabled:opacity-50"
                />
              </div>
              
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none peer-focus:text-indigo-400 transition-colors" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading || success}
                  className="peer w-full bg-slate-800/50 text-white placeholder-slate-500 pl-12 pr-5 py-4 rounded-xl border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all disabled:opacity-50"
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl text-sm font-medium mt-2">
                      <AlertCircle className="w-4 h-4 shrink-0" /> <p>{error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <button
                onClick={handleSignup}
                disabled={isLoading || success}
                className="group relative w-full py-4 mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-80 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 
                 success ? <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-emerald-300"><ShieldCheck className="w-5 h-5" /> Identity Registered</motion.div> : 
                 <>Register Identity <UserPlus className="w-4 h-4" /></>}
              </button>
            </div>

            <div style={{ transform: "translateZ(20px)" }} className="relative mt-8 pt-6 border-t border-slate-800 text-center">
              <button 
                onClick={() => navigate("/login")}
                className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Login
              </button>
            </div>

          </div>
        </div>
      </TiltWrapper>
    </div>
  );
}

export default Signup;