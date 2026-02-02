
import React, { useState, useRef } from 'react';
import { identifyFish } from '../services/geminiService';
import { SpeciesInfo } from '../types';

interface ScannerProps {
  onResult: (result: SpeciesInfo, imageUrl: string) => void;
}

const Scanner: React.FC<ScannerProps> = ({ onResult }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = (reader.result as string).split(',')[1];
        const result = await identifyFish(base64);
        onResult(result, reader.result as string);
      } catch (err) {
        setError("Marine analysis failed. Please ensure the specimen is clearly visible.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex flex-col p-6 pt-12 pb-32 animate-fadeIn">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Species Scan</h2>
          <p className="text-slate-500 font-medium">Point your lens at the specimen</p>
        </div>
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-sky-500">
          <i className="fas fa-bolt"></i>
        </div>
      </div>

      <div className="relative w-full aspect-[4/5] bg-slate-100 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white group transition-all duration-500"
           onClick={() => !loading && fileInputRef.current?.click()}>
        
        {/* Viewfinder Corners */}
        <div className="absolute top-8 left-8 w-10 h-10 border-t-4 border-l-4 border-white/80 rounded-tl-lg z-10"></div>
        <div className="absolute top-8 right-8 w-10 h-10 border-t-4 border-r-4 border-white/80 rounded-tr-lg z-10"></div>
        <div className="absolute bottom-8 left-8 w-10 h-10 border-b-4 border-l-4 border-white/80 rounded-bl-lg z-10"></div>
        <div className="absolute bottom-8 right-8 w-10 h-10 border-b-4 border-r-4 border-white/80 rounded-br-lg z-10"></div>

        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-sky-900/60 backdrop-blur-md z-20 text-white">
            <div className="relative w-24 h-24 mb-6">
               <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-sky-400 rounded-full animate-spin"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <i className="fas fa-fish text-2xl animate-pulse"></i>
               </div>
            </div>
            <p className="text-lg font-bold tracking-wide">GEMINI AI ANALYZING</p>
            <p className="text-sm text-sky-200 mt-2">Checking biological markers...</p>
            <div className="scan-animation"></div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 bg-sky-500/10 rounded-full flex items-center justify-center mb-6 ring-4 ring-sky-500/5">
              <i className="fas fa-plus text-sky-500 text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-800">Tap to Capture</h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              Place the fish in the center of the frame for the most accurate identification
            </p>
          </div>
        )}
        
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange} 
        />
      </div>

      {error && (
        <div className="mt-8 p-4 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100 text-sm font-semibold flex items-center gap-3 animate-bounce">
          <i className="fas fa-triangle-exclamation text-lg"></i>
          {error}
        </div>
      )}

      <div className="mt-auto grid grid-cols-3 gap-4">
        <div className="bg-white/50 p-4 rounded-2xl text-center">
          <i className="fas fa-mountain-sun text-slate-400 mb-2"></i>
          <p className="text-[10px] font-bold text-slate-500 uppercase">Natural</p>
        </div>
        <div className="bg-white/50 p-4 rounded-2xl text-center ring-2 ring-sky-500">
          <i className="fas fa-fish text-sky-500 mb-2"></i>
          <p className="text-[10px] font-bold text-sky-500 uppercase">Reef Mode</p>
        </div>
        <div className="bg-white/50 p-4 rounded-2xl text-center">
          <i className="fas fa-water text-slate-400 mb-2"></i>
          <p className="text-[10px] font-bold text-slate-500 uppercase">Marine</p>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
