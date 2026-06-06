import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Lock, LogIn, AlertCircle, Loader2, UserPlus, ShieldCheck } from "lucide-react";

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
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative perspective-1000 z-10 w-full max-w-md mx-auto"
    >
      {children}
    </motion.div>
  );
};

function Login() {
  const navigate = useNavigate(); //[cite: 4]
  const [email, setEmail] = useState(""); //[cite: 4]
  const [password, setPassword] = useState(""); //[cite: 4]
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleLogin = async () => {
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    // Simulating a network request delay for premium UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const savedUser = JSON.parse(localStorage.getItem("user")); //[cite: 4]
    
    if (savedUser && email === savedUser.email && password === savedUser.password) { //[cite: 4]
      setSuccess(true);
      setTimeout(() => {
        navigate("/dashboard"); //[cite: 4]
      }, 600);
    } else {
      setError("Invalid Email or Password"); //[cite: 4]
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30 px-6">
      
      {/* Background Grid & Ambient Glow (Theme Consistency) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[150px] pointer-events-none" />

      <TiltWrapper>
        <div className="relative group">
          {/* Outer glowing border effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/50 to-indigo-600/50 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-300" />
          
          <div className="relative bg-slate-900/80 backdrop-blur-2xl border border-slate-700/50 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
            
            {/* Decorative inner glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />

            <div style={{ transform: "translateZ(40px)" }} className="relative text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-inner mb-6 text-blue-400">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight">
                Welcome Back //[cite: 4]
              </h2>
              <p className="text-slate-400 mt-2 text-sm">Authenticate to access your dashboard</p>
            </div>
            
            <div style={{ transform: "translateZ(30px)" }} className="relative space-y-5">
              
              {/* Email Input */}
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none transition-colors peer-focus:text-blue-400" />
                <input
                  type="email"
                  placeholder="Email Address" //[cite: 4]
                  value={email} //[cite: 4]
                  onChange={(e) => setEmail(e.target.value)} //[cite: 4]
                  disabled={isLoading || success}
                  className="peer w-full bg-slate-800/50 text-white placeholder-slate-500 pl-12 pr-5 py-4 rounded-xl border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all disabled:opacity-50"
                />
              </div>
              
              {/* Password Input */}
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none transition-colors peer-focus:text-blue-400" />
                <input
                  type="password"
                  placeholder="Password" //[cite: 4]
                  value={password} //[cite: 4]
                  onChange={(e) => setPassword(e.target.value)} //[cite: 4]
                  disabled={isLoading || success}
                  className="peer w-full bg-slate-800/50 text-white placeholder-slate-500 pl-12 pr-5 py-4 rounded-xl border border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all disabled:opacity-50"
                />
              </div>

              {/* Error Alert */}
              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, y: -10 }} 
                    animate={{ opacity: 1, height: "auto", y: 0 }} 
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl text-sm font-medium mt-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <p>{error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Login Button */}
              <button
                onClick={handleLogin} //[cite: 4]
                disabled={isLoading || success}
                className="group relative w-full py-4 mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-80 disabled:hover:translate-y-0 overflow-hidden flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : success ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2 text-emerald-300">
                    <ShieldCheck className="w-5 h-5" /> Authenticated
                  </motion.div>
                ) : (
                  <>
                    Secure Login //[cite: 4]
                    <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>

            {/* Footer Links */}
            <div style={{ transform: "translateZ(20px)" }} className="relative mt-8 pt-6 border-t border-slate-800 text-center text-slate-400 text-sm">
              Don't have an account?{' '} //[cite: 4]
              <button 
                onClick={() => navigate("/signup")} //[cite: 4]
                className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
              >
                Create Account //[cite: 4]
                <UserPlus className="w-3 h-3" />
              </button>
            </div>

          </div>
        </div>
      </TiltWrapper>
    </div>
  );
}

export default Login;