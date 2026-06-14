import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative py-20 px-6 text-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.1)_0%,transparent_70%)]" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
          GLOBAL AIR <span className="text-aero-yellow">SUPERIORITY</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Comprehensive database of military aircraft and private airbus fleets,
          ranked by global influence and technological advancement.
        </p>
      </motion.div>
      <div className="flex justify-center gap-4">
        <div className="h-[2px] w-24 bg-aero-yellow self-center" />
        <span className="text-aero-yellow font-mono tracking-widest uppercase">Data Stream Active</span>
        <div className="h-[2px] w-24 bg-aero-yellow self-center" />
      </div>
    </div>
  );
};

export default Hero;
