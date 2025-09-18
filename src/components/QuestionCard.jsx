import React from 'react';

const QuestionCard = ({ question, selectedAnswer, onAnswerChange }) => {
  return (
    <div className="flex flex-col space-y-4">
      {question.options.map((option, index) => (
        <label 
          key={index} 
          className={`
            p-4 rounded-lg border cursor-pointer 
            ${selectedAnswer === option 
              ? 'bg-blue-100 text-blue-800 border-blue-400 font-semibold' 
              : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
            }
            transition-colors duration-200
          `}
        >
          <input
            type="radio"
            name={question.id}
            value={option}
            checked={selectedAnswer === option}
            onChange={() => onAnswerChange(question.id, option)}
            className="hidden" // Hides the default radio button
          />
          <span className="flex items-center">
            <span className={`w-5 h-5 rounded-full border-2 mr-3 flex-shrink-0 ${selectedAnswer === option ? 'border-blue-600 bg-blue-600' : 'border-gray-400'}`}></span>
            {option}
          </span>
        </label>
      ))}
    </div>
  );
};

export default QuestionCard;