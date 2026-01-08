
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Difficulty, QuizItem, GameState } from './types';
import { INITIAL_QUIZ_DATA } from './constants';
import { fetchQuizItems } from './services/geminiService';
import KumaCharacter from './components/KumaCharacter';
import QuizCard from './components/QuizCard';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    currentQuizIndex: 0,
    quizList: [],
    difficulty: Difficulty.LOW,
    isGameOver: false,
    streak: 0,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [kumaExpression, setKumaExpression] = useState<'happy' | 'thinking' | 'sad' | 'surprised'>('happy');
  const [kumaMessage, setKumaMessage] = useState<string>("쿠마 선생님의 일본어 교실에 오신 걸 환영해요!");

  const quizPoolRef = useRef<QuizItem[]>([]);

  // Initialize with static data
  useEffect(() => {
    const initialPool = INITIAL_QUIZ_DATA.filter(i => i.difficulty === Difficulty.LOW);
    quizPoolRef.current = [...initialPool];
    setGameState(prev => ({ ...prev, quizList: initialPool.slice(0, 10) }));
  }, []);

  const startGame = async (diff: Difficulty) => {
    setIsLoading(true);
    setKumaMessage("문제를 준비하고 있어요... 잠시만요!");
    setKumaExpression('thinking');
    
    try {
      const newItems = await fetchQuizItems(diff, 10);
      const initialPool = INITIAL_QUIZ_DATA.filter(i => i.difficulty === diff);
      const combined = [...initialPool, ...newItems];
      
      quizPoolRef.current = combined;
      setGameState({
        score: 0,
        currentQuizIndex: 0,
        quizList: combined,
        difficulty: diff,
        isGameOver: false,
        streak: 0,
      });
      setKumaMessage(`난이도 '${diff}' 문제를 시작할게요! 화이팅!`);
      setKumaExpression('happy');
    } catch (error) {
      console.error(error);
      setKumaMessage("앗, 통신에 문제가 생겼어요. 다시 시도해볼까요?");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    const currentItem = gameState.quizList[gameState.currentQuizIndex];
    setShowFeedback(true);

    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10,
        streak: prev.streak + 1
      }));
      setKumaExpression('happy');
      setKumaMessage("정답이에요! 대단해요!");
    } else {
      setGameState(prev => ({
        ...prev,
        streak: 0
      }));
      setKumaExpression('sad');
      setKumaMessage(`틀렸어요... 정답은 '${currentItem.meaning}'입니다. 다시 시도해보세요!`);
      
      // Add back to pool for later
      quizPoolRef.current.push({
        ...currentItem,
        id: `${currentItem.id}-retry-${Date.now()}`
      });
    }
  };

  const nextQuiz = () => {
    setShowFeedback(false);
    setSelectedOption(null);
    setKumaExpression('thinking');
    setKumaMessage("다음 문제는 뭘까요~?");

    if (gameState.currentQuizIndex + 1 >= gameState.quizList.length) {
      // Load more or end
      if (quizPoolRef.current.length > gameState.quizList.length) {
         setGameState(prev => ({
            ...prev,
            currentQuizIndex: prev.currentQuizIndex + 1,
            quizList: [...prev.quizList, quizPoolRef.current[gameState.quizList.length]]
         }));
      } else {
        setGameState(prev => ({ ...prev, isGameOver: true }));
        setKumaMessage("모든 문제를 다 풀었어요! 정말 훌륭해요!");
        setKumaExpression('surprised');
      }
    } else {
      setGameState(prev => ({
        ...prev,
        currentQuizIndex: prev.currentQuizIndex + 1
      }));
    }
  };

  const resetGame = () => {
    startGame(gameState.difficulty);
  };

  const currentQuiz = gameState.quizList[gameState.currentQuizIndex];

  return (
    <div className="min-h-screen bg-[#fff5f7] flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <div className="w-full max-w-4xl flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-4xl font-gaegu font-bold text-pink-500 tracking-tight">
          Kuma-sensei's Japanese Quiz
        </h1>
        
        <div className="flex gap-2">
          {Object.values(Difficulty).map((diff) => (
            <button
              key={diff}
              onClick={() => startGame(diff)}
              className={`px-6 py-2 rounded-full font-bold transition-all ${
                gameState.difficulty === diff 
                  ? 'bg-pink-500 text-white shadow-lg' 
                  : 'bg-white text-pink-400 border-2 border-pink-100 hover:border-pink-300'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 w-full flex flex-col items-center">
        <KumaCharacter expression={kumaExpression} message={kumaMessage} />

        {isLoading ? (
          <div className="flex flex-col items-center gap-4 mt-10">
            <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
            <p className="text-pink-400 font-bold">쿠마 선생님이 생각 중이에요...</p>
          </div>
        ) : gameState.isGameOver ? (
          <div className="bg-white p-10 rounded-3xl shadow-xl text-center border-4 border-pink-100 animate-bounce-in">
            <h2 className="text-3xl font-gaegu font-bold text-pink-600 mb-4">참 잘했어요!</h2>
            <p className="text-5xl font-bold text-gray-800 mb-6">{gameState.score}점</p>
            <button 
              onClick={resetGame}
              className="bg-pink-500 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-pink-600 transition-colors shadow-lg"
            >
              다시 시작하기
            </button>
          </div>
        ) : currentQuiz ? (
          <div className="flex flex-col items-center w-full">
             <div className="mb-4 flex gap-8">
                <div className="bg-white px-6 py-2 rounded-full border-2 border-pink-100 shadow-sm">
                   <span className="text-pink-400 text-sm font-bold mr-2">SCORE</span>
                   <span className="text-gray-700 font-bold">{gameState.score}</span>
                </div>
                <div className="bg-white px-6 py-2 rounded-full border-2 border-pink-100 shadow-sm">
                   <span className="text-pink-400 text-sm font-bold mr-2">STREAK</span>
                   <span className="text-gray-700 font-bold">🔥 {gameState.streak}</span>
                </div>
             </div>

             <QuizCard 
               item={currentQuiz} 
               onAnswer={handleAnswer} 
               showFeedback={showFeedback}
               selectedOption={selectedOption}
             />

             {showFeedback && (
               <button
                 onClick={nextQuiz}
                 className="mt-8 bg-pink-500 text-white px-12 py-4 rounded-2xl text-xl font-bold hover:bg-pink-600 transition-all transform hover:scale-105 shadow-xl active:scale-95"
               >
                 다음 퀴즈로!
               </button>
             )}
          </div>
        ) : (
          <div className="text-pink-400 mt-20 font-bold">난이도를 선택해 게임을 시작해봐요!</div>
        )}
      </div>

      {/* Footer Decoration */}
      <div className="w-full mt-20 opacity-20 pointer-events-none select-none">
         <div className="flex justify-center gap-10 overflow-hidden whitespace-nowrap">
            {[...Array(10)].map((_, i) => (
               <span key={i} className="text-4xl text-pink-300">🌸</span>
            ))}
         </div>
      </div>
    </div>
  );
};

export default App;
