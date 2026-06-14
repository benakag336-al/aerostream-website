import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, Users } from 'lucide-react';

const AircraftModal = ({ country, onClose }) => {
  if (!country) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-aero-blue border border-aero-yellow/30 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-aero-yellow hover:text-black transition-colors z-10"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-6xl">{country.flag}</span>
              <div>
                <h2 className="text-4xl font-black">{country.name}</h2>
                <p className="text-aero-yellow font-mono">RANKED #{country.rank} GLOBALLY</p>
              </div>
            </div>

            <section className="mb-12">
              <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
                <Shield className="text-aero-yellow w-5 h-5" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Military Fleet</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {country.military.map((aircraft, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-lg font-bold text-white/90">{aircraft.name}</h4>
                    <p className="text-sm text-aero-yellow/80 font-mono mb-2">{aircraft.type}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {aircraft.images.map((img, i) => (
                        <div key={i} className="relative group overflow-hidden rounded-xl aspect-video bg-black/40">
                          <img
                            src={img}
                            alt={aircraft.name}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-aero-blue/20 mix-blend-overlay" />
                          {/* AI Scanning Line */}
                          <motion.div
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-[2px] bg-aero-yellow/50 shadow-[0_0_10px_#facc15] z-10"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
                <Users className="text-aero-yellow w-5 h-5" />
                <h3 className="text-xl font-bold uppercase tracking-widest">Private & State Fleet</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {country.private.map((aircraft, idx) => (
                  <div key={idx} className="space-y-4">
                    <h4 className="text-lg font-bold text-white/90">{aircraft.name}</h4>
                    <p className="text-sm text-aero-yellow/80 font-mono mb-2">{aircraft.type}</p>
                    <div className="grid grid-cols-1 gap-2">
                      {aircraft.images.map((img, i) => (
                        <div key={i} className="relative group overflow-hidden rounded-xl aspect-video bg-black/40">
                          <img
                            src={img}
                            alt={aircraft.name}
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          />
                          <div className="absolute inset-0 bg-aero-blue/20 mix-blend-overlay" />
                          <motion.div
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-[2px] bg-aero-yellow/50 shadow-[0_0_10px_#facc15] z-10"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AircraftModal;
