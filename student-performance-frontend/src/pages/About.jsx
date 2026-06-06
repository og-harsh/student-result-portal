import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Mail, Globe, Briefcase, Sparkles, Code2, Database } from "lucide-react";

// User's original image imports
import bhawika from "../assets/bhawika.png";
import ritika from "../assets/Ritika.jpeg";
import suhani from "../assets/Suhani.jpeg";
import taniya from "../assets/Taniya.jpeg";

// --- 3D Tilt Card Component for Team Members ---
const TeamCard = ({ member }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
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
      className="relative group w-72 perspective-1000"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 hover:border-blue-500/50 rounded-3xl p-8 text-center flex flex-col items-center gap-4 transition-colors duration-300">
        
        {/* Profile Image with 3D Pop Effect */}
        <div 
          style={{ transform: "translateZ(50px)" }} 
          className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-blue-500/30"
        >
          <img 
            src={member.img} 
            alt={member.name} 
            className="w-full h-full object-cover rounded-full border-4 border-slate-900"
          />
        </div>

        {/* Text Content */}
        <div style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-1">
            {member.name}
          </h3>
          <p className="text-blue-400 text-sm font-medium tracking-wide mb-4 uppercase">Software Engineer</p>
          
          <a 
            href={`mailto:${member.email}`}
            className="inline-flex items-center justify-center gap-2 w-full bg-slate-800/80 hover:bg-blue-600/20 text-slate-300 hover:text-blue-400 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 border border-slate-700 hover:border-blue-500/30"
          >
            <Mail className="w-4 h-4" />
            <span className="truncate max-w-[150px]">{member.email}</span>
          </a>
        </div>

        {/* Social Icons mapped to 3D plane */}
        <div style={{ transform: "translateZ(40px)" }} className="flex gap-4 mt-2">
          <button className="p-2 bg-slate-800 rounded-full hover:bg-slate-700 hover:text-white transition-colors text-slate-400">
            <Globe className="w-5 h-5" />
          </button>
          <button className="p-2 bg-slate-800 rounded-full hover:bg-blue-600 hover:text-white transition-colors text-slate-400">
            <Briefcase className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Page Component ---
function About() {
  const teamData = [
    { name: "Bhawika", img: bhawika, email: "bhawikadhanjal@gmail.com" },
    { name: "Ritika", img: ritika, email: "ritika76967@gmail.com" },
    { name: "Suhani", img: suhani, email: "suhanidogra30@gmail.com" },
    { name: "Taniya", img: taniya, email: "balvirkaur1082@gmail.com" }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Background Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-blue-400 text-sm font-medium mb-6"
          >
            <Sparkles className="w-4 h-4" />
            Next-Gen Academic Tool
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-blue-100 to-blue-500 mb-8 pb-2 tracking-tight">
            Decoding Academic <br /> Excellence
          </h1>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 backdrop-blur-md shadow-2xl"
            >
              <Database className="w-8 h-8 text-cyan-400 mb-4" />
              <h2 className="text-xl font-semibold text-white mb-3">Predictive Analysis</h2>
              <p className="text-slate-400 leading-relaxed text-sm">
                The Student Result Portal leverages historical academic data to help students predict future results, clarify their progress, and make smarter academic decisions for upcoming semesters.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-slate-900/40 p-8 rounded-3xl border border-slate-800 backdrop-blur-md shadow-2xl"
            >
              <Code2 className="w-8 h-8 text-blue-500 mb-4" />
              <h2 className="text-xl font-semibold text-white mb-3">Modern Stack</h2>
              <p className="text-slate-400 leading-relaxed text-sm">
                Engineered using modern technologies like React for a dynamic, immersive frontend interface and Python for robust backend logic, pinpointing weaknesses accurately.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Meet the Engineers</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">The brilliant minds behind the architecture and development of the Student Result Portal.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-10">
            {teamData.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <TeamCard member={member} />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default About;