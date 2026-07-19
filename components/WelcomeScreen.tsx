import React from 'react';

interface Props {
  onStart: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="text-center space-y-6">
      <div className="text-6xl">🐾</div>
      <h2 className="text-2xl font-bold text-emerald-800">מנתח שאלונים הומאופתיים לבעלי חיים</h2>
      <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
        כלי עזר קליני המבוסס על מתודולוגיית האנמנזה ההומאופתית הווטרינרית (M.A.S.H) ועקרון
        ה-<span dir="ltr" className="font-mono">MSMV</span> (Minimum Syndrome Maximum Value).
        מלאו שאלון קצר על החיה ועל התסמינים, וקבלו הצעה מדורגת לרמדי הומאופתית מתאימה עם הנחיית דינמיזציה (פוטנץ).
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-right text-sm text-amber-900 max-w-2xl mx-auto">
        <p className="font-bold mb-1">⚠️ חשוב לדעת</p>
        <p>
          כלי זה הוא כלי תמיכה בהחלטה קלינית בלבד ואינו תחליף לאבחנה וטרינרית קונבנציונלית, לבדיקה גופנית או
          לייעוץ עם וטרינר/הומאופת וטרינרי מוסמך. אבחנה קלינית קונבנציונלית היא תנאי סף הכרחי לפני כל טיפול הומאופתי.
          במצבי חירום או החמרה — פנו מיידית לווטרינר.
        </p>
      </div>

      <button
        onClick={onStart}
        className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-8 rounded-full shadow-md transition-colors text-lg"
      >
        התחלת שאלון חדש
      </button>
    </div>
  );
};

export default WelcomeScreen;
