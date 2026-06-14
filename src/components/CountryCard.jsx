import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

const CountryCard = ({ country, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-white/5 border border-white/10 p-6 rounded-2xl cursor-pointer hover:border-aero-yellow/50 transition-all group"
      onClick={() => onClick(country)}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{country.flag}</span>
          <div>
            <h3 className="text-xl font-bold">{country.name}</h3>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Global Rank</p>
          </div>
        </div>
        <div className="flex items-center gap-1 bg-aero-yellow/10 px-3 py-1 rounded-full border border-aero-yellow/20">
          <Trophy className="w-4 h-4 text-aero-yellow" />
          <span className="font-bold text-aero-yellow">#{country.rank}</span>
        </div>
      </div>

      <p className="text-sm text-gray-400 mb-6 line-clamp-2">
        {country.description}
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/20 p-3 rounded-lg">
          <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Military</p>
          <p className="text-sm font-mono">{country.military.length} Assets</p>
        </div>
        <div className="bg-black/20 p-3 rounded-lg">
          <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Private</p>
          <p className="text-sm font-mono">{country.private.length} Assets</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs text-aero-yellow font-bold uppercase tracking-tighter">View Profile</span>
        <div className="w-8 h-1 bg-aero-yellow rounded-full" />
      </div>
    </motion.div>
  );
};

export default CountryCard;
