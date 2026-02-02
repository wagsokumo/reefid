
import React from 'react';
import { Tab } from '../types';

interface NavigationProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: Tab.HOME, icon: 'fa-house', label: 'Home' },
    { id: Tab.SCAN, icon: 'fa-expand', label: 'Scan' },
    { id: Tab.COLLECTION, icon: 'fa-book-open', label: 'Explore' },
    { id: Tab.PRD, icon: 'fa-file-signature', label: 'PRD' },
  ];

  return (
    <nav className="fixed bottom-6 left-6 right-6 h-20 glass rounded-[32px] card-shadow flex justify-around items-center px-4 z-50">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        if (tab.id === Tab.SCAN) {
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isActive 
                ? 'bg-sky-500 text-white scale-110 rotate-90 shadow-lg shadow-sky-200' 
                : 'bg-white text-sky-500 shadow-md shadow-sky-100 hover:scale-105'
              }`}
            >
              <i className={`fas ${tab.icon} text-xl`}></i>
            </button>
          );
        }
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ${
              isActive ? 'tab-active' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <i className={`fas ${tab.icon} text-lg mb-1`}></i>
            <span className="text-[9px] font-bold uppercase tracking-widest">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
