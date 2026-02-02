
import React from 'react';
import { SpeciesInfo } from '../types';

interface ResultDisplayProps {
  species: SpeciesInfo;
  imageUrl: string;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ species, imageUrl, onReset }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800&q=80';
  };

  return (
    <div className="min-h-screen bg-white pb-32 animate-fadeIn">
      {/* Hero Header */}
      <div className="relative h-[45vh] w-full">
        <img 
          src={imageUrl} 
          alt={species.commonName} 
          onError={handleImageError}
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
        
        <button 
          onClick={onReset}
          className="absolute top-12 left-6 w-12 h-12 glass text-white rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all active:scale-90"
        >
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="absolute bottom-10 left-8 right-8 text-white">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-sky-500 rounded-full text-[10px] font-black uppercase tracking-wider">Identified Specimen</span>
            <span className={`px-3 py-1 ${species.reefSafe ? 'bg-emerald-500' : 'bg-orange-500'} rounded-full text-[10px] font-black uppercase tracking-wider`}>
              {species.reefSafe ? 'Reef Safe' : 'Care Required'}
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight mb-1">{species.commonName}</h1>
          <p className="text-lg italic text-white/70 font-medium">{species.scientificName}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 -mt-6 bg-white rounded-t-[40px] relative z-10 space-y-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 rounded-3xl text-center">
            <i className="fas fa-dna text-sky-500 mb-2"></i>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Family</span>
            <p className="font-bold text-slate-800 text-xs truncate px-1">{species.family}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-3xl text-center">
            <i className="fas fa-heart text-rose-500 mb-2"></i>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Care</span>
            <p className="font-bold text-slate-800 text-xs">{species.careLevel}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-3xl text-center">
            <i className="fas fa-ruler-horizontal text-emerald-500 mb-2"></i>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Size</span>
            <p className="font-bold text-slate-800 text-xs">{species.maxSize}</p>
          </div>
        </div>

        {/* Info Sections */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-2">
            <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center text-sky-600">
              <i className="fas fa-info-circle"></i>
            </div>
            <h3 className="font-extrabold text-slate-900 tracking-tight">Biological Overview</h3>
          </div>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <div className="bg-slate-50/50 p-5 rounded-3xl">
              <strong className="text-slate-900 text-sm block mb-1">Habitat & Origin</strong>
              <p className="text-sm">{species.habitat}</p>
            </div>
            <div className="bg-slate-50/50 p-5 rounded-3xl">
              <strong className="text-slate-900 text-sm block mb-1">Dietary Habits</strong>
              <p className="text-sm">{species.diet}</p>
            </div>
          </div>
        </section>

        {/* Fun Fact Card */}
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-[32px] text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <i className="fas fa-quote-left text-white/20 text-4xl absolute top-6 left-6"></i>
          <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-3 relative z-10">Did You Know?</h4>
          <p className="text-lg font-medium leading-relaxed italic relative z-10">"{species.funFact}"</p>
        </div>

        {/* Resources */}
        {species.groundingLinks && species.groundingLinks.length > 0 && (
          <section className="space-y-4">
            <h3 className="font-extrabold text-slate-900 tracking-tight px-1">Scientific Resources</h3>
            <div className="space-y-3">
              {species.groundingLinks.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-3xl hover:border-sky-500 transition-all hover:shadow-lg hover:shadow-sky-50 group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-sky-50 group-hover:text-sky-600 transition-colors">
                      <i className="fas fa-book-atlas"></i>
                    </div>
                    <span className="font-bold text-slate-700 text-sm">{link.title}</span>
                  </div>
                  <i className="fas fa-arrow-right text-slate-300 group-hover:text-sky-500 transform group-hover:translate-x-1 transition-all"></i>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ResultDisplay;
