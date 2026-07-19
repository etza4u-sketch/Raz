import React, { useMemo } from 'react';
import { AnimalInfo, Answers } from '../types';
import { computeMatches, confidenceLabel, readableMatchReasons } from '../utils/matchEngine';

interface Props {
  animal: AnimalInfo;
  answers: Answers;
  onRestart: () => void;
  onEditAnswers: () => void;
}

const CONFIDENCE_STYLES: Record<string, string> = {
  'גבוהה': 'bg-emerald-100 text-emerald-800 border-emerald-300',
  'בינונית': 'bg-amber-100 text-amber-800 border-amber-300',
  'ראשונית': 'bg-slate-100 text-slate-600 border-slate-300',
};

const ResultsScreen: React.FC<Props> = ({ animal, answers, onRestart, onEditAnswers }) => {
  const matches = useMemo(() => computeMatches(animal, answers), [animal, answers]);
  const topMatches = matches.slice(0, 3);
  const onsetSudden = answers['onset-speed'] === 'פתאומי וחריף — תוך שעות';
  const isEndOfLife = answers['quality-of-life'] === 'קשה מאוד — מצב סופני / שיקולי סוף חיים';

  const clinicalContextFields: { label: string; value: string }[] = [
    { label: 'תרופות נוכחיות', value: answers['medications'] as string },
    { label: 'תוספים', value: answers['supplements'] as string },
    { label: 'רגישויות/אלרגיות', value: answers['allergies'] as string },
    { label: 'היסטוריה משפחתית/גזעית', value: answers['family-history'] as string },
    { label: 'טיפולים אלטרנטיביים קודמים', value: answers['prior-treatments'] as string },
  ].filter(f => f.value && f.value.trim().length > 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold text-emerald-800">
          תוצאות עבור {animal.name || 'בעל החיים'} ({animal.species}{animal.breed ? `, ${animal.breed}` : ''}, {animal.age})
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          ההתאמות דורגו לפי מספר הסימפטומים התואמים ולפי הצלבת הסימפטום הפקוליארי (MSMV) שהוזן בטקסט החופשי.
        </p>
      </div>

      {topMatches.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center text-slate-600">
          לא נמצאה התאמה מובהקת דיה על בסיס התשובות שהוזנו. מומלץ להשלים פרטים נוספים באנמנזה
          (בפרט תצפית ישירה וסימפטום פקוליארי) או להיוועץ בהומאופת וטרינרי מוסמך.
        </div>
      ) : (
        <div className="space-y-6">
          {topMatches.map((match, index) => {
            const label = confidenceLabel(match);
            const reasons = readableMatchReasons(animal, answers, match.matchedTags);
            return (
              <div key={match.remedy.id} className="border border-slate-200 rounded-2xl p-5 shadow-sm bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-emerald-900">
                    {index + 1}. {match.remedy.hebrewName}{' '}
                    <span className="text-slate-400 font-normal italic">({match.remedy.latinName})</span>
                  </h3>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${CONFIDENCE_STYLES[label]}`}>
                    רמת התאמה: {label}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-3">
                  ממלכה: {match.remedy.kingdom} · זיקת איברים (Organotropism): {match.remedy.organotropism.join(', ')}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-slate-700 text-sm mb-1">מאפייני מפתח (Keynotes)</p>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                      {match.remedy.keynotes.map(k => <li key={k}>{k}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-700 text-sm mb-1">התאמות שזוהו בשאלון</p>
                    {reasons.length > 0 ? (
                      <ul className="list-disc list-inside text-sm text-emerald-700 space-y-1">
                        {reasons.map(r => <li key={r}>{r}</li>)}
                      </ul>
                    ) : (
                      <p className="text-sm text-slate-400">אין התאמות ישירות מהשאלון המובנה (המילון להלן)</p>
                    )}
                    {match.peculiarHits.length > 0 && (
                      <p className="text-sm text-emerald-800 mt-2 font-medium">
                        🎯 סימפטום פקוליארי (MSMV) תואם: {match.peculiarHits.join(', ')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-emerald-900">
                  <p className="font-semibold mb-1">הנחיית דינמיזציה (פוטנץ)</p>
                  <p><span className="font-medium">אקוטי:</span> {match.remedy.potencyGuidance.acute}</p>
                  <p><span className="font-medium">כרוני:</span> {match.remedy.potencyGuidance.chronic}</p>
                  {match.remedy.potencyGuidance.special && (
                    <p className="mt-1 text-emerald-700">💡 {match.remedy.potencyGuidance.special}</p>
                  )}
                </div>

                {match.remedy.caseReference && (
                  <p className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-2">
                    <span className="font-semibold">מקרה בוחן קליני: </span>{match.remedy.caseReference}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {clinicalContextFields.length > 0 && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm text-slate-700 space-y-1">
          <p className="font-bold text-slate-800 mb-1">🗂️ רקע קליני שנרשם (לעיון הווטרינר/ההומאופת)</p>
          {clinicalContextFields.map(f => (
            <p key={f.label}><span className="font-medium">{f.label}:</span> {f.value}</p>
          ))}
          <p className="text-xs text-slate-500 pt-1">
            יש להעביר מידע זה לווטרינר/הומאופת המטפל, בפרט לבדיקת אינטראקציות אפשריות עם טיפול קיים.
          </p>
        </div>
      )}

      {isEndOfLife && (
        <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 text-sm text-violet-900 space-y-1">
          <p className="font-bold">🕊️ ליווי במצב סופני</p>
          <p>
            כאשר המצב מוגדר כסופני, מטרת הטיפול ההומאופתי עשויה לעבור מריפוי להקלה ולליווי — לאפשר "מעבר חלק",
            הפחתת סבל ותמיכה בכוח החיוני עד קצה, ולעיתים כחלופה מכבדת להמתת חסד אקטיבית. זהו תהליך רגיש
            הדורש ליווי צמוד של וטרינר וליווי רגשי לבעלים, ולא החלטה שיש לקבל על סמך כלי זה בלבד.
          </p>
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-900 space-y-2">
        <p className="font-bold">📋 עקרונות מעקב חיוניים (מתוך הפרוטוקול הקליני)</p>
        <ul className="list-disc list-inside space-y-1">
          <li>
            <span className="font-medium">החמרה ראשונית (Aggravation):</span> החמרה זמנית קלה בסימפטומים לאחר מתן הרמדי היא
            לרוב סימן חיובי לבחירה נכונה — אין להיבהל, אך יש להמשיך לעקוב.
          </li>
          <li>
            <span className="font-medium">כלל הזהב:</span> {onsetSudden
              ? 'מכיוון שדווח על מצב אקוטי — אם אין שיפור תוך 24-48 שעות, יש להעריך מחדש את הפרוגנוזה ואת בחירת הרמדי, ולפנות לווטרינר.'
              : 'במצבים אקוטיים, אם אין שיפור תוך 24-48 שעות יש להעריך מחדש את בחירת הרמדי ולשקול פנייה לווטרינר.'}
          </li>
          <li>
            <span className="font-medium">יוניסיזם:</span> מומלץ לתת רמדי אחת בלבד בכל פעם ולהימנע מתערובות (קומפלקסים) שלא נבדקו.
          </li>
          <li>
            לפני קביעת אבחנה הומיאופתית סופית — יש לוודא ששלילת גורם זר מכני/פיזי (כגון גוף זר, שבר, זיהום) בוצעה על ידי וטרינר.
          </li>
        </ul>
      </div>

      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-900">
        <p className="font-bold mb-1">⚠️ הבהרה רפואית</p>
        <p>
          המידע וההמלצות במסך זה נועדו לשמש ככלי עזר לימודי/קליני בלבד ואינם מהווים אבחנה רפואית, מרשם, או תחליף
          לבדיקה וטרינרית פרונטלית. אין להשתמש בכלי זה במקום פנייה לווטרינר מוסמך, ובפרט במצבי חירום, כאב עז, קושי
          נשימה, דימום משמעותי או הרעלה — יש לפנות לטיפול וטרינרי דחוף מיידית.
        </p>
      </div>

      <div className="flex justify-between pt-2">
        <button onClick={onEditAnswers} className="text-slate-500 hover:text-slate-700 font-medium px-4 py-2">
          עריכת תשובות
        </button>
        <button
          onClick={onRestart}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-6 rounded-full shadow-md transition-colors"
        >
          שאלון חדש
        </button>
      </div>
    </div>
  );
};

export default ResultsScreen;
