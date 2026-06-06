import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Search, User, Calendar, GraduationCap, Activity, AlertCircle, Loader2, Award, BookOpen } from "lucide-react";

// --- 3D Tilt Wrapper Component ---
const TiltWrapper = ({ children, className }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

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
      className={`relative perspective-1000 ${className}`}
    >
      {children}
    </motion.div>
  );
};

// --- Main Dashboard Component ---
function Dashboard() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [semester, setSemester] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingStudents, setIsFetchingStudents] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/students")
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setIsFetchingStudents(false);
      })
      .catch(() => {
        setError("Failed to connect to backend server");
        setIsFetchingStudents(false);
      });
  }, []);

  const searchResult = async () => {
    if (name === "" || semester === "") {
      setError("Please select both student and semester");
      return;
    }
    
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, semester })
      });
      const data = await response.json();
      
      // Artificial delay for smooth animation demonstration (Optional)
      await new Promise(r => setTimeout(r, 600));

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("Server not responding. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30 flex flex-col items-center pt-24 px-6">
      
      {/* Background Grid & Ambient Glow (Consistent with About page) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-cyan-400 text-sm font-medium mb-4">
          <Activity className="w-4 h-4" />
          Predictive Analysis Engine
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
          Student Workspace
        </h1>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-10 items-start w-full max-w-5xl justify-center z-10">
        
        {/* --- Left Panel: Input Form --- */}
        <TiltWrapper className="w-full lg:w-[400px]">
          <div className="bg-slate-900/60 backdrop-blur-2xl border border-slate-700/50 hover:border-blue-500/30 p-8 rounded-3xl shadow-2xl transition-colors duration-500 relative overflow-hidden group">
            
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div style={{ transform: "translateZ(30px)" }} className="relative">
              <h2 className="text-2xl font-bold mb-8 text-white flex items-center gap-3">
                <Search className="text-blue-400 w-6 h-6" />
                Query Data
              </h2>

              {/* Student Dropdown */}
              <div className="relative mb-5">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <select
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isFetchingStudents}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer disabled:opacity-50"
                >
                  <option value="" disabled>Select Student Identity</option>
                  {students.map((s, i) => (<option key={i} value={s}>{s}</option>))}
                </select>
              </div>

              {/* Semester Dropdown */}
              <div className="relative mb-8">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select Academic Semester</option>
                  {["1st", "2nd", "3rd", "4th", "5th", "6th"].map(sem => (
                    <option key={sem} value={sem}>{sem} Semester</option>
                  ))}
                </select>
              </div>

              <button
                onClick={searchResult}
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Analyze Performance"}
              </button>

              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: "auto", marginTop: 16 }} 
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 text-red-400 bg-red-500/10 border border-red-500/20 px-4 py-3 rounded-xl text-sm font-medium">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <p>{error}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </TiltWrapper>

        {/* --- Right Panel: 3D Result Card --- */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="w-full lg:w-[450px]"
            >
              <TiltWrapper>
                <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                  
                  {/* Decorative Result Background Element */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl" />

                  <div style={{ transform: "translateZ(40px)" }} className="relative">
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                      <div>
                        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                          <GraduationCap className="w-6 h-6 text-cyan-400" />
                          Academic Profile
                        </h3>
                        <p className="text-slate-400 text-sm mt-1">{result.Name} • {result.Semester} Sem</p>
                      </div>
                      
                      {/* Status Badge */}
                      <div className={`px-4 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1.5 ${
                        result.Status === 'Pass' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-red-500/10 text-red-400 border border-red-500/30'
                      }`}>
                        <div className={`w-2 h-2 rounded-full animate-pulse ${result.Status === 'Pass' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                        {result.Status}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
                        <p className="text-slate-400 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5"><BookOpen className="w-3 h-3"/> Total Marks</p>
                        <p className="text-2xl font-mono text-white">{result["Total Marks"]}</p>
                      </div>
                      <div className="bg-slate-800/40 p-4 rounded-2xl border border-slate-700/50">
                        <p className="text-slate-400 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5"><Award className="w-3 h-3"/> Grade</p>
                        <p className="text-2xl font-bold text-yellow-400">{result.Grade}</p>
                      </div>
                    </div>

                    {/* Progress Bars for SGPA / CGPA */}
                    <div className="space-y-5">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-300 font-medium">SGPA</span>
                          <span className="text-blue-400 font-bold">{result.SGPA} / 10</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(parseFloat(result.SGPA) / 10) * 100}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-300 font-medium">CGPA</span>
                          <span className="text-emerald-400 font-bold">{result.CGPA} / 10</span>
                        </div>
                        <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(parseFloat(result.CGPA) / 10) * 100}%` }}
                            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-800 flex justify-between items-center text-sm">
                      <span className="text-slate-400">Attendance Tracker</span>
                      <span className="text-white font-mono bg-slate-800 px-3 py-1 rounded-md border border-slate-700">
                        {result.Attendance}
                      </span>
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

export default Dashboard;