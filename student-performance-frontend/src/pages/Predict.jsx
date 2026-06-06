import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Bot, User, Calendar, Cpu, AlertCircle, Loader2, GraduationCap, Activity } from "lucide-react";

// --- 3D Tilt Wrapper Component ---
const TiltWrapper = ({ children, className }) => {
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
      className={`relative perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default function Predict() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [semester, setSemester] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/students")
      .then((res) => res.json())
      .then((data) => { setStudents(data); setIsFetching(false); })
      .catch(() => { setError("Backend communication failure"); setIsFetching(false); });
  }, []);

  const handleSearch = async () => {
    setError(""); setResult(null);
    if (!name || !semester) {
      setError("Please select both student and target semester"); return;
    }
    
    setIsLoading(true);
    
    // Simulating AI processing delay for UX
    await new Promise(r => setTimeout(r, 1000));

    try {
      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, semester })
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResult(data);
    } catch {
      setError("Prediction algorithm failed to execute");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans flex flex-col items-center pt-24 px-6 pb-20">
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center z-10 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-emerald-400 text-sm font-medium mb-4">
          <Bot className="w-4 h-4" /> AI Powered Engine
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 drop-shadow-lg">
          Result Predictor
        </h1>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 items-start justify-center w-full max-w-5xl z-10">
        
        {/* Left Panel: Input */}
        <TiltWrapper className="w-full lg:w-[400px]">
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 hover:border-emerald-500/30 p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-colors duration-500 group relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div style={{ transform: "translateZ(30px)" }} className="relative">
              <h2 className="text-xl font-bold mb-6 text-white flex items-center gap-2 border-b border-slate-800 pb-4">
                <Cpu className="text-emerald-400 w-5 h-5" /> Data Input
              </h2>

              <div className="relative mb-5">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <select
                  value={name} onChange={(e) => setName(e.target.value)} disabled={isFetching}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none disabled:opacity-50"
                >
                  <option value="" disabled>Select Student Entity</option>
                  {students.map((s, i) => <option key={i} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="relative mb-8">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <select
                  value={semester} onChange={(e) => setSemester(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none appearance-none"
                >
                  <option value="" disabled>Target Semester</option>
                  {["1st","2nd","3rd","4th","5th"].map(sem => <option key={sem} value={sem}>{sem} Semester</option>)}
                </select>
              </div>

              <button
                onClick={handleSearch} disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : "Run Prediction Algorithm"}
              </button>

              <AnimatePresence>
                {error && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto", marginTop: 16 }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl text-sm font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" /> <p>{error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </TiltWrapper>

        {/* Right Panel: Result */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", bounce: 0.4 }} className="w-full lg:w-[450px]">
              <TiltWrapper>
                <div className="bg-slate-900/80 backdrop-blur-xl border border-emerald-500/30 p-8 rounded-3xl shadow-[0_0_40px_rgba(16,185,129,0.15)] relative overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl" />
                  
                  <div style={{ transform: "translateZ(40px)" }} className="relative">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                      <div>
                        <h3 className="text-xl font-bold text-white flex items-center gap-2"><GraduationCap className="w-5 h-5 text-emerald-400" /> AI Prediction</h3>
                        <p className="text-slate-400 text-sm mt-1">{result.student} • {result.semester} Sem</p>
                      </div>
                      <div className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${result.status === 'Pass' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {result.status}
                      </div>
                    </div>

                    <div className="space-y-4 text-slate-300">
                      <div className="flex justify-between items-center bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                        <span className="text-sm">Total Marks</span>
                        <span className="font-mono text-white">{result.total}</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-800/40 p-3 rounded-xl border border-slate-700/50">
                        <span className="text-sm">Grade</span>
                        <span className="text-yellow-400 font-bold">{result.grade}</span>
                      </div>
                      
                      <div className="pt-4 space-y-5">
                        <div>
                          <div className="flex justify-between text-sm mb-2"><span className="text-slate-400">Predicted SGPA</span><span className="text-blue-400 font-bold">{result.sgpa}</span></div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${(parseFloat(result.sgpa) / 10) * 100}%` }} className="h-full bg-blue-500 rounded-full" transition={{ duration: 1 }} /></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-2"><span className="text-slate-400">Overall CGPA</span><span className="text-emerald-400 font-black">{result.cgpa}</span></div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${(parseFloat(result.cgpa) / 10) * 100}%` }} className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full" transition={{ duration: 1, delay: 0.2 }} /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TiltWrapper>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}