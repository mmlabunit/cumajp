
import React, { useState, useEffect } from 'react';
import { QuizItem } from '../types';

interface QuizCardProps {
  item: QuizItem;
  onAnswer: (isCorrect: boolean) => void;
  showFeedback: boolean;
  selectedOption: string | null;
}

const QuizCard: React.FC<QuizCardProps> = ({ item, onAnswer, showFeedback, selectedOption }) => {
  const [localSelected, setLocalSelected] = useState<string | null>(null);

  useEffect(() => {
    setLocalSelected(selectedOption);
  }, [selectedOption]);

  const handleSelect = (option: string) => {
    if (showFeedback) return;
    setLocalSelected(option);
    onAnswer(option === item.meaning);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-pink-100">
      <div className="bg-pink-50 p-10 text-center">
        <div className="text-5xl font-bold text-pink-600 mb-2">
          {item.reading ? (
            <ruby>
              {item.word} <rt className="font-gaegu text-xl">{item.reading}</rt>
            </ruby>
          ) : (
            item.word
          )}
        </div>
        <p className="text-pink-300 text-sm mt-4 tracking-widest font-bold">다음 중 뜻은?</p>
      </div>

      <div className="p-6 grid grid-cols-1 gap-3">
        {item.options.map((option, idx) => {
          const isCorrect = option === item.meaning;
          const isSelected = localSelected === option;
          
          let bgColor = "bg-white border-pink-100 hover:bg-pink-50";
          let textColor = "text-gray-700";
          let borderColor = "border-2";

          if (showFeedback) {
            if (isCorrect) {
              bgColor = "bg-green-100 border-green-500";
              textColor = "text-green-700 font-bold";
            } else if (isSelected) {
              bgColor = "bg-red-100 border-red-500";
              textColor = "text-red-700";
            } else {
              bgColor = "bg-gray-50 border-gray-100 opacity-50";
            }
          } else if (isSelected) {
            bgColor = "bg-pink-100 border-pink-400";
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(option)}
              disabled={showFeedback}
              className={`w-full py-4 px-6 rounded-2xl text-lg transition-all transform active:scale-95 ${bgColor} ${borderColor} ${textColor}`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuizCard;
