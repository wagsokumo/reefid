
import React, { useState, useEffect, useMemo } from 'react';
import Navigation from './components/Navigation';
import Scanner from './components/Scanner';
import ResultDisplay from './components/ResultDisplay';
import PRDView from './components/PRDView';
import { Tab, IdentificationHistory, SpeciesInfo } from './types';

// Expanded Mock Database with high-quality, verified Unsplash photography
const MARINE_DATABASE: SpeciesInfo[] = [
  {
    commonName: 'Ocellaris Clownfish',
    scientificName: 'Amphiprion ocellaris',
    family: 'Pomacentridae',
    habitat: 'Coral reefs and lagoons in the Indo-Pacific.',
    diet: 'Omnivorous: zooplankton, copepods, and algae.',
    maxSize: '4 inches',
    funFact: 'All ocellaris clownfish are born male. They have the ability to switch their sex, but only to become the dominant female in a group.',
    careLevel: 'Easy',
    reefSafe: true,
    wikiImageUrl: 'https://images.unsplash.com/photo-1544551763-47a0159c92b2?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Regal Blue Tang',
    scientificName: 'Paracanthurus hepatus',
    family: 'Acanthuridae',
    habitat: 'Found throughout the Indo-Pacific in clear, current-swept waters over seaward reefs.',
    diet: 'Herbivorous: primarily grazes on algae.',
    maxSize: '12 inches',
    funFact: 'They have sharp, venomous spines on the base of their tail that they use for defense against predators.',
    careLevel: 'Moderate',
    reefSafe: true,
    wikiImageUrl: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Yellow Tang',
    scientificName: 'Zebrasoma flavescens',
    family: 'Acanthuridae',
    habitat: 'Native to the reefs of Hawaii and other parts of the Pacific Ocean.',
    diet: 'Herbivorous: mostly filamentous algae.',
    maxSize: '8 inches',
    funFact: 'During the night, the yellow color fades slightly and a prominent brownish patch develops in the middle with a horizontal white band.',
    careLevel: 'Easy',
    reefSafe: true,
    wikiImageUrl: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Moorish Idol',
    scientificName: 'Zanclus cornutus',
    family: 'Zanclidae',
    habitat: 'Widespread in the tropical Indo-Pacific; found on reef flats and seaward reefs.',
    diet: 'Omnivorous: sponges, tunicates, and other invertebrates.',
    maxSize: '9 inches',
    funFact: 'They are notoriously difficult to keep in captivity because of their highly specialized dietary requirements.',
    careLevel: 'Expert',
    reefSafe: false,
    wikiImageUrl: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Flame Angelfish',
    scientificName: 'Centropyge loricula',
    family: 'Pomacanthidae',
    habitat: 'Tropical reefs of the Pacific Ocean, often found in rubble areas.',
    diet: 'Omnivorous: algae and small crustaceans.',
    maxSize: '4 inches',
    funFact: 'One of the most popular dwarf angelfish in the hobby due to its stunning red-orange coloration.',
    careLevel: 'Moderate',
    reefSafe: false,
    wikiImageUrl: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Mandarin Dragonet',
    scientificName: 'Synchiropus splendidus',
    family: 'Callionymidae',
    habitat: 'Found in sheltered lagoons and inshore reefs among coral rubble.',
    diet: 'Carnivorous: strictly feeds on tiny crustaceans like copepods.',
    maxSize: '3 inches',
    funFact: 'They lack scales and instead produce a foul-smelling, toxic mucus that protects them from predators and parasites.',
    careLevel: 'Expert',
    reefSafe: true,
    wikiImageUrl: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Volitan Lionfish',
    scientificName: 'Pterois volitans',
    family: 'Scorpaenidae',
    habitat: 'Native to the Indo-Pacific but highly invasive in the Atlantic and Caribbean.',
    diet: 'Carnivorous: hunts small fish and invertebrates using ambush tactics.',
    maxSize: '15 inches',
    funFact: 'Their beautiful flowing fins contain venomous spines that can deliver a painful (though rarely fatal) sting to humans.',
    careLevel: 'Moderate',
    reefSafe: false,
    wikiImageUrl: 'https://images.unsplash.com/photo-1520239032346-7c42ce476b53?auto=format&fit=crop&w=800&q=80'
  },
  {
    commonName: 'Banggai Cardinalfish',
    scientificName: 'Pterapogon kauderni',
    family: 'Apogonidae',
    habitat: 'Endemic to the Banggai Islands in Indonesia; found in shallow waters.',
    diet: 'Carnivorous: small planktonic organisms.',
    maxSize: '3 inches',
    funFact: 'The male is a mouthbrooder, carrying the eggs in his mouth for about 20 days until they hatch.',
    careLevel: 'Easy',
    reefSafe: true,
    wikiImageUrl: 'https://images.unsplash.com/photo-1629898084428-f60408f6097d?auto=format&fit=crop&w=800&q=80'
  }
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [history, setHistory] = useState<IdentificationHistory[]>([]);
  const [currentResult, setCurrentResult] = useState<{species: SpeciesInfo, url: string} | null>(null);
  
  // Wiki Specific State
  const [wikiSearchQuery, setWikiSearchQuery] = useState('');
  const [selectedWikiFish, setSelectedWikiFish] = useState<SpeciesInfo | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('reefid_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const saveToHistory = (species: SpeciesInfo, imageUrl: string) => {
    const newItem: IdentificationHistory = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      imageUrl,
      species
    };
    const newHistory = [newItem, ...history];
    setHistory(newHistory);
    localStorage.setItem('reefid_history', JSON.stringify(newHistory));
    setCurrentResult({ species, url: imageUrl });
  };

  const filteredDatabase = useMemo(() => {
    if (!wikiSearchQuery) return MARINE_DATABASE;
    const query = wikiSearchQuery.toLowerCase();
    return MARINE_DATABASE.filter(fish => 
      fish.commonName.toLowerCase().includes(query) || 
      fish.scientificName.toLowerCase().includes(query) ||
      fish.family.toLowerCase().includes(query)
    );
  }, [wikiSearchQuery]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=400&q=80';
  };

  const renderContent = () => {
    if (currentResult && activeTab === Tab.SCAN) {
      return (
        <ResultDisplay 
          species={currentResult.species} 
          imageUrl={currentResult.url} 
          onReset={() => setCurrentResult(null)} 
        />
      );
    }

    if (selectedWikiFish && activeTab === Tab.COLLECTION) {
      return (
        <ResultDisplay 
          species={selectedWikiFish} 
          imageUrl={selectedWikiFish.wikiImageUrl || 'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=800'} 
          onReset={() => setSelectedWikiFish(null)} 
        />
      );
    }

    switch (activeTab) {
      case Tab.HOME:
        return (
          <div className="p-6 pt-12 pb-32 space-y-8 max-w-lg mx-auto animate-fadeIn">
            <header className="flex justify-between items-end">
              <div>
                <span className="text-sky-500 font-black text-xs uppercase tracking-widest block mb-1">Explorer Edition</span>
                <h1 className="text-4xl font-extrabold text-slate-900 tracking-tighter">ReefID</h1>
              </div>
              <div className="w-14 h-14 glass rounded-3xl flex items-center justify-center text-sky-500 border border-white shadow-xl shadow-sky-100 overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Diver" alt="User" className="w-full h-full object-cover" />
              </div>
            </header>

            <div className="bg-white p-6 rounded-[32px] card-shadow flex items-center justify-around border border-white">
              <div className="text-center">
                <span className="block text-2xl font-black text-slate-900">{history.length}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Discoveries</span>
              </div>
              <div className="w-px h-8 bg-slate-100"></div>
              <div className="text-center">
                <span className="block text-2xl font-black text-slate-900">{new Set(history.map(h => h.species.family)).size}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Families</span>
              </div>
              <div className="w-px h-8 bg-slate-100"></div>
              <div className="text-center">
                <span className="block text-2xl font-black text-slate-900">12%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completion</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-500 to-teal-400 rounded-[40px] p-8 text-white shadow-2xl shadow-sky-200 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700"></div>
              <h2 className="text-2xl font-black mb-2 relative z-10">New Encounter?</h2>
              <p className="text-sky-50 text-sm mb-6 opacity-90 relative z-10 leading-relaxed max-w-[200px]">
                Capture and identify marine life instantly with our latest Gemini AI models.
              </p>
              <button 
                onClick={() => setActiveTab(Tab.SCAN)}
                className="bg-white text-sky-600 px-6 py-3 rounded-2xl text-sm font-black shadow-lg shadow-sky-900/20 active:scale-95 transition-all relative z-10"
              >
                Launch Lens <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </div>

            <section className="space-y-5">
              <div className="flex justify-between items-center px-1">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Recent Activity</h3>
                {history.length > 0 && (
                   <button 
                     onClick={() => { if(confirm('Clear all logs?')) { setHistory([]); localStorage.removeItem('reefid_history'); } }}
                     className="text-xs font-bold text-slate-400 hover:text-rose-500 transition-colors"
                   >
                     Reset Logs
                   </button>
                )}
              </div>
              
              {history.length === 0 ? (
                <div className="bg-white/40 rounded-[32px] p-12 text-center border-2 border-dashed border-sky-100">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-sky-200 shadow-sm animate-float">
                    <i className="fas fa-camera-rotate text-2xl"></i>
                  </div>
                  <p className="text-slate-500 font-bold mb-1">Your Reef Log is empty</p>
                  <p className="text-slate-400 text-xs px-6">Explore the ocean and scan your first specimen to start building your collection.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {history.slice(0, 5).map((item) => (
                    <div 
                      key={item.id} 
                      onClick={() => {
                        setCurrentResult({ species: item.species, url: item.imageUrl });
                        setActiveTab(Tab.SCAN);
                      }}
                      className="bg-white p-4 rounded-[28px] card-shadow border border-white flex items-center gap-4 cursor-pointer active:scale-95 transition-all group"
                    >
                      <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-100 shadow-inner">
                        <img 
                          src={item.imageUrl} 
                          alt={item.species.commonName} 
                          onError={handleImageError}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="font-extrabold text-slate-800 truncate mb-0.5">{item.species.commonName}</p>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                          {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.species.reefSafe ? 'bg-emerald-50 text-emerald-500' : 'bg-orange-50 text-orange-500'}`}>
                         <i className={`fas ${item.species.reefSafe ? 'fa-check-circle' : 'fa-circle-exclamation'}`}></i>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        );
      case Tab.SCAN:
        return <Scanner onResult={saveToHistory} />;
      case Tab.COLLECTION:
        return (
          <div className="p-8 pt-16 pb-32 animate-fadeIn max-w-lg mx-auto">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tighter mb-2">Marine Explorer</h1>
            <p className="text-slate-500 mb-8 font-medium">Digital encyclopedia of the deep</p>
            
            <div className="relative mb-8">
              <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-300"></i>
              <input 
                type="text" 
                value={wikiSearchQuery}
                onChange={(e) => setWikiSearchQuery(e.target.value)}
                placeholder="Search species, scientific name, or family..." 
                className="w-full h-16 pl-14 pr-6 bg-white rounded-[24px] card-shadow border-none focus:ring-2 focus:ring-sky-500 transition-all font-medium text-slate-700"
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {filteredDatabase.length > 0 ? (
                filteredDatabase.map((fish) => (
                  <div 
                    key={fish.scientificName} 
                    onClick={() => setSelectedWikiFish(fish)}
                    className="bg-white p-5 rounded-[32px] card-shadow border border-white flex items-center gap-5 group cursor-pointer hover:bg-slate-50 transition-all active:scale-95"
                  >
                    <div className="w-14 h-14 rounded-[20px] overflow-hidden flex-shrink-0 bg-slate-100 shadow-sm border border-sky-100 group-hover:scale-105 transition-all">
                      <img 
                        src={fish.wikiImageUrl} 
                        alt={fish.commonName} 
                        onError={handleImageError}
                        className="w-full h-full object-cover" 
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <h4 className="font-extrabold text-slate-800 text-lg leading-tight truncate">{fish.commonName}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{fish.family}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-sky-500 transition-colors">
                      <i className="fas fa-chevron-right text-xs"></i>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-slate-400">
                  <i className="fas fa-magnifying-glass-minus text-4xl mb-4 block opacity-20"></i>
                  <p className="font-bold">No results found for "{wikiSearchQuery}"</p>
                  <p className="text-xs mt-2">Try searching for a broad term like "Tang" or "Clownfish"</p>
                </div>
              )}
            </div>
          </div>
        );
      case Tab.PRD:
        return <PRDView />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-sky-50 overflow-x-hidden">
      {renderContent()}
      <Navigation activeTab={activeTab} setActiveTab={(tab) => {
        setActiveTab(tab);
        if (tab !== Tab.SCAN) setCurrentResult(null);
        if (tab !== Tab.COLLECTION) {
          setSelectedWikiFish(null);
          setWikiSearchQuery('');
        }
      }} />
    </div>
  );
};

export default App;
