import React, { useState } from 'react';
import { Dimension } from '../types';
import { DIMENSION_LABELS, DIMENSION_DESCRIPTIONS } from '../constants';
import { getPersonalityName, getDescription } from '../services/resultService';

interface CollectionScreenProps {
  onBack: () => void;
}

const CollectionScreen: React.FC<CollectionScreenProps> = ({ onBack }) => {
  // Store 0 or 1 for each dimension
  const [toggles, setToggles] = useState<Record<Dimension, number>>({
    [Dimension.System]: 0,
    [Dimension.Delegation]: 0,
    [Dimension.Energy]: 0,
    [Dimension.Speech]: 0,
    [Dimension.Sensitivity]: 0,
    [Dimension.Relation]: 0,
    [Dimension.Expression]: 0,
    [Dimension.Motivation]: 0,
  });

  // Calculate Result on the fly
  const indexA = (toggles[Dimension.System] << 3) | (toggles[Dimension.Delegation] << 2) | (toggles[Dimension.Energy] << 1) | toggles[Dimension.Speech];
  const indexB = (toggles[Dimension.Sensitivity] << 3) | (toggles[Dimension.Relation] << 2) | (toggles[Dimension.Expression] << 1) | toggles[Dimension.Motivation];
  const { adjective, noun } = getPersonalityName(indexA, indexB);
  
  const description = getDescription(adjective, noun, {
    system: toggles[Dimension.System],
    delegation: toggles[Dimension.Delegation],
    energy: toggles[Dimension.Energy],
    speech: toggles[Dimension.Speech],
    sensitivity: toggles[Dimension.Sensitivity],
    relation: toggles[Dimension.Relation],
    expression: toggles[Dimension.Expression],
    motivation: toggles[Dimension.Motivation]
  });

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="text-gray-600 hover:text-gray-900 font-bold flex items-center gap-2 z-20 sticky top-2 bg-white rounded-md shadow-md px-3 py-1"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
          >
            ← 뒤로가기
          </button>
          <h1 className="text-xl font-bold text-gray-800">유형 도감</h1>
        </div>

        {/* Live Preview Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-6 sticky top-0 z-30">
          <div className="bg-gray-800 p-6 text-center text-white relative">
            <p className="text-gray-400 text-xs uppercase mb-1">Generated Type</p>
            <div className="flex flex-wrap justify-center items-center gap-2 w-full" style={{wordBreak: 'keep-all', overflowWrap: 'break-word'}}>
              <span className="text-xl font-bold text-gray-200">{adjective}</span>
              <span className="text-3xl font-black text-yellow-400">{noun}</span>
            </div>
          </div>
          <div className="p-4 bg-white border-t border-gray-100">
             <p className="text-sm text-gray-600 leading-relaxed break-keep">
                {description}
             </p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-4 text-center">
          아래 스위치를 조작하여 256가지 유형을 조합해보세요.
        </p>

        {/* Toggles */}
        <div className="space-y-4 pb-12">
          {Object.values(Dimension).map((dim) => (
            <div key={dim} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
               <div className="flex justify-between items-center mb-2">
                 <h3 className="font-bold text-gray-700 text-sm">{dim}</h3>
                 <span className="text-xs text-gray-400">{toggles[dim] === 0 ? 'Left' : 'Right'}</span>
               </div>
               
               <p className="text-xs text-gray-500 mb-3 break-keep">{DIMENSION_DESCRIPTIONS[dim]}</p>

               <div className="flex bg-gray-100 rounded-lg p-1 relative h-10">
                  <button 
                    onClick={() => setToggles(prev => ({...prev, [dim]: 0}))}
                    className={`flex-1 text-xs font-bold rounded-md z-10 transition-colors ${toggles[dim] === 0 ? 'text-indigo-700' : 'text-gray-400'}`}
                  >
                    {DIMENSION_LABELS[dim][0]}
                  </button>
                  <button 
                    onClick={() => setToggles(prev => ({...prev, [dim]: 1}))}
                    className={`flex-1 text-xs font-bold rounded-md z-10 transition-colors ${toggles[dim] === 1 ? 'text-indigo-700' : 'text-gray-400'}`}
                  >
                    {DIMENSION_LABELS[dim][1]}
                  </button>
                  
                  {/* Sliding Background */}
                  <div 
                    className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white shadow-sm rounded-md transition-all duration-300 ${toggles[dim] === 1 ? 'left-[50%]' : 'left-1'}`}
                  ></div>
               </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CollectionScreen;