import React, { useState } from 'react';
import { Lesson, Answers } from '../types';

interface LessonScreenProps {
  lesson: Lesson;
  onStartQuiz: () => void;
}

const MountSinaiIllustration = () => (
  <div className="relative w-full h-64 bg-sky-100 rounded-2xl overflow-hidden mb-8 border-2 border-amber-200">
    {/* Lightning */}
    <div className="absolute top-4 left-1/4 animate-pulse">
      <svg width="40" height="60" viewBox="0 0 40 60" fill="none">
        <path d="M25 0L0 35H15L10 60L40 20H25L30 0Z" fill="#FDE047" />
      </svg>
    </div>
    <div className="absolute top-2 right-1/3 animate-pulse delay-75">
      <svg width="30" height="50" viewBox="0 0 30 50" fill="none">
        <path d="M18 0L0 28H10L8 48L30 16H18L22 0Z" fill="#FDE047" />
      </svg>
    </div>

    {/* Clouds */}
    <div className="absolute top-0 w-full h-32 bg-slate-400/40 blur-xl"></div>
    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-slate-500/50 rounded-full blur-md"></div>

    {/* Mountain */}
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-48 bg-slate-600" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-40 bg-slate-700" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>

    {/* Tablets on top */}
    <div className="absolute bottom-40 left-1/2 -translate-x-1/2 flex gap-1 animate-bounce">
      <div className="w-6 h-8 bg-amber-100 rounded-t-lg border border-amber-300 shadow-sm flex flex-col justify-around p-1">
        <div className="h-0.5 w-full bg-amber-400"></div>
        <div className="h-0.5 w-full bg-amber-400"></div>
        <div className="h-0.5 w-full bg-amber-400"></div>
      </div>
      <div className="w-6 h-8 bg-amber-100 rounded-t-lg border border-amber-300 shadow-sm flex flex-col justify-around p-1">
        <div className="h-0.5 w-full bg-amber-400"></div>
        <div className="h-0.5 w-full bg-amber-400"></div>
        <div className="h-0.5 w-full bg-amber-400"></div>
      </div>
    </div>

    {/* Fire/Smoke at top */}
    <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-16 h-12 bg-orange-500/40 rounded-full blur-lg animate-pulse"></div>

    {/* People at bottom */}
    <div className="absolute bottom-2 left-0 w-full flex justify-around px-4 opacity-70">
        {[...Array(12)].map((_, i) => (
            <div key={i} className="w-2 h-4 bg-slate-800 rounded-full"></div>
        ))}
    </div>

    <div className="absolute top-2 left-4 text-slate-600 font-bold text-xs uppercase tracking-widest">מדבר סיני</div>
  </div>
);

const LessonScreen: React.FC<LessonScreenProps> = ({ lesson, onStartQuiz }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="border-b-2 border-amber-200 pb-4">
        <h2 className="text-3xl font-bold text-amber-900">{lesson.title}</h2>
      </div>

      <MountSinaiIllustration />

      <div className="prose prose-amber max-w-none">
        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 shadow-sm leading-relaxed text-lg text-slate-800 whitespace-pre-wrap">
          {lesson.content}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold text-amber-800">נקודות מרכזיות:</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lesson.highlights.map((highlight, index) => (
            <li key={index} className="flex items-start bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
              <span className="flex-shrink-0 w-6 h-6 bg-amber-200 text-amber-800 rounded-full flex items-center justify-center font-bold mr-3 mt-0.5">
                {index + 1}
              </span>
              <span className="text-slate-700 mr-2">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={onStartQuiz}
          className="bg-amber-700 text-white font-bold py-3 px-10 rounded-lg hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all shadow-md text-lg"
        >
          אני מוכן/ה למבחן קצר!
        </button>
      </div>
    </div>
  );
};

export default LessonScreen;

export const QuizScreen: React.FC<{
  lesson: Lesson;
  answers: Answers;
  onAnswerChange: (questionId: number, value: number) => void;
  onFinish: () => void;
  onBackToLesson: () => void;
}> = ({ lesson, answers, onAnswerChange, onFinish, onBackToLesson }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentQuestion = lesson.questions[currentQuestionIndex];
  const totalQuestions = lesson.questions.length;
  const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleOptionSelect = (value: number) => {
    onAnswerChange(currentQuestion.id, value);
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onFinish();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else {
      onBackToLesson();
    }
  };

  const isAnswered = answers[currentQuestion.id] !== undefined;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-2xl font-bold text-amber-800">בחן את עצמך: {lesson.title}</h2>
          <span className="text-sm font-medium text-slate-500" aria-live="polite">
            שאלה {currentQuestionIndex + 1} מתוך {totalQuestions}
          </span>
        </div>
        <div
          className="w-full bg-slate-200 rounded-full h-2.5"
          role="progressbar"
          aria-valuenow={Math.round(progressPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="התקדמות בשאלון"
        >
          <div
            className="bg-amber-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border-2 border-amber-100 shadow-md">
        <p className="text-xl text-slate-800 font-medium mb-6">
          {currentQuestion.text}
        </p>
        <div className="space-y-3">
          {currentQuestion.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleOptionSelect(option.value)}
              aria-pressed={answers[currentQuestion.id] === option.value}
              className={`w-full text-right p-4 rounded-xl border-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500 ${
                answers[currentQuestion.id] === option.value
                  ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-sm'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center">
                <span className={`w-6 h-6 rounded-full border-2 ml-3 flex items-center justify-center ${
                   answers[currentQuestion.id] === option.value ? 'border-amber-600 bg-amber-600' : 'border-slate-300'
                }`}>
                  {answers[currentQuestion.id] === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </span>
                {option.text}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center pt-6">
        <button
          onClick={handlePrev}
          className="bg-slate-200 text-slate-700 font-bold py-2 px-8 rounded-lg hover:bg-slate-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500"
        >
          {currentQuestionIndex === 0 ? 'חזרה לשיעור' : 'הקודם'}
        </button>
        <button
          onClick={handleNext}
          disabled={!isAnswered}
          aria-disabled={!isAnswered}
          className={`font-bold py-2 px-8 rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-500 ${
            isAnswered
              ? 'bg-amber-700 text-white hover:bg-amber-800 shadow-md'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {currentQuestionIndex === totalQuestions - 1 ? 'סיום' : 'הבא'}
        </button>
      </div>
    </div>
  );
};
