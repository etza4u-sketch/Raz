import React, { useMemo, useState } from 'react';
import { Answers, Question } from '../types';
import { QUESTIONS, SECTIONS } from '../data/questionnaire';

interface Props {
  initialAnswers: Answers;
  onFinish: (answers: Answers) => void;
  onBack: () => void;
}

const QuestionOptionButton: React.FC<{
  label: string;
  selected: boolean;
  shape: 'radio' | 'checkbox';
  onClick: () => void;
}> = ({ label, selected, shape, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full text-right rounded-xl border p-3 transition-colors flex items-center gap-3 ${
      selected
        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
        : 'bg-white border-slate-200 hover:border-emerald-300 text-slate-700'
    }`}
  >
    <span
      className={`inline-block w-4 h-4 flex-shrink-0 border-2 ${shape === 'radio' ? 'rounded-full' : 'rounded'} ${
        selected ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300'
      }`}
    />
    <span>{label}</span>
  </button>
);

const QuestionBlock: React.FC<{
  question: Question;
  value: string | string[] | undefined;
  onChange: (value: string | string[]) => void;
}> = ({ question, value, onChange }) => {
  if (question.kind === 'text') {
    return (
      <div className="space-y-2">
        <p className="font-semibold text-slate-800">{question.text}</p>
        {question.helper && <p className="text-sm text-slate-500">{question.helper}</p>}
        <textarea
          value={(value as string) ?? ''}
          onChange={e => onChange(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-slate-300 p-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          placeholder="לדוגמה: מפחדת בכל פעם שמרימים אותה מהשולחן, גם כשאין כאב נראה לעין..."
        />
      </div>
    );
  }

  const selectedArray = Array.isArray(value) ? value : value ? [value] : [];

  const toggle = (label: string) => {
    if (question.kind === 'single') {
      onChange(label === value ? '' : label);
    } else {
      const exists = selectedArray.includes(label);
      onChange(exists ? selectedArray.filter(l => l !== label) : [...selectedArray, label]);
    }
  };

  return (
    <div className="space-y-2">
      <p className="font-semibold text-slate-800">{question.text}</p>
      {question.helper && <p className="text-sm text-slate-500">{question.helper}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
        {question.options?.map(opt => (
          <QuestionOptionButton
            key={opt.label}
            label={opt.label}
            selected={selectedArray.includes(opt.label)}
            shape={question.kind === 'single' ? 'radio' : 'checkbox'}
            onClick={() => toggle(opt.label)}
          />
        ))}
      </div>
    </div>
  );
};

const QuestionnaireWizard: React.FC<Props> = ({ initialAnswers, onFinish, onBack }) => {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [sectionIndex, setSectionIndex] = useState(0);

  const currentSection = SECTIONS[sectionIndex];
  const questionsInSection = useMemo(
    () => QUESTIONS.filter(q => q.section === currentSection),
    [currentSection]
  );

  const isFirst = sectionIndex === 0;
  const isLast = sectionIndex === SECTIONS.length - 1;

  const setAnswer = (id: string, value: string | string[]) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  const goNext = () => {
    if (isLast) {
      onFinish(answers);
    } else {
      setSectionIndex(i => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    if (isFirst) {
      onBack();
    } else {
      setSectionIndex(i => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between text-sm text-slate-500 mb-1">
          <span>{currentSection}</span>
          <span>{sectionIndex + 1} / {SECTIONS.length}</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="bg-emerald-600 h-2 rounded-full transition-all"
            style={{ width: `${((sectionIndex + 1) / SECTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-8">
        {questionsInSection.map(q => (
          <QuestionBlock
            key={q.id}
            question={q}
            value={answers[q.id]}
            onChange={value => setAnswer(q.id, value)}
          />
        ))}
      </div>

      <div className="flex justify-between pt-2">
        <button onClick={goBack} className="text-slate-500 hover:text-slate-700 font-medium px-4 py-2">
          חזרה
        </button>
        <button
          onClick={goNext}
          className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-6 rounded-full shadow-md transition-colors"
        >
          {isLast ? 'קבלת המלצה' : 'המשך'}
        </button>
      </div>
    </div>
  );
};

export default QuestionnaireWizard;
