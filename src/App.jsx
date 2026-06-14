import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CountryCard from './components/CountryCard';
import AircraftModal from './components/AircraftModal';
import { countriesData } from './data';
import { Search, SlidersHorizontal } from 'lucide-react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);

  const filteredCountries = useMemo(() => {
    return countriesData.filter(country =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.military.some(a => a.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      country.private.some(a => a.name.toLowerCase().includes(searchTerm.toLowerCase()))
    ).sort((a, b) => a.rank - b.rank);
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-aero-blue text-white selection:bg-aero-yellow selection:text-aero-blue">
      <Navbar />

      <main className="max-w-7xl mx-auto pb-20">
        <Hero />

        {/* Search Bar */}
        <div className="px-6 mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by country or aircraft model..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-aero-yellow/50 transition-all text-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-white/5 rounded-xl transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Countries Grid */}
        <div className="px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCountries.map(country => (
            <CountryCard
              key={country.id}
              country={country}
              onClick={setSelectedCountry}
            />
          ))}
        </div>

        {filteredCountries.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No aircraft or countries found matching your search.</p>
          </div>
        )}
      </main>

      <AircraftModal
        country={selectedCountry}
        onClose={() => setSelectedCountry(null)}
      />

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6 text-center">
        <p className="text-gray-500 text-sm">
          © 2024 AERO STREAM. DATA SOURCES: GLOBAL FIREPOWER & PRIVATE AVIATION REGISTRIES.
        </p>
      </footer>
    </div>
  );
}

export default App;
