import React, { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Trophy, Medal, Award, Sparkles, Loader2 } from "lucide-react";

// --- 3D Tilt Wrapper Component ---
const TiltWrapper = ({ children }) => {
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
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative perspective-1000 w-full md:w-72"
    >
      {children}
    </motion.div>
  );
};

function Performance() {
  const [students, setStudents] = useState([]); //[cite: 7]
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/top3") //[cite: 7]
      .then(res => res.json()) //[cite: 7]
      .then(data => {
        setStudents(data); //[cite: 7]
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  const themeStyles = [
    { card: "from-yellow-400/90 to-yellow-600/90 text-slate-900 border-yellow-300", icon: Trophy, glow: "bg-yellow-500/30" },
    { card: "from-slate-300/90 to-slate-500/90 text-slate-900 border-slate-300", icon: Medal, glow: "bg-slate-400/30" },
    { card: "from-orange-500/90 to-orange-700/90 text-white border-orange-500", icon: Award, glow: "bg-orange-500/30" }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans pt-24 pb-20 px-6 flex flex-col items-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[10%] w-[50%] h-[30%] bg-yellow-600/10 rounded-full blur-[150px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center z-10 mb-16">
        <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-lg mb-4">
          Performance Analysis //[cite: 7]
        </h2>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-yellow-400 text-sm font-bold tracking-widest uppercase">
          <Sparkles className="w-4 h-4" /> Hall of Fame //[cite: 7]
        </div>
      </motion.div>

      {isLoading ? (
        <div className="flex flex-col items-center text-slate-400 z-10 mt-10">
          <Loader2 className="w-10 h-10 animate-spin text-yellow-500 mb-4" />
          <p>Fetching Leaderboard...</p>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10 max-w-6xl w-full z-10 md:items-end">
          {students.map((s, i) => {
            const theme = themeStyles[i] || themeStyles[1];
            const Icon = theme.icon;
            const isFirst = i === 0;

            return (
              <motion.div
                key={i} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 0.6, type: "spring" }}
                className={`w-full md:w-auto ${isFirst ? 'md:-translate-y-8 order-first md:order-none' : ''}`}
              >
                <TiltWrapper>
                  <div className={`relative group backdrop-blur-xl border-2 rounded-[2rem] p-8 text-center transition-all duration-500 bg-gradient-to-br ${theme.card}`}>
                    <div className={`absolute inset-0 rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${theme.glow}`} />
                    <div style={{ transform: "translateZ(50px)" }} className="relative flex flex-col items-center">
                      <div className="w-20 h-20 rounded-full bg-black/10 border border-black/10 backdrop-blur-sm flex items-center justify-center mb-6 shadow-inner">
                        <Icon className="w-10 h-10 drop-shadow-md" />
                      </div>
                      <h4 className="text-2xl font-black mb-4 drop-shadow-md">{s.name}</h4> //[cite: 7]
                      <div className="px-5 py-2.5 rounded-xl bg-black/15 backdrop-blur-md border border-black/10 shadow-inner">
                        <span className="text-xs uppercase opacity-80 block mb-1 font-bold">CGPA</span> //[cite: 7]
                        <p className="font-mono text-3xl font-black tracking-tight">{s.cgpa}</p> //[cite: 7]
                      </div>
                    </div>
                  </div>
                </TiltWrapper>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Performance;