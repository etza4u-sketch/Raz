import React, { useCallback, useState } from 'react';
import { AnimalInfo, Answers, AppState } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import AnimalInfoForm from './components/AnimalInfoForm';
import QuestionnaireWizard from './components/QuestionnaireWizard';
import ResultsScreen from './components/ResultsScreen';

const EMPTY_ANIMAL: AnimalInfo = {
  name: '',
  species: 'כלב',
  breed: '',
  age: '',
  sex: 'לא ידוע',
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [animal, setAnimal] = useState<AnimalInfo>(EMPTY_ANIMAL);
  const [answers, setAnswers] = useState<Answers>({});

  const handleStart = useCallback(() => {
    setAppState('animal-info');
  }, []);

  const handleAnimalInfoSubmit = useCallback((info: AnimalInfo) => {
    setAnimal(info);
    setAppState('questionnaire');
  }, []);

  const handleQuestionnaireFinish = useCallback((finalAnswers: Answers) => {
    setAnswers(finalAnswers);
    setAppState('results');
  }, []);

  const handleRestart = useCallback(() => {
    setAnimal(EMPTY_ANIMAL);
    setAnswers({});
    setAppState('welcome');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'animal-info':
        return (
          <AnimalInfoForm
            initial={animal}
            onSubmit={handleAnimalInfoSubmit}
            onBack={() => setAppState('welcome')}
          />
        );
      case 'questionnaire':
        return (
          <QuestionnaireWizard
            initialAnswers={answers}
            onFinish={handleQuestionnaireFinish}
            onBack={() => setAppState('animal-info')}
          />
        );
      case 'results':
        return (
          <ResultsScreen
            animal={animal}
            answers={answers}
            onRestart={handleRestart}
            onEditAnswers={() => setAppState('questionnaire')}
          />
        );
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-emerald-50 min-h-screen text-slate-800 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans" dir="rtl">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-800">🐾 מנתח שאלונים הומאופתיים וטרינריים</h1>
          <p className="text-emerald-600 mt-2 text-lg">ניתוח אנמנזה והמלצת רמדי הומאופתית לבעלי חיים</p>
        </header>
        <main className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-emerald-100">
          {renderContent()}
        </main>
        <footer className="text-center mt-8 text-sm text-emerald-700/60">
          <p>כלי עזר קליני-לימודי בלבד — אינו תחליף לייעוץ וטרינרי מקצועי</p>
          <p>&copy; 2026 - מנתח שאלונים הומאופתיים וטרינריים</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
