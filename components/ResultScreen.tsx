import React, { useMemo } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { PersonalityType, Dimension } from '../types';
import { DIMENSION_LABELS, DIMENSION_DESCRIPTIONS } from '../constants';

interface ResultScreenProps {
  result: PersonalityType;
  onRetest: () => void;
  onGoToCollection: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onRetest, onGoToCollection }) => {
  
  // Prepare data for Radar Chart
  const radarData = useMemo(() => {
    return Object.values(Dimension).map(dim => ({
      subject: DIMENSION_LABELS[dim][1], // Label the "Right" side axis
      A: result.scores[dim] * 100,
      fullMark: 100,
    }));
  }, [result]);

  // Prepare data for Bar Chart (Comparison)
  const barData = useMemo(() => {
    return Object.values(Dimension).map(dim => {
      const score = result.scores[dim]; // 0 to 1
      const leftPercent = Math.round((1 - score) * 100);
      const rightPercent = Math.round(score * 100);
      
      return {
        name: dim,
        leftLabel: DIMENSION_LABELS[dim][0],
        rightLabel: DIMENSION_LABELS[dim][1],
        leftPercent,
        rightPercent,
        isRightDominant: score > 0.5,
        description: DIMENSION_DESCRIPTIONS[dim]
      };
    });
  }, [result]);

  const shareResult = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(`나의 직장 생활 유형: ${result.adjective} ${result.noun}\n테스트 하러가기: ${url}`)
      .then(() => alert('결과가 클립보드에 복사되었습니다!'))
      .catch(() => alert('복사에 실패했습니다.'));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Result Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 animate-fade-in-up">
          <div className="bg-indigo-600 p-8 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cube-coat.png')]"></div>
            <p className="relative text-indigo-200 font-bold tracking-widest text-sm uppercase mb-2">나의 직장인 페르소나</p>
            <h1 className="relative text-2xl sm:text-3xl font-extrabold mb-2 break-keep">
              {result.adjective}
            </h1>
            <h2 className="relative text-4xl sm:text-5xl font-black text-yellow-300 break-keep">
              {result.noun}
            </h2>
          </div>

          <div className="p-8">
            <p className="text-gray-600 text-lg leading-relaxed mb-6 break-keep">
              {result.description}
            </p>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
              <h3 className="font-bold text-yellow-800 mb-1">💡 생존 Tip</h3>
              <p className="text-yellow-700 text-sm break-keep">{result.advice}</p>
            </div>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-blue-500">
             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
               <span className="bg-blue-100 text-blue-600 p-1 rounded mr-2">👍</span>
               나의 강점
             </h3>
             <ul className="space-y-2">
               {result.strengths.slice(0,4).map((str, idx) => (
                 <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                   <span className="text-blue-500 mt-1">•</span>
                   <span className="break-keep">{str}</span>
                 </li>
               ))}
             </ul>
           </div>
           <div className="bg-white rounded-2xl shadow-lg p-6 border-t-4 border-red-500">
             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
               <span className="bg-red-100 text-red-600 p-1 rounded mr-2">👎</span>
               나의 약점 (주의할 점)
             </h3>
             <ul className="space-y-2">
               {result.weaknesses.slice(0,4).map((weak, idx) => (
                 <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                   <span className="text-red-500 mt-1">•</span>
                   <span className="break-keep">{weak}</span>
                 </li>
               ))}
             </ul>
           </div>
        </div>

        {/* Compatibility Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-green-50 p-6 rounded-2xl border border-green-100 shadow-sm relative overflow-hidden">
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">💖</span>
                  <h4 className="font-bold text-green-800">환상의 짝꿍</h4>
               </div>
               <p className="text-lg font-bold text-green-900 mb-2">{result.bestMatch.adjective} {result.bestMatch.noun}</p>
               
               {/* Match Tags */}
               <div className="flex flex-wrap gap-1 mb-3">
                 {result.bestMatch.tags.filter((_, i) => [0,1,6,7].includes(i)).map(tag => ( // Show subset or all? Showing 4 is good.
                   <span key={tag} className="px-2 py-0.5 bg-green-200 text-green-800 text-[10px] rounded-full font-bold">
                     #{tag}
                   </span>
                 ))}
               </div>

               <p className="text-xs text-green-700 leading-relaxed break-keep">{result.bestMatch.reason}</p>
             </div>
          </div>

          <div className="bg-red-50 p-6 rounded-2xl border border-red-100 shadow-sm relative overflow-hidden">
             <div className="relative z-10">
               <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">💔</span>
                  <h4 className="font-bold text-red-800">환장의 짝꿍</h4>
               </div>
               <p className="text-lg font-bold text-red-900 mb-2">{result.worstMatch.adjective} {result.worstMatch.noun}</p>
               
               {/* Match Tags */}
               <div className="flex flex-wrap gap-1 mb-3">
                 {result.worstMatch.tags.filter((_, i) => [0,1,6,7].includes(i)).map(tag => (
                   <span key={tag} className="px-2 py-0.5 bg-red-200 text-red-800 text-[10px] rounded-full font-bold">
                     #{tag}
                   </span>
                 ))}
               </div>

               <p className="text-xs text-red-700 leading-relaxed break-keep">{result.worstMatch.reason}</p>
             </div>
          </div>
        </div>

        {/* Radar Chart Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">나의 성향 분포</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart 
                cx="50%" 
                cy="50%" 
                outerRadius={window.innerWidth < 400 ? "60%" : window.innerWidth < 600 ? "70%" : "80%"} 
                data={radarData}
              >
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="My Persona"
                  dataKey="A"
                  stroke="#4F46E5"
                  strokeWidth={2}
                  fill="#6366F1"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Breakdown - REDESIGNED */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">지표 상세 분석</h3>
          <div className="space-y-8">
            {barData.map((item) => (
              <div key={item.name} className="relative">
                {/* Labels Row */}
                <div className="flex justify-between items-end mb-2">
                  <span className={`text-sm ${!item.isRightDominant ? 'font-bold text-indigo-600' : 'text-gray-400 font-medium'}`}>
                    {item.leftLabel} {item.leftPercent}%
                  </span>
                  
                  <span className="text-xs text-gray-300 font-bold uppercase tracking-wider mx-2">
                    {item.name}
                  </span>
                  
                  <span className={`text-sm ${item.isRightDominant ? 'font-bold text-rose-500' : 'text-gray-400 font-medium'}`}>
                    {item.rightLabel} {item.rightPercent}%
                  </span>
                </div>
                
                {/* Two-Colored Bar */}
                <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden flex shadow-inner">
                   <div 
                      className="h-full bg-indigo-500 transition-all duration-1000 ease-out"
                      style={{ width: `${item.leftPercent}%` }}
                   ></div>
                   <div 
                      className="h-full bg-rose-400 transition-all duration-1000 ease-out"
                      style={{ width: `${item.rightPercent}%` }}
                   ></div>
                </div>
                
                {/* Description Box */}
                <p className="mt-2 text-xs text-gray-500 bg-gray-50 p-3 rounded border border-gray-100 leading-relaxed break-keep">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 pt-4">
          <div className="flex gap-3">
             <button 
                onClick={shareResult}
                className="flex-1 bg-indigo-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-indigo-700 transition-colors"
             >
                결과 공유하기
             </button>
             <button 
                onClick={onRetest}
                className="flex-1 bg-white text-gray-700 font-bold py-4 rounded-xl shadow border border-gray-200 hover:bg-gray-50 transition-colors"
             >
                다시 하기
             </button>
          </div>
          <button 
            onClick={onGoToCollection}
            className="w-full bg-yellow-400 text-yellow-900 font-bold py-4 rounded-xl shadow-lg hover:bg-yellow-500 transition-colors"
          >
            📖 유형 도감 전체 보기 (256종)
          </button>
        </div>

      </div>
    </div>
  );
};

export default ResultScreen;