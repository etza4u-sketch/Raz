import React, { useState } from 'react';
import { AnimalInfo, Species } from '../types';

interface Props {
  initial: AnimalInfo;
  onSubmit: (info: AnimalInfo) => void;
  onBack: () => void;
}

const SPECIES_OPTIONS: Species[] = ['כלב', 'חתול', 'סוס', 'פרה/בקר', 'עז/כבשה', 'עוף/תרנגולת', 'ארנב', 'אחר'];

const AnimalInfoForm: React.FC<Props> = ({ initial, onSubmit, onBack }) => {
  const [info, setInfo] = useState<AnimalInfo>(initial);

  const update = <K extends keyof AnimalInfo>(key: K, value: AnimalInfo[K]) => {
    setInfo(prev => ({ ...prev, [key]: value }));
  };

  const canContinue = info.species && info.age.trim().length > 0;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-emerald-800">פרטי בעל החיים</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">שם החיה</span>
          <input
            type="text"
            value={info.name}
            onChange={e => update('name', e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            placeholder="לדוגמה: ריקי"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">מין ביולוגי</span>
          <select
            value={info.species}
            onChange={e => update('species', e.target.value as Species)}
            className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            {SPECIES_OPTIONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">גזע</span>
          <input
            type="text"
            value={info.breed}
            onChange={e => update('breed', e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            placeholder="לדוגמה: לברדור, מעורב וכד׳"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">גיל</span>
          <input
            type="text"
            value={info.age}
            onChange={e => update('age', e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            placeholder="לדוגמה: 3 שנים / 6 שבועות"
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-slate-700">מין (זכר/נקבה)</span>
          <select
            value={info.sex}
            onChange={e => update('sex', e.target.value as AnimalInfo['sex'])}
            className="mt-1 w-full rounded-lg border border-slate-300 p-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          >
            <option value="זכר">זכר</option>
            <option value="זכר מסורס">זכר מסורס</option>
            <option value="נקבה">נקבה</option>
            <option value="נקבה מעוקרת">נקבה מעוקרת</option>
            <option value="לא ידוע">לא ידוע</option>
          </select>
        </label>
      </div>

      <div className="flex justify-between pt-2">
        <button onClick={onBack} className="text-slate-500 hover:text-slate-700 font-medium px-4 py-2">
          חזרה
        </button>
        <button
          onClick={() => canContinue && onSubmit(info)}
          disabled={!canContinue}
          className="bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-full shadow-md transition-colors"
        >
          המשך לשאלון
        </button>
      </div>
    </div>
  );
};

export default AnimalInfoForm;
