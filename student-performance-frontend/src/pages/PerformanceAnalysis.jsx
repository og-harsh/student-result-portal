import React from "react";
import { motion } from "framer-motion";
import { Trophy, BarChart3, Activity, AlertTriangle } from "lucide-react";

function PerformanceAnalysis() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 py-24 px-6 font-sans overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 drop-shadow-lg tracking-tight">
          Class Analytics Dashboard //[cite: 8]
        </h1>

        <motion.div variants={containerVariants} initial="hidden" animate="show" className="grid md:grid-cols-2 gap-8 perspective-1000">
          
          {/* Card 1: Top Performers */}
          <motion.div variants={itemVariants} className="group relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl overflow-hidden hover:border-purple-500/50 transition-colors duration-500">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
              <Trophy className="w-6 h-6 text-yellow-500" /> Top Performers //[cite: 8]
            </h2>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center bg-slate-800/80 p-4 rounded-xl border border-yellow-500/30 shadow-inner">
                <span className="font-semibold text-white flex items-center gap-2">🥇 Bhawika Dhanjal</span> //[cite: 8]
                <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-lg font-mono font-bold">8.09</span> //[cite: 8]
              </div>
              <div className="flex justify-between items-center bg-slate-800/80 p-4 rounded-xl border border-slate-400/30 shadow-inner">
                <span className="font-semibold text-white flex items-center gap-2">🥈 Komal Rana</span> //[cite: 8]
                <span className="bg-slate-400/20 text-slate-300 px-3 py-1 rounded-lg font-mono font-bold">8.03</span> //[cite: 8]
              </div>
              <div className="flex justify-between items-center bg-slate-800/80 p-4 rounded-xl border border-orange-500/30 shadow-inner">
                <span className="font-semibold text-white flex items-center gap-2">🥉 Aradhana Kumari</span> //[cite: 8]
                <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-lg font-mono font-bold">7.87</span> //[cite: 8]
              </div>
            </div>
          </motion.div>

          {/* Card 2: CGPA Distribution */}
          <motion.div variants={itemVariants} className="group relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl overflow-hidden hover:border-blue-500/50 transition-colors duration-500">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
              <BarChart3 className="w-6 h-6 text-blue-500" /> CGPA Distribution //[cite: 8]
            </h2>
            <div className="space-y-6 text-slate-300 font-medium mt-2">
              {[
                { label: "CGPA 8+", count: "3 Students", color: "from-emerald-400 to-teal-500", textCol: "text-emerald-400", width: "30%" }, //[cite: 8]
                { label: "CGPA 7–8", count: "5 Students", color: "from-blue-400 to-indigo-500", textCol: "text-blue-400", width: "50%" }, //[cite: 8]
                { label: "CGPA 6–7", count: "2 Students", color: "from-yellow-400 to-orange-500", textCol: "text-yellow-400", width: "20%" } //[cite: 8]
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2 text-sm">
                    <span className={item.textCol}>{item.label}</span>
                    <span className="text-slate-400">{item.count}</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: item.width }} transition={{ duration: 1, delay: 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${item.color}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Class Metrics */}
          <motion.div variants={itemVariants} className="group relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl hover:border-emerald-500/50 transition-colors duration-500">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
              <Activity className="w-6 h-6 text-emerald-500" /> Class Metrics //[cite: 8]
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center mt-4">
              {[
                { label: "Average", value: "7.42", color: "text-blue-400" }, //[cite: 8]
                { label: "Highest", value: "8.09", color: "text-emerald-400" }, //[cite: 8]
                { label: "Lowest", value: "6.21", color: "text-red-400" } //[cite: 8]
              ].map((metric, idx) => (
                <div key={idx} className="bg-slate-800/50 border border-slate-700 p-5 rounded-2xl hover:bg-slate-800 transition-colors">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">{metric.label}</p>
                  <p className={`text-3xl font-black ${metric.color} font-mono`}>{metric.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Attendance Impact */}
          <motion.div variants={itemVariants} className="group relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-8 rounded-3xl shadow-2xl hover:border-red-500/50 transition-colors duration-500">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 border-b border-slate-800 pb-4">
              <AlertTriangle className="w-6 h-6 text-orange-500" /> Attendance Impact //[cite: 8]
            </h2>
            <div className="space-y-5 mt-2">
              <div className="flex items-start gap-4 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">📈</div> //[cite: 8]
                <p className="text-slate-300 text-sm leading-relaxed">Students maintaining attendance <b className="text-emerald-400">above 80%</b> consistently manifest superior academic yields and higher SGPA margins. //[cite: 8]</p>
              </div>
              <div className="flex items-start gap-4 p-4 bg-red-500/5 border border-red-500/20 rounded-2xl">
                <div className="p-2 bg-red-500/20 text-red-400 rounded-xl">📉</div> //[cite: 8]
                <p className="text-slate-300 text-sm leading-relaxed">Attendance thresholds <b className="text-red-400">below 60%</b> directly correlate with significant drops in semester grade performances. //[cite: 8]</p>
              </div>
            </div>
          </motion.div>

        </motion.div>
      </motion.div>
    </div>
  );
}

export default PerformanceAnalysis;