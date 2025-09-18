import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import QuestionCard from '../components/QuestionCard';

const QuizPage = () => {
  const [classLevel, setClassLevel] = useState(null);
  const [stream, setStream] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      let url = `http://localhost:8000/quiz/questions?class_level=${classLevel}`;
      if (classLevel === '10th-pass' && stream) {
        url += `&stream=${stream}`;
      }
      try {
        const response = await axios.get(url);
        setQuestions(response.data.questions);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      } finally {
        setLoading(false);
      }
    };

    if (classLevel && (classLevel === 'below-10' || stream)) {
      fetchQuestions();
    }
  }, [classLevel, stream]);

  const handleAnswerChange = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNextQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!answers[currentQuestion.id]) {
      setError('Please select an option before proceeding.');
      return;
    }
    setError('');
    setCurrentQuestionIndex(prevIndex => prevIndex + 1);
  };

  const handleSubmitQuiz = async () => {
    const lastQuestion = questions[currentQuestionIndex];
    if (!answers[lastQuestion.id]) {
      setError('Please select an option before submitting.');
      return;
    }

    try {
      const payload = {
        user_id: userId,
        class_level: classLevel,
        stream: stream,
        answers: Object.entries(answers).map(([question_id, answer]) => ({ question_id, answer })),
      };
      await axios.post('http://localhost:8000/answers/submit', payload);
      navigate(`/suggestions?user_id=${userId}`);
    } catch (error) {
      console.error("Failed to submit answers:", error);
      alert("Failed to submit answers. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-700">Loading your questions...</p>
      </div>
    );
  }

  if (!classLevel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Are you Class 10th pass?</h2>
          <div className="space-x-4">
            <button className="bg-green-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-green-700" onClick={() => setClassLevel('10th-pass')}>Yes</button>
            <button className="bg-red-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-700" onClick={() => setClassLevel('below-10')}>No</button>
          </div>
        </div>
      </div>
    );
  }

  if (classLevel === '10th-pass' && !stream) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-4">Please select your stream:</h2>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700" onClick={() => setStream('science')}>Science</button>
            <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700" onClick={() => setStream('commerce')}>Commerce</button>
            <button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700" onClick={() => setStream('arts')}>Arts</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-center mb-6">Career Suggestion Quiz</h2>
      {error && <div className="text-red-500 text-center mb-4">{error}</div>}
      {questions.length > 0 && currentQuestionIndex < questions.length ? (
        <>
          <QuestionCard
            question={questions[currentQuestionIndex]}
            selectedAnswer={answers[questions[currentQuestionIndex].id]}
            onAnswerChange={handleAnswerChange}
          />
          <div className="text-center mt-6">
            <p className="text-gray-600 mb-4">Question {currentQuestionIndex + 1} of {questions.length}</p>
            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={handleNextQuestion}
                className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-indigo-700"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="bg-green-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-700"
              >
                Submit
              </button>
            )}
          </div>
        </>
      ) : (
        questions.length > 0 && <div className="text-center mt-8">Quiz complete!</div>
      )}
    </div>
  );
};

export default QuizPage;
