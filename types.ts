// דומיין הנתונים של מנתח השאלונים ההומאופתיים הווטרינריים

export type Species = 'כלב' | 'חתול' | 'סוס' | 'פרה/בקר' | 'עז/כבשה' | 'עוף/תרנגולת' | 'ארנב' | 'אחר';

export type Onset = 'פתאומי (חריף)' | 'הדרגתי (כרוני)' | 'לא ידוע';

// כל תג מייצג מאפיין קליני/התנהגותי שניתן להצליב מול "חתימת" הרמדי במאגר
export type Tag = string;

export interface AnimalInfo {
  name: string;
  species: Species;
  breed: string;
  age: string;
  sex: 'זכר' | 'זכר מסורס' | 'נקבה' | 'נקבה מעוקרת' | 'לא ידוע';
}

export interface QuestionOption {
  label: string;
  tags: Tag[];
  // משקל בונוס לאפשרויות שמייצגות סימפטום "פקוליארי" (ייחודי) לפי עקרון ה-MSMV
  peculiar?: boolean;
}

export type QuestionKind = 'single' | 'multi' | 'text';

export interface Question {
  id: string;
  section: string;
  text: string;
  helper?: string;
  kind: QuestionKind;
  options?: QuestionOption[];
  placeholder?: string;
}

export interface Answers {
  // עבור single: מחרוזת בודדת (label הנבחר). עבור multi: מערך מחרוזות. עבור text: מחרוזת חופשית.
  [questionId: string]: string | string[];
}

export interface Remedy {
  id: string;
  latinName: string;
  hebrewName: string;
  kingdom: 'מינרלי' | 'צמחי' | 'בעלי חיים' | 'נוזודה/אחר';
  keynotes: string[];
  organotropism: string[];
  // תגיות שמניבות ניקוד כאשר הן מופיעות אצל התשובות של המטופל
  tags: Tag[];
  // מילות מפתח לזיהוי בטקסט חופשי (הסימפטום הפקוליארי / MSMV)
  peculiarKeywords: string[];
  potencyGuidance: {
    acute: string;
    chronic: string;
    special?: string;
  };
  caseReference?: string;
}

export interface RemedyMatch {
  remedy: Remedy;
  score: number;
  maxPossible: number;
  matchedTags: Tag[];
  peculiarHits: string[];
}

export type AppState = 'welcome' | 'animal-info' | 'questionnaire' | 'results';
