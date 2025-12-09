import React, { useState } from 'react';
import { QUESTIONS } from './constants';
import { Dimension, PersonalityType, ScreenState } from './types';
import StartScreen from './components/StartScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultScreen from './components/ResultScreen';
import CollectionScreen from './components/CollectionScreen';
import { calculateResult } from './services/resultService';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>('START');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Store raw answers: Dimension -> Array of values (0 or 1)
  const [answers, setAnswers] = useState<Record<Dimension, number[]>>({
    [Dimension.System]: [],
    [Dimension.Delegation]: [],
    [Dimension.Energy]: [],
    [Dimension.Speech]: [],
    [Dimension.Sensitivity]: [],
    [Dimension.Relation]: [],
    [Dimension.Expression]: [],
    [Dimension.Motivation]: [],
  });
  const [result, setResult] = useState<PersonalityType | null>(null);

  const handleStart = () => {
    setScreen('TEST');
    setCurrentQuestionIndex(0);
    setIsTransitioning(false);
    // Reset answers
    setAnswers({
        [Dimension.System]: [],
        [Dimension.Delegation]: [],
        [Dimension.Energy]: [],
        [Dimension.Speech]: [],
        [Dimension.Sensitivity]: [],
        [Dimension.Relation]: [],
        [Dimension.Expression]: [],
        [Dimension.Motivation]: [],
    });
  };

  const handleAnswer = (value: number) => {
    if (isTransitioning) return;
    
    const currentQuestion = QUESTIONS[currentQuestionIndex];
    if (!currentQuestion) return; // Safety check

    setIsTransitioning(true);
    
    // Update answers
    const newAnswers = { ...answers };
    newAnswers[currentQuestion.dimension] = [...newAnswers[currentQuestion.dimension], value];
    setAnswers(newAnswers);

    // Move to next question or finish
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsTransitioning(false);
      }, 250); // Slight delay for better UX
    } else {
      finishTest(newAnswers);
      setIsTransitioning(false);
    }
  };

  const finishTest = (finalAnswers: Record<Dimension, number[]>) => {
    // Calculate final normalized scores (0 to 1)
    const scores: Partial<Record<Dimension, number>> = {};
    
    Object.keys(finalAnswers).forEach((key) => {
        const dim = key as Dimension;
        const values = finalAnswers[dim];
        if (values.length > 0) {
            const sum = values.reduce((a, b) => a + b, 0);
            scores[dim] = sum / values.length;
        } else {
            scores[dim] = 0.5; // Default if no questions answered for dimension
        }
    });

    const calculatedResult = calculateResult(scores as Record<Dimension, number>);
    setResult(calculatedResult);
    setScreen('RESULT');
  };

  const handleRetest = () => {
    setScreen('START');
    setResult(null);
  };

  const handleGoToCollection = () => {
    setScreen('COLLECTION');
  };

  const handleBackToResult = () => {
    if (result) {
        setScreen('RESULT');
    } else {
        setScreen('START');
    }
  };

  return (
    <div className="antialiased text-gray-900 bg-gray-50 min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-800">
      <main className="container mx-auto">
        {screen === 'START' && <StartScreen onStart={handleStart} />}
        
        {screen === 'TEST' && QUESTIONS[currentQuestionIndex] && (
          <QuestionScreen 
            question={QUESTIONS[currentQuestionIndex]}
            currentStep={currentQuestionIndex}
            totalSteps={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        )}

        {screen === 'RESULT' && result && (
          <ResultScreen 
            result={result} 
            onRetest={handleRetest} 
            onGoToCollection={handleGoToCollection} 
          />
        )}

        {screen === 'COLLECTION' && (
             <CollectionScreen onBack={handleBackToResult} />
        )}
      </main>
    </div>
  );
};

export default App;