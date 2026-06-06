import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { LineChart, Target, LayoutDashboard, Users, Database, Zap, ArrowRight, Sparkles } from "lucide-react";

// --- True 3D Tilt Card Component for Features ---
const FeatureCard = ({ feature, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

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
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group w-full perspective-1000 h-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative h-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 group-hover:border-blue-500/50 rounded-3xl p-8 transition-colors duration-300 flex flex-col items-start overflow-hidden">
        {/* Decorative background glow inside card */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />
        
        <div style={{ transform: "translateZ(50px)" }} className="mb-6 p-4 bg-slate-800/80 rounded-2xl shadow-lg shadow-blue-900/20 border border-slate-700">
          <feature.icon className={`w-8 h-8 ${feature.color}`} />
        </div>
        
        <div style={{ transform: "translateZ(30px)" }}>
          <h2 className="text-2xl font-bold mb-3 text-white">{feature.title}</h2>
          <p className="text-slate-400 leading-relaxed text-sm">{feature.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function Home() {
  const features = [
    { 
      title: "Performance Analysis", 
      desc: "View top performing students based on CGPA and analyze academic trends with precision data.", 
      icon: LineChart,
      color: "text-cyan-400"
    },
    { 
      title: "Result Prediction", 
      desc: "Predict SGPA, CGPA, grade, and pass/fail status using our smart academic data engine.", 
      icon: Target,
      color: "text-blue-500"
    },
    { 
      title: "Student Dashboard", 
      desc: "Access a seamless, immersive dashboard to explore predictions, results, and insights.", 
      icon: LayoutDashboard,
      color: "text-indigo-400"
    }
  ];

  const stats = [
    { value: "10+", label: "Students", icon: Users, color: "from-green-400 to-emerald-600" },
    { value: "5", label: "Semesters Data", icon: Database, color: "from-yellow-400 to-orange-500" },
    { value: "100%", label: "Performance Tracking", icon: Zap, color: "from-blue-400 to-cyan-500" }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[50%] -translate-x-1/2 w-[60%] h-[40%] bg-blue-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* HERO SECTION */}
      <div className="flex flex-col items-center justify-center text-center pt-32 pb-20 px-6 relative z-10 min-h-[80vh]">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-indigo-400 text-sm font-medium mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4" />
            Next-Generation Education System
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-extrabold mb-8 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-blue-600 drop-shadow-2xl">
            Student Result <br /> Portal
          </h1>
          
          <p className="text-slate-400 max-w-2xl mb-12 text-lg md:text-xl leading-relaxed">
            A smart, next-gen platform to check student performance, predict results, analyze CGPA, and view top class performers.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <Link to="/login">
              <button className="group relative w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                Login Portal
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to="/dashboard">
              <button className="w-full sm:w-auto px-8 py-4 rounded-2xl font-semibold text-slate-300 bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-slate-600 hover:text-white backdrop-blur-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2">
                <LayoutDashboard className="w-4 h-4" />
                Go to Dashboard
              </button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* FEATURES (3D Cards) */}
      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Powerful Features</h2>
          <p className="text-slate-400">Everything you need to track and predict academic success.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 perspective-1000">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="relative py-24 border-t border-slate-800/50 bg-slate-900/20 backdrop-blur-sm z-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, type: "spring", bounce: 0.4 }}
              className="flex flex-col items-center p-6 rounded-3xl bg-slate-800/30 border border-slate-700/30"
            >
              <div className="p-3 bg-slate-800/80 rounded-2xl mb-4 border border-slate-700">
                <stat.icon className="w-6 h-6 text-slate-300" />
              </div>
              <h2 className={`text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${stat.color} drop-shadow-lg mb-2`}>
                {stat.value}
              </h2>
              <p className="text-slate-400 font-medium tracking-wider uppercase text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center py-10 text-slate-500 text-sm border-t border-slate-800 relative z-10 bg-slate-950/80 backdrop-blur-md">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <p>© 2026 Student Result Portal | Premium BCA Project</p>
        </div>
        <p className="text-slate-600 text-xs">Architected for Academic Excellence</p>
      </footer>
    </div>
  );
}