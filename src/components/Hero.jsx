import { motion } from 'framer-motion';
import ThreeScene from './ThreeScene';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function Hero() {
  return (
    <section 
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6 bg-gradient-to-b from-dark-bg via-dark-bg to-dark-surface"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-6xl md:text-7xl font-bold font-mono mb-6 leading-tight"
          >
            Hey, I'm <br />
            <span className="text-accent-emerald">Your Name</span>
          </motion.h1>
          
          <motion.h2 
            variants={itemVariants}
            className="text-2xl md:text-3xl text-dark-text/70 mb-6 font-light"
          >
            Full-stack developer & creative technologist
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-dark-text/60 mb-8 leading-relaxed max-w-md"
          >
            I build fast, beautiful web experiences using React, Three.js, and modern technologies. 
            Passionate about clean code and creative animations.
          </motion.p>
          
          <motion.div 
            variants={itemVariants}
            className="flex gap-4"
          >
            <button className="px-8 py-3 bg-accent-emerald text-dark-bg rounded-lg font-bold hover:bg-accent-emerald/90 transition-colors">
              View Projects
            </button>
            <button className="px-8 py-3 border border-accent-emerald text-accent-emerald rounded-lg font-bold hover:bg-accent-emerald/10 transition-colors">
              Contact Me
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:block h-[500px] rounded-2xl overflow-hidden"
        >
          <ThreeScene />
        </motion.div>
      </div>
    </section>
  );
}