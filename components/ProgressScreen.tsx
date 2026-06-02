import React, { useMemo } from 'react';
import { Lesson, Answers } from '../types';

interface ProgressScreenProps {
  lesson: Lesson;
  answers: Answers;
  onRestart: () => void;
}

const ProgressScreen: React.FC<ProgressScreenProps> = ({ lesson, answers, onRestart }) => {
  const scoreDetails = useMemo(() => {
    let correctCount = 0;
    lesson.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / lesson.questions.length) * 100);
    return { correctCount, total: lesson.questions.length, percentage };
  }, [lesson, answers]);

  const getFeedbackMessage = () => {
    if (scoreDetails.percentage === 100) return 'מדהים! אתם מומחים במתן תורה!';
    if (scoreDetails.percentage >= 80) return 'כל הכבוד! הבנה מצוינת של החומר.';
    if (scoreDetails.percentage >= 60) return 'יפה מאוד, אתם בדרך הנכונה.';
    return 'מעניין, כדאי לעבור על השיעור פעם נוספת.';
  };

  return (
    <div className="space-y-8 animate-fade-in text-center">
      <div className="bg-amber-100 p-8 rounded-full inline-block shadow-inner mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-amber-900">השלמתם את השיעור!</h2>
        <p className="text-xl text-slate-600">{getFeedbackMessage()}</p>
      </div>

      <div className="bg-white p-8 rounded-2xl border-2 border-amber-200 shadow-lg max-w-md mx-auto">
        <div className="text-5xl font-black text-amber-700 mb-2">{scoreDetails.percentage}%</div>
        <div className="text-slate-500 font-medium">
          עניתם נכון על {scoreDetails.correctCount} מתוך {scoreDetails.total} שאלות
        </div>

        <div
          className="w-full bg-slate-200 rounded-full h-4 mt-6"
          role="progressbar"
          aria-valuenow={scoreDetails.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="ציון סופי"
        >
          <div
            className="bg-amber-600 h-4 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${scoreDetails.percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h3 className="text-xl font-bold text-slate-800">מה למדנו בשיעור זה?</h3>
        <div className="text-right bg-slate-50 p-6 rounded-xl border border-slate-200 max-w-2xl mx-auto">
            <ul className="space-y-3">
                {lesson.highlights.map((h, i) => (
                    <li key={i} className="flex items-center text-slate-700">
                        <span className="text-amber-600 ml-2">✓</span>
                        {h}
                    </li>
                ))}
            </ul>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
        <button
          onClick={onRestart}
          className="bg-amber-700 text-white font-bold py-3 px-10 rounded-lg hover:bg-amber-800 transition-all shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          חזרה לדף הבית
        </button>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-white text-amber-700 border-2 border-amber-700 font-bold py-3 px-10 rounded-lg hover:bg-amber-50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          צפייה בתשובות
        </button>
      </div>
    </div>
  );
};

export default ProgressScreen;
