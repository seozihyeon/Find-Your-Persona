import React from 'react';
import { Question } from '../types';

interface QuestionScreenProps {
  question: Question;
  currentStep: number;
  totalSteps: number;
  onAnswer: (value: number) => void;
}

const QuestionScreen: React.FC<QuestionScreenProps> = ({ question, currentStep, totalSteps, onAnswer }) => {
  const progress = ((currentStep) / totalSteps) * 100;

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white sm:shadow-lg sm:rounded-xl sm:my-8 sm:min-h-[600px] overflow-hidden">
      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-100">
        <div 
          className="h-full bg-indigo-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex-1 flex flex-col p-8">
        <div className="mb-2 text-sm font-semibold text-indigo-500">
          Q{currentStep + 1}
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 mb-8 min-h-[80px]">
          {question.text}
        </h2>

        <div className="flex-1 flex flex-col gap-4 justify-center">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(option.value)}
              className="w-full p-6 text-left transition-all duration-200 bg-gray-50 hover:bg-indigo-50 border-2 border-transparent hover:border-indigo-200 rounded-xl group active:scale-[0.98]"
            >
              <span className="text-lg font-medium text-gray-700 group-hover:text-indigo-900">
                {option.text}
              </span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-6 text-center text-gray-300 text-xs">
        {currentStep + 1} / {totalSteps}
      </div>
    </div>
  );
};

export default QuestionScreen;