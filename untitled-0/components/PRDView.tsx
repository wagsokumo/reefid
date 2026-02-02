
import React from 'react';

const PRDView: React.FC = () => {
  return (
    <div className="p-6 pb-24 max-w-2xl mx-auto space-y-8 animate-fadeIn">
      <header>
        <h1 className="text-3xl font-bold text-sky-900">ReefID PRD</h1>
        <p className="text-slate-500 mt-2">Product Requirement Document v1.0</p>
      </header>

      <section>
        <h2 className="text-xl font-semibold text-sky-800 border-b border-sky-100 pb-2 mb-4">1. Product Vision</h2>
        <p className="text-slate-600 leading-relaxed">
          ReefID aims to be the premier companion for scuba divers, snorkelers, and reef aquarium hobbyists. By leveraging Gemini's multi-modal intelligence, we bridge the gap between curiosity and education, providing instant marine biology insights from a simple photograph.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-sky-800 border-b border-sky-100 pb-2 mb-4">2. Key Features</h2>
        <ul className="space-y-4 text-slate-600">
          <li className="flex gap-3">
            <span className="bg-sky-100 text-sky-600 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">1</span>
            <div>
              <strong className="text-slate-800">AI Visual Recognition:</strong>
              <p>Identify 2,000+ tropical saltwater species with 95%+ accuracy using Gemini-3-flash-preview.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="bg-sky-100 text-sky-600 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">2</span>
            <div>
              <strong className="text-slate-800">Encyclopedic Insights:</strong>
              <p>Fetch scientific names, family classification, habitat info, and care requirements (for aquarium hobbyists).</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="bg-sky-100 text-sky-600 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">3</span>
            <div>
              <strong className="text-slate-800">Search Grounding:</strong>
              <p>Provide verified external links to FishBase, Wikipedia, and ReefLex for further study.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="bg-sky-100 text-sky-600 h-6 w-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold">4</span>
            <div>
              <strong className="text-slate-800">Observation Log:</strong>
              <p>A personal history of identified species with timestamps and location (future scope).</p>
            </div>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-sky-800 border-b border-sky-100 pb-2 mb-4">3. Target Audience</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-xl shadow-sm border border-sky-50">
            <h3 className="font-bold text-sky-700">The Citizen Scientist</h3>
            <p className="text-sm mt-1">Divers and snorkelers wanting to learn more about what they see in the wild.</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm border border-sky-50">
            <h3 className="font-bold text-sky-700">The Reef Hobbyist</h3>
            <p className="text-sm mt-1">Aquarists identifying potential tank mates and checking reef-safety status.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-sky-800 border-b border-sky-100 pb-2 mb-4">4. Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">React 18</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">TypeScript</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Tailwind CSS</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Gemini 3 Flash</span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">Google Search Grounding</span>
        </div>
      </section>
    </div>
  );
};

export default PRDView;
