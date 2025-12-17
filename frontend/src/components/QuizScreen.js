import React, { useState, useEffect } from 'react';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { functions } from '../firebase'; // Adjust the path if your firebase.js is elsewhere

const QuizScreen = () => {
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuiz = async (topic) => {
    setLoading(true);
    setError(null);
    try {
      const generateQuiz = httpsCallable(functions, 'generateQuiz');
      const result = await generateQuiz({ topic });
      setQuiz(result.data.quiz);
    } catch (err) {
      setError('Failed to generate quiz. Please try again.');
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuiz('Programming'); // Fetch a quiz on a default topic when the component mounts
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main font-display min-h-screen flex flex-col overflow-hidden selection:bg-primary/30">
      {/* ... (header remains the same) ... */}
      <main className="flex-1 relative flex flex-col items-center justify-center p-4 md:p-8 w-full max-w-7xl mx-auto">
        {/* ... (timer remains the same) ... */}

        {loading && (
          <div className="w-full max-w-4xl text-center mb-10 px-4">
            <h1 className="text-slate-900 dark:text-slate-100 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
              Generating Quiz...
            </h1>
          </div>
        )}

        {error && (
          <div className="w-full max-w-4xl text-center mb-10 px-4">
            <h1 className="text-red-500 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
              {error}
            </h1>
            <button
              onClick={() => fetchQuiz('Programming')}
              className="mt-4 bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded"
            >
              Retry
            </button>
          </div>
        )}

        {quiz && !loading && (
          <>
            {/* Question Card */}
            <div className="w-full max-w-4xl text-center mb-10 px-4 animate-[fadeIn_0.5s_ease-out]">
              <h1 className="text-slate-900 dark:text-slate-100 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
                {quiz.question}
              </h1>
            </div>
            {/* Answer Grid (2x2) */}
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-2">
              {quiz.options.map((option, index) => (
                <button key={index} className="group relative flex flex-col md:flex-row items-center p-6 md:p-8 squircle bg-card-light dark:bg-card-dark border-2 border-slate-100 dark:border-slate-800 hover:border-primary hover:bg-blue-50/50 dark:hover:border-primary dark:hover:bg-blue-900/10 shadow-soft hover:shadow-hover transform transition-all duration-200 hover:scale-102 focus:outline-none focus:ring-4 focus:ring-primary/20">
                  <div className="absolute top-4 left-4 keycap w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-600">
                    {index + 1}
                  </div>
                  <div className="flex-1 flex items-center justify-center md:justify-start md:pl-8">
                    <span className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-primary transition-colors">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* ... (meta/hint text remains the same) ... */}
      </main>
      {/* ... (background decorative element remains the same) ... */}
    </div>
  );
};

export default QuizScreen;
