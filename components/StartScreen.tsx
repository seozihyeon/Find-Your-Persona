import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-wider text-indigo-500 uppercase bg-indigo-100 rounded-full">
          Workplace Personality Test
        </span>
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
          나의 <br />
          <span className="text-indigo-600">직장 생활 유형</span>은?
        </h1>
        <p className="mt-4 text-gray-600 max-w-sm mx-auto">
          8가지 지표로 알아보는 소름 돋는 업무 성향 분석.<br/>
          내 마음속 진짜 모습을 확인해보세요.
        </p>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <div className="p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
           <div className="flex justify-center -space-x-4 mb-4">
             {[1,2,3].map(i => (
               <div key={i} className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-xl shadow-sm ${i===1?'bg-red-100':i===2?'bg-yellow-100':'bg-blue-100'}`}>
                 {i===1 ? '😡' : i===2 ? '🥹' : '😎'}
               </div>
             ))}
           </div>
           <p className="text-sm text-gray-500 font-medium">총 256가지 유형 분석</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="mt-12 w-full max-w-xs px-8 py-4 text-lg font-bold text-white transition-all transform bg-indigo-600 rounded-xl shadow-lg hover:bg-indigo-700 hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-indigo-300"
      >
        테스트 시작하기
      </button>
      
      <p className="mt-6 text-xs text-gray-400">
        소요 시간 3분 • 무료 테스트
      </p>
    </div>
  );
};

export default StartScreen;