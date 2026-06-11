import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-8 animate-fade-in">
      <div className="bg-amber-100 p-8 rounded-full shadow-inner">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-amber-900">ברוכים הבאים ללימוד תנ"ך</h2>
        <p className="text-xl text-amber-800 max-w-2xl">
          צאו למסע מרתק בסיפורי המקרא, למדו את ההיסטוריה של עם ישראל והעמיקו בערכי הנצח של התורה.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl">
        <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
          <h3 className="font-bold text-amber-800 mb-2">שיעורים אינטראקטיביים</h3>
          <p className="text-sm text-slate-600">תוכן עשיר ומעניין על אירועי המפתח בתנ"ך.</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
          <h3 className="font-bold text-amber-800 mb-2">בחן את עצמך</h3>
          <p className="text-sm text-slate-600">שאלונים קצרים לוודא שהבנתם את החומר הנלמד.</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm">
          <h3 className="font-bold text-amber-800 mb-2">התקדמות אישית</h3>
          <p className="text-sm text-slate-600">עקבו אחרי הלמידה שלכם והפכו למומחים בתנ"ך.</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onStart}
          className="bg-amber-700 text-white font-bold py-4 px-12 rounded-xl hover:bg-amber-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-amber-500 focus-visible:ring-opacity-50 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg text-xl"
        >
          התחילו ללמוד: מתן תורה
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;
