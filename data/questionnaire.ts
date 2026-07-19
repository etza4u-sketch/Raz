import { Question } from '../types';

// שאלון אנמנזה וטרינרי-הומאופתי, בנוי לפי מתודולוגיית M.A.S.H ועקרון ה-MSMV
// (Minimum Syndrome Maximum Value) המתוארים במאמרי המקור: הצלבת סימפטומים
// אובייקטיביים (פיזיים) עם סימפטומים "פקוליאריים" (ייחודיים לפרט) ולא למחלה עצמה.

export const QUESTIONS: Question[] = [
  // --- רקע ואטיולוגיה ---
  {
    id: 'etiology',
    section: 'רקע ואטיולוגיה',
    text: 'מה הוביל להופעת המצב, למיטב ידיעתך? (ניתן לבחור כמה)',
    helper: 'האבחנה הקלינית הרשמית (Clinical Diagnosis) היא תנאי סף – שאלון זה מהווה כלי עזר ואינו תחליף לה.',
    kind: 'multi',
    options: [
      { label: 'בהלה/פחד פתאומי (רעש, אירוע מפחיד)', tags: ['onset-sudden', 'cause-fright'] },
      { label: 'טראומה — נפילה, מכה, תאונת דרכים', tags: ['cause-trauma', 'post-fall-or-hit'] },
      { label: 'פגיעה עצבית/מחיצה חזקה (למשל בזנב, בגפיים, בעמוד השדרה)', tags: ['cause-nerve-injury', 'symptom-paralysis-after-trauma'] },
      { label: 'חשד לגוף זר תקוע (קוץ, שבב, עצם)', tags: ['cause-foreign-body'] },
      { label: 'אכילת יתר, מזון לא מתאים או חשיפה לחומר רעיל', tags: ['cause-overeating-toxins'] },
      { label: 'אובדן/פרידה — בן זוג לחיים, בעלים, חבר להקה', tags: ['cause-grief-loss'] },
      { label: 'לאחר ניתוח (כולל סירוס/עיקור)', tags: ['cause-post-surgical', 'cause-sharp-instrument-wound'] },
      { label: 'נשיכה מחיה אחרת או פצע דקירה (מסמר וכד׳)', tags: ['cause-puncture-wound', 'cause-animal-bite'] },
      { label: 'כוויה או צריבה', tags: ['cause-burn-scald'] },
      { label: 'חשיפה לקור ולחות', tags: ['worse-cold-damp'] },
      { label: 'ממצא של מסה/גידול שאובחן וטרינרית', tags: ['cause-tumor-mass'] },
      { label: 'לא ידוע / התפתחות הדרגתית ללא גורם ברור', tags: [] },
    ],
  },
  {
    id: 'onset-speed',
    section: 'רקע ואטיולוגיה',
    text: 'קצב הופעת התסמינים',
    kind: 'single',
    options: [
      { label: 'פתאומי וחריף — תוך שעות', tags: ['onset-sudden'] },
      { label: 'הדרגתי — לאורך ימים/שבועות/חודשים', tags: [] },
      { label: 'לא ידוע', tags: [] },
    ],
  },

  // --- קונסטיטוציה ---
  {
    id: 'temp-preference',
    section: 'קונסטיטוציה',
    text: 'העדפת חום/קור',
    kind: 'single',
    options: [
      { label: 'קופאת בקלות, מחפשת חום ומקום מוגן', tags: ['constitution-chilly', 'wants-warmth'] },
      { label: 'סובלת מחום, מעדיפה קרירות ואוויר פתוח', tags: ['worse-heat'] },
      { label: 'אין העדפה בולטת', tags: [] },
    ],
  },
  {
    id: 'thirst',
    section: 'קונסטיטוציה',
    text: 'דפוס שתיית מים',
    kind: 'single',
    options: [
      { label: 'כמעט ולא שותה, גם במצבים בהם מצפים לצמא', tags: ['thirst-absent'] },
      { label: 'שותה בלגימות קטנות אך תכופות מאוד', tags: ['thirst-frequent-small-sips'] },
      { label: 'שותה כמויות גדולות בבת אחת אך במרווחים ארוכים', tags: ['thirst-large-infrequent'] },
      { label: 'מחפשת במיוחד מים קרים', tags: ['thirst-cold-water'] },
      { label: 'רגיל, ללא ייחוד', tags: [] },
    ],
  },
  {
    id: 'body-vitality',
    section: 'קונסטיטוציה',
    text: 'מבנה גוף וחיוניות כלליים',
    kind: 'single',
    options: [
      { label: 'שמנמנה, איטית, נוטה לעצלות ולחילוף חומרים איטי', tags: ['constitution-overweight-sluggish'] },
      { label: 'רזה, חסרת עמידות, נחלשת מהר מהצפוי', tags: ['constitution-weak-stamina'] },
      { label: 'רגיל/תקין', tags: [] },
    ],
  },
  {
    id: 'young-development',
    section: 'קונסטיטוציה',
    text: '(לחיות צעירות בלבד) האם ניכרת התפתחות איטית מהמצופה או בקיעת שיניים פעילה?',
    kind: 'multi',
    options: [
      { label: 'התפתחות גופנית איטית מהמצופה לגיל', tags: ['growth-slow-development'] },
      { label: 'בקיעת שיניים פעילה (גורים/גורות/חתלתולים צעירים)', tags: ['age-teething'] },
      { label: 'לא רלוונטי', tags: [] },
    ],
  },

  // --- אופי והתנהגות ---
  {
    id: 'temperament-general',
    section: 'אופי והתנהגות',
    text: 'איך היית מתאר/ת את אופי החיה באופן כללי (גם לפני המחלה)?',
    helper: 'זהו את המאפיינים ה"ייחודיים לפרט" ולא רק סימפטומי מחלה כלליים — זהו לב שאלון ה-M.A.S.H.',
    kind: 'multi',
    options: [
      { label: 'דומיננטית/תוקפנית באופן עקבי', tags: ['temperament-dominant-aggressive'] },
      { label: 'מתנהגת כדומיננטית אך נראית חסרת ביטחון "מתחת לפני השטח"', tags: ['temperament-dominant-insecure'] },
      { label: 'ביישנית, חוששת, נרתעת', tags: ['temperament-timid'] },
      { label: 'דבקנית מאוד, מחפשת קרבה מתמדת', tags: ['temperament-clingy'] },
      { label: 'עצמאית עד כדי אדישות חריגה', tags: ['temperament-indifferent-unusual'] },
      { label: 'עצלנית, לא ממהרת להתאמץ', tags: ['temperament-lazy'] },
      { label: 'עצבנית וחסרת סבלנות בדרך כלל', tags: ['temperament-irritable'] },
      { label: 'רגישה רגשית מאוד, "בוכיינית"', tags: ['temperament-weepy', 'temperament-emotional-sensitive'] },
      { label: 'חברותית מאוד, מחבבת אנשים וקרבה', tags: ['temperament-affectionate'] },
      { label: 'זהירה ועקשנית', tags: ['temperament-cautious-stubborn'] },
      { label: 'קנאית כלפי חיות/אנשים אחרים', tags: ['temperament-jealous'] },
    ],
  },
  {
    id: 'temperament-when-ill',
    section: 'אופי והתנהגות',
    text: 'איך האופי משתנה כרגע, בזמן המחלה/הכאב?',
    kind: 'multi',
    options: [
      { label: 'הפכה תוקפנית (נשיכה/נהמה) רק כשהיא חולה — שלא כרגיל לה', tags: ['temperament-aggressive-when-ill'] },
      { label: 'עצבנית וחסרת סבלנות קיצונית לגבי הטיפול בה', tags: ['temperament-irritable-when-ill'] },
      { label: 'רגישה לכאב הרבה מעבר למצופה מהממצא הפיזי', tags: ['symptom-pain-oversensitive', 'symptom-extreme-pain-sensitivity'] },
      { label: 'מסרבת לחלוטין לבדיקה או למגע במקום הכואב', tags: ['temperament-refuses-exam'] },
      { label: 'נרגעת רק כשנישאת/מוחזקת בזרועות', tags: ['better-carried'] },
      { label: 'מחמירה/בוכה כשמניחים אותה למטה', tags: ['worse-being-put-down'] },
      { label: 'מטילה שתן מפחד/כניעות במגע עם זרים או בנזיפה', tags: ['symptom-submissive-urination'] },
      { label: 'כעס מודחק/עקצנות בעקבות אירוע שחשה בו השפלה', tags: ['temperament-suppressed-anger', 'temperament-indignant'] },
      { label: 'זעם פתאומי כשכואב לה', tags: ['temperament-sudden-rage-from-pain'] },
      { label: 'אין שינוי ניכר באופי', tags: [] },
    ],
  },
  {
    id: 'fears',
    section: 'אופי והתנהגות',
    text: 'פחדים בולטים',
    kind: 'multi',
    options: [
      { label: 'רעמים וזיקוקים', tags: ['fear-thunder-fireworks'] },
      { label: 'חושך', tags: ['fear-dark'] },
      { label: 'חרדת ציפייה לפני אירועים (למשל נסיעה, ביקור וטרינר)', tags: ['temperament-anticipatory-anxiety'] },
      { label: 'אי-שקט/חרדה כללית ללא סיבה ברורה', tags: ['temperament-anxious'] },
      { label: 'פאניקה/בהלה קיצונית ברגעים מסוימים', tags: ['temperament-panic'] },
      { label: 'ללא פחדים בולטים', tags: [] },
    ],
  },
  {
    id: 'worse-time',
    section: 'אופי והתנהגות',
    text: 'האם יש זמן יום מובהק שבו המצב מחמיר?',
    kind: 'single',
    options: [
      { label: 'בלילה, בכלליות', tags: ['worse-night'] },
      { label: 'ספציפית אחרי חצות הלילה', tags: ['worse-after-midnight'] },
      { label: 'בין השעות 16:00-20:00', tags: ['worse-4-8pm'] },
      { label: 'לפני סופות רעמים (רגישות ברומטרית)', tags: ['worse-before-thunderstorm'] },
      { label: 'אין דפוס זמן ברור', tags: [] },
    ],
  },

  // --- מודליות: החמרה והטבה ---
  {
    id: 'modality-motion',
    section: 'מודליות (החמרה/הטבה)',
    text: 'השפעת תנועה על המצב',
    kind: 'single',
    options: [
      { label: 'מחמיר מכל תנועה, ולו הקלה ביותר — מעדיפה לשכב ללא ניע', tags: ['worse-any-motion', 'better-lying-still', 'temperament-wants-to-be-left-alone'] },
      { label: 'נוקשה/קשה בתחילת התנועה אך משתפרת ככל שממשיכה לזוז', tags: ['symptom-stiffness-better-motion', 'worse-initial-motion', 'better-continued-motion'] },
      { label: 'חסרת מנוחה, מתקשה למצוא תנוחה נוחה כלשהי', tags: ['temperament-restless-position'] },
      { label: 'חולשה בולטת או חוסר תיאום בהליכה', tags: ['symptom-weakness-trembling', 'symptom-ataxia'] },
      { label: 'ללא השפעה ניכרת', tags: [] },
    ],
  },
  {
    id: 'modality-touch',
    section: 'מודליות (החמרה/הטבה)',
    text: 'תגובה למגע ולטמפרטורה מקומית',
    kind: 'single',
    options: [
      { label: 'מחמירה במגע ובטלטול (אפילו קל)', tags: ['worse-touch', 'worse-jarring'] },
      { label: 'רגישה במיוחד לשילוב של מגע וקור יחד באזור הפגוע', tags: ['worse-cold-touch'] },
      { label: 'משתפרת כשמקררים את האזור (קרח/מים קרים)', tags: ['better-cold-application'] },
      { label: 'משתפרת כשמחממים את האזור', tags: ['better-warmth'] },
      { label: 'ללא השפעה ניכרת', tags: [] },
    ],
  },
  {
    id: 'modality-weather',
    section: 'מודליות (החמרה/הטבה)',
    text: 'השפעת מזג אוויר',
    kind: 'single',
    options: [
      { label: 'מחמיר בקור ולחות', tags: ['worse-cold-damp'] },
      { label: 'מחמיר ברוח קרה ויבשה', tags: ['worse-cold-dry-wind'] },
      { label: 'מחמיר בחום ובחדרים סגורים, משתפר באוויר פתוח', tags: ['worse-heat-closed-room', 'better-open-air'] },
      { label: 'מחמיר בחום באופן כללי', tags: ['worse-heat'] },
      { label: 'ללא השפעה ניכרת', tags: [] },
    ],
  },
  {
    id: 'modality-comfort',
    section: 'מודליות (החמרה/הטבה)',
    text: 'מה מרגיע/משפר את מצבה הרגשי-פיזי?',
    kind: 'multi',
    options: [
      { label: 'נוכחות וניחום (ליווי צמוד, דיבור רגוע)', tags: ['better-consolation'] },
      { label: 'פעילות גופנית נמרצת', tags: ['better-vigorous-exercise'] },
      { label: 'שום דבר לא ממש עוזר, מעדיפה להישאר לבד', tags: ['temperament-wants-to-be-left-alone'] },
    ],
  },

  // --- סימפטומים פיזיים ---
  {
    id: 'symptoms-discharge',
    section: 'סימפטומים פיזיים',
    text: 'הפרשות, מוגלה ופצעים',
    kind: 'multi',
    options: [
      { label: 'אבצס/נפיחות עם מוגלה', tags: ['symptom-abscess-pus'] },
      { label: 'הפרשה כרונית שאינה נסגרת (פיסטולה)', tags: ['symptom-chronic-suppuration'] },
      { label: 'הפרשה בעלת ריח חזק וחריף/מסריח', tags: ['discharge-offensive'] },
      { label: 'הפרשה סמיכה, צהובה-ירקרקה, לא צורבת', tags: ['discharge-thick-bland-yellow-green'] },
      { label: 'אין הפרשות חריגות', tags: [] },
    ],
  },
  {
    id: 'symptoms-pain',
    section: 'סימפטומים פיזיים',
    text: 'אופי הכאב (אם ניתן לאבחן מהתנהגות)',
    kind: 'multi',
    options: [
      { label: 'כאב חד כמו דקירת קוץ/שבב', tags: ['symptom-splinter-pain'] },
      { label: 'כאב יורה לאורך מסלול מוגדר (כמו לאורך עצב)', tags: ['symptom-shooting-pain'] },
      { label: 'כאב עוקצני/צורב יחד עם נפיחות', tags: ['symptom-stinging-pain', 'symptom-edema-swelling'] },
      { label: 'כאב צורב במיוחד (למשל בהשתנה או בעור)', tags: ['symptom-burning-pain'] },
      { label: 'לא ניתן לאפיין / לא רלוונטי', tags: [] },
    ],
  },
  {
    id: 'symptoms-skin',
    section: 'סימפטומים פיזיים',
    text: 'עור ופרווה',
    kind: 'multi',
    options: [
      { label: 'גירוד כרוני המחמיר בחום/לאחר רחצה', tags: ['symptom-chronic-skin', 'worse-bathing'] },
      { label: 'פריחה עם שלפוחיות קטנות', tags: ['symptom-vesicular-rash'] },
      { label: 'פתחי גוף (עיניים/אוזניים/פי הטבעת) אדומים ומגורים', tags: ['symptom-red-orifices'] },
      { label: 'ריח גוף חזק במיוחד', tags: ['odor-strong'] },
      { label: 'אין ממצאי עור בולטים', tags: [] },
    ],
  },
  {
    id: 'symptoms-digestive',
    section: 'סימפטומים פיזיים',
    text: 'עיכול ותיאבון',
    kind: 'multi',
    options: [
      { label: 'נפיחות בטן/גזים', tags: ['symptom-bloating'] },
      { label: 'סימפטומים המתחילים או בולטים בצד ימין', tags: ['symptom-right-sided'] },
      { label: 'מאמצי הטלה/עשיית צרכים לא יעילים (straining)', tags: ['symptom-ineffectual-straining'] },
      { label: 'הקאות ו/או שלשול חדים', tags: ['symptom-vomiting-diarrhea-acute'] },
      { label: 'תיאבון מוגבר מהרגיל באופן ניכר', tags: ['appetite-increased'] },
      { label: 'עיכול לא סדיר בדרך כלל', tags: ['digestion-irregular'] },
      { label: 'ללא ממצאים בולטים', tags: [] },
    ],
  },
  {
    id: 'symptoms-urinary-repro',
    section: 'סימפטומים פיזיים',
    text: 'מערכת שתן ורבייה',
    kind: 'multi',
    options: [
      { label: 'צריבה עזה ומאמצי השתנה תכופים', tags: ['symptom-urinary-straining', 'symptom-burning-pain'] },
      { label: 'בעיות הורמונליות/מחזור רבייה', tags: ['symptom-hormonal-reproductive'] },
      { label: 'ללא ממצאים בולטים', tags: [] },
    ],
  },
  {
    id: 'symptoms-systemic',
    section: 'סימפטומים פיזיים',
    text: 'מערכתי וכללי',
    kind: 'multi',
    options: [
      { label: 'חום גבוה פתאומי עם אודם וחום מקומי', tags: ['symptom-fever-high', 'symptom-heat-redness'] },
      { label: 'נטייה כללית לשטפי דם/דימומים קלים', tags: ['symptom-bleeding-tendency'] },
      { label: 'חבורות/שטפי דם כחולים-שחורים עמוקים', tags: ['symptom-deep-bruising'] },
      { label: 'חבורות/רגישות שטחית לאחר חבלה', tags: ['symptom-bruising'] },
      { label: 'ריריות ועור יבשים מאוד', tags: ['symptom-dry-mucous-membranes'] },
      { label: 'הזעה מוגברת (בעיקר בראש)', tags: ['symptom-excess-sweating'] },
      { label: 'דלקת מפרקים המתחילה בגפיים תחתונות ועולה כלפי מעלה', tags: ['symptom-joint-ascending'] },
      { label: 'תשישות מהירה, מעבר לצפוי מהמצב', tags: ['symptom-rapid-exhaustion'] },
      { label: 'עפעפיים כבדים/צונחים, מבט "ישנוני"', tags: ['symptom-drooping-eyelids'] },
      { label: 'סימפטומים סותרים/לא עקביים (למשל תיאבון שמשתנה קיצונית)', tags: ['symptom-paradoxical'] },
      { label: 'עוויתות או רגישות עוויתית', tags: ['symptom-spasmodic'] },
      { label: 'ללא ממצאים נוספים', tags: [] },
    ],
  },

  // --- הסימפטום הייחודי (MSMV) ---
  {
    id: 'msmv-peculiar',
    section: 'הסימפטום הייחודי (MSMV)',
    text: 'תאר/י במילים שלך את הדבר הכי מוזר, ייחודי או יוצא-דופן שבעל החיים מפגין — גם אם נראה לא קשור למחלה עצמה',
    helper: 'לפי עקרון ה-MSMV (Minimum Syndrome Maximum Value): הצלבת הסימפטום הפיזי עם סימפטום פקוליארי (ייחודי לפרט) היא לרוב המפתח לבחירת הרמדי המדויקת — גם ללא היסטוריה רפואית מלאה.',
    kind: 'text',
  },
];

export const SECTIONS: string[] = Array.from(new Set(QUESTIONS.map(q => q.section)));
