import { Answers, AnimalInfo, RemedyMatch, Tag } from '../types';
import { REMEDIES } from '../data/remedies';
import { QUESTIONS } from '../data/questionnaire';

const PECULIAR_WEIGHT = 2.5;

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

/** אוסף את כל התגיות שנבחרו על ידי המשתמש בשאלון, כולל תגיות אוטומטיות מפרטי החיה,
 *  ומחזיר גם מיפוי תגית -> התשובות (הטקסט הקריא) שהניבו אותה, לצורך הצגה למשתמש. */
function collectTags(animal: AnimalInfo, answers: Answers): { tags: Set<Tag>; tagToLabels: Map<Tag, Set<string>> } {
  const tags = new Set<Tag>();
  const tagToLabels = new Map<Tag, Set<string>>();

  const addTag = (tag: Tag, label: string) => {
    tags.add(tag);
    if (!tagToLabels.has(tag)) tagToLabels.set(tag, new Set());
    tagToLabels.get(tag)!.add(label);
  };

  if (animal.sex === 'נקבה' || animal.sex === 'נקבה מעוקרת') {
    addTag('sex-female', `מין: ${animal.sex}`);
  }

  for (const question of QUESTIONS) {
    if (question.kind === 'text') continue;
    const answer = answers[question.id];
    if (!answer) continue;
    const selectedLabels = Array.isArray(answer) ? answer : [answer];
    for (const option of question.options ?? []) {
      if (selectedLabels.includes(option.label)) {
        option.tags.forEach(t => addTag(t, option.label));
      }
    }
  }

  return { tags, tagToLabels };
}

/** מזהה מילות מפתח של הרמדי בתוך הטקסט החופשי שתיאר את הסימפטום הפקוליארי (MSMV). */
function findPeculiarHits(peculiarText: string, keywords: string[]): string[] {
  if (!peculiarText) return [];
  const normalizedText = normalize(peculiarText);
  return keywords.filter(keyword => normalizedText.includes(normalize(keyword)));
}

export function computeMatches(animal: AnimalInfo, answers: Answers): RemedyMatch[] {
  const { tags: collectedTags, tagToLabels } = collectTags(animal, answers);
  const peculiarText = typeof answers['msmv-peculiar'] === 'string' ? (answers['msmv-peculiar'] as string) : '';

  const matches: RemedyMatch[] = REMEDIES.map(remedy => {
    const matchedTags = remedy.tags.filter(tag => collectedTags.has(tag));
    const peculiarHits = findPeculiarHits(peculiarText, remedy.peculiarKeywords);

    const score = matchedTags.length + peculiarHits.length * PECULIAR_WEIGHT;
    const maxPossible = remedy.tags.length + remedy.peculiarKeywords.length * PECULIAR_WEIGHT;

    return { remedy, score, maxPossible, matchedTags, peculiarHits };
  });

  return matches
    .filter(m => m.score > 0)
    .sort((a, b) => b.score - a.score || b.matchedTags.length - a.matchedTags.length);
}

/** ממיר את התגיות התואמות של רמדי לרשימת תשובות קריאות שנבחרו על ידי המשתמש, לצורך הסבר בתוצאות. */
export function readableMatchReasons(animal: AnimalInfo, answers: Answers, matchedTags: Tag[]): string[] {
  const { tagToLabels } = collectTags(animal, answers);
  const reasons = new Set<string>();
  for (const tag of matchedTags) {
    tagToLabels.get(tag)?.forEach(label => reasons.add(label));
  }
  return Array.from(reasons);
}

export function confidenceLabel(match: RemedyMatch): 'גבוהה' | 'בינונית' | 'ראשונית' {
  const ratio = match.maxPossible > 0 ? match.score / match.maxPossible : 0;
  if (match.matchedTags.length >= 4 || match.peculiarHits.length >= 1) {
    if (ratio >= 0.4) return 'גבוהה';
  }
  if (match.matchedTags.length >= 2) return 'בינונית';
  return 'ראשונית';
}
