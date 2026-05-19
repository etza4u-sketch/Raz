import React, { useState, useCallback } from 'react';
import { AppState, Answers } from './types';
import { LESSONS } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import LessonScreen, { QuizScreen } from './components/LessonScreen';
import ProgressScreen from './components/ProgressScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [currentLessonIndex, setCurrentLessonIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Answers>({});

  const handleStart = useCallback(() => {
    setAppState('lesson');
    setCurrentLessonIndex(0);
    setAnswers({});
  }, []);

  const handleStartQuiz = useCallback(() => {
    setAppState('quiz');
  }, []);

  const handleBackToLesson = useCallback(() => {
    setAppState('lesson');
  }, []);

  const handleAnswerChange = useCallback((questionId: number, value: number) => {
    setAnswers(prevAnswers => ({
      ...prevAnswers,
      [questionId]: value,
    }));
  }, []);

  const handleFinishQuiz = useCallback(() => {
    setAppState('progress');
  }, []);

  const handleRestart = useCallback(() => {
    setAppState('welcome');
  }, []);

  const renderContent = () => {
    const currentLesson = LESSONS[currentLessonIndex];

    switch (appState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'lesson':
        return <LessonScreen lesson={currentLesson} onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        return (
          <QuizScreen
            lesson={currentLesson}
            answers={answers}
            onAnswerChange={handleAnswerChange}
            onFinish={handleFinishQuiz}
            onBackToLesson={handleBackToLesson}
          />
        );
      case 'progress':
        return (
          <ProgressScreen
            lesson={currentLesson}
            answers={answers}
            onRestart={handleRestart}
          />
        );
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-amber-50 min-h-screen text-slate-800 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans" dir="rtl">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-800">מורה נבוכים: לימוד תנ"ך</h1>
          <p className="text-amber-600 mt-2 text-lg">לומדים תורה בכיף ובצורה אינטראקטיבית</p>
        </header>
        <main className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-100">
          {renderContent()}
        </main>
        <footer className="text-center mt-8 text-sm text-amber-700/60">
          <p>מוקדש לכל אוהבי התנ"ך והלמידה</p>
          <p>&copy; 2025 - אפליקציית לימוד תנ"ך</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
