import { useState } from 'react';
import type { PricingInput, PricingComparison, BuildingCategory } from '../../types/pricing';
import { BUILDING_CATEGORY_LABELS, BUILDING_CATEGORY_ICONS } from '../../types/pricing';
import { calculatePricing } from '../../data/pricingEngine';
import { formatCurrency } from '../../utils/formatting';

const CATEGORIES: BuildingCategory[] = [
  'residential_multi', 'residential_private', 'public_building',
  'commercial', 'office', 'tama38', 'renovation', 'feasibility',
];

interface Props {
  onUsePricing: (totalPrice: number) => void;
  onSkip: () => void;
}

export function Step0PricingCalc({ onUsePricing, onSkip }: Props) {
  const [input, setInput] = useState<PricingInput>({
    category: 'residential_multi',
    areaSqm: 0,
    numberOfUnits: undefined,
    estimatedConstructionCost: undefined,
    complexity: 'standard',
    location: 'center',
    includesInterior: false,
    includesSupervision: true,
    includesFeasibility: false,
  });

  const [result, setResult] = useState<PricingComparison | null>(null);

  const calculate = () => {
    if (input.areaSqm <= 0) return;
    setResult(calculatePricing(input));
  };

  const updateInput = (partial: Partial<PricingInput>) => {
    setInput(prev => ({ ...prev, ...partial }));
    setResult(null);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">🧮 מחשבון תמחור</h2>
        <p className="text-gray-600">הזן את פרטי הפרויקט וקבל המלצת מחיר מבוססת נתונים</p>
      </div>

      {/* Category Selection */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">סוג הפרויקט</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => updateInput({ category: cat })}
              className={`p-3 rounded-lg border-2 text-center text-sm transition-all ${
                input.category === cat
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-xl mb-1">{BUILDING_CATEGORY_ICONS[cat]}</div>
              <div className="font-medium">{BUILDING_CATEGORY_LABELS[cat]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Parameters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">פרמטרים</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">שטח (מ"ר) *</label>
            <input
              type="number"
              value={input.areaSqm || ''}
              onChange={e => updateInput({ areaSqm: Number(e.target.value) || 0 })}
              placeholder="500"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {(input.category === 'residential_multi' || input.category === 'tama38') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">מספר יח"ד</label>
              <input
                type="number"
                value={input.numberOfUnits || ''}
                onChange={e => updateInput({ numberOfUnits: Number(e.target.value) || undefined })}
                placeholder="45"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">אומדן עלות בנייה (₪, אופציונלי)</label>
            <input
              type="number"
              value={input.estimatedConstructionCost || ''}
              onChange={e => updateInput({ estimatedConstructionCost: Number(e.target.value) || undefined })}
              placeholder="5,000,000"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">רמת מורכבות</label>
            <select
              value={input.complexity}
              onChange={e => updateInput({ complexity: e.target.value as PricingInput['complexity'] })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            >
              <option value="simple">פשוט (מבנה סטנדרטי)</option>
              <option value="standard">רגיל</option>
              <option value="complex">מורכב (עיצוב מיוחד / אתגרי)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">אזור</label>
            <select
              value={input.location}
              onChange={e => updateInput({ location: e.target.value as PricingInput['location'] })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            >
              <option value="center">מרכז</option>
              <option value="periphery">פריפריה</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6 mt-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={input.includesSupervision}
              onChange={e => updateInput({ includesSupervision: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm">כולל פיקוח/ליווי ביצוע</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={input.includesInterior}
              onChange={e => updateInput({ includesInterior: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm">כולל עיצוב פנים</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={input.includesFeasibility}
              onChange={e => updateInput({ includesFeasibility: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <span className="text-sm">כולל בדיקת היתכנות</span>
          </label>
        </div>

        <button
          onClick={calculate}
          disabled={input.areaSqm <= 0}
          className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors disabled:opacity-40"
        >
          חשב מחיר מומלץ
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Recommendation Box */}
          <div className="bg-gradient-to-l from-green-50 to-emerald-50 rounded-xl border-2 border-green-300 p-6">
            <h3 className="text-lg font-bold text-green-800 mb-3">💡 המלצת מחיר</h3>
            <div className="flex items-center gap-6 mb-4">
              <div className="text-center">
                <div className="text-sm text-gray-500">מינימום</div>
                <div className="text-xl font-bold text-gray-700">{formatCurrency(result.recommended.min)} ₪</div>
              </div>
              <div className="text-center flex-1">
                <div className="text-sm text-green-700 font-medium">מומלץ</div>
                <div className="text-3xl font-black text-green-700">{formatCurrency(result.recommended.sweet)} ₪</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-500">מקסימום</div>
                <div className="text-xl font-bold text-gray-700">{formatCurrency(result.recommended.max)} ₪</div>
              </div>
            </div>
            {/* Visual range bar */}
            <div className="relative h-4 bg-gray-200 rounded-full mb-3">
              <div
                className="absolute h-full bg-gradient-to-l from-green-400 to-emerald-500 rounded-full"
                style={{
                  left: '10%',
                  right: '10%',
                }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-green-700 border-2 border-white rounded-full shadow"
                style={{ left: '50%', transform: 'translate(-50%, -50%)' }}
              />
            </div>
            <p className="text-sm text-gray-600">{result.recommended.reasoning}</p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-semibold mb-3">📊 השוואת שיטות תמחור</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-right py-2 px-3">שיטה</th>
                    <th className="text-right py-2 px-3">מקור</th>
                    <th className="text-right py-2 px-3">מחיר כולל</th>
                    <th className="text-right py-2 px-3">מחיר/מ"ר</th>
                    <th className="text-right py-2 px-3">% מבנייה</th>
                    <th className="text-right py-2 px-3">ביטחון</th>
                  </tr>
                </thead>
                <tbody>
                  {result.results.map((r, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3 font-medium">{r.methodName}</td>
                      <td className="py-2 px-3 text-gray-500">{r.source}</td>
                      <td className="py-2 px-3 font-bold">{formatCurrency(r.totalPrice)} ₪</td>
                      <td className="py-2 px-3">{formatCurrency(r.pricePerSqm)} ₪</td>
                      <td className="py-2 px-3">
                        {r.percentOfConstruction ? `${r.percentOfConstruction}%` : '—'}
                      </td>
                      <td className="py-2 px-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                          r.confidence === 'high' ? 'bg-green-100 text-green-700' :
                          r.confidence === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-500'
                        }`}>
                          {r.confidence === 'high' ? 'גבוה' : r.confidence === 'medium' ? 'בינוני' : 'נמוך'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Breakdown details */}
            <div className="mt-4 space-y-2">
              {result.results.map((r, i) => (
                <div key={i} className="text-xs text-gray-500">
                  <span className="font-medium">{r.methodName}:</span> {r.breakdown}
                  {r.notes && <span className="text-gray-400"> ({r.notes})</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Historical Match */}
          {result.historicalMatch && (
            <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
              <h3 className="text-lg font-semibold mb-2 text-amber-800">📋 פרויקט דומה מהעבר</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <span className="text-gray-600">פרויקט:</span>
                <span className="font-medium">{result.historicalMatch.projectName}</span>
                <span className="text-gray-600">שטח:</span>
                <span>{formatCurrency(result.historicalMatch.areaSqm)} מ"ר</span>
                <span className="text-gray-600">מחיר:</span>
                <span className="font-bold">{formatCurrency(result.historicalMatch.priceThen)} ₪</span>
                <span className="text-gray-600">מחיר/מ"ר:</span>
                <span>{formatCurrency(result.historicalMatch.pricePerSqm)} ₪</span>
                <span className="text-gray-600">תאריך:</span>
                <span>{result.historicalMatch.date}</span>
                <span className="text-gray-600">דמיון:</span>
                <span className={`font-medium ${
                  result.historicalMatch.similarity > 70 ? 'text-green-600' :
                  result.historicalMatch.similarity > 40 ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {result.historicalMatch.similarity}%
                </span>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => onUsePricing(result.recommended.sweet)}
              className="flex-1 bg-green-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              השתמש במחיר המומלץ ({formatCurrency(result.recommended.sweet)} ₪) →
            </button>
            <button
              onClick={() => {
                const custom = prompt('הזן מחיר מותאם אישית:');
                if (custom) onUsePricing(Number(custom));
              }}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-300"
            >
              מחיר אחר
            </button>
          </div>
        </div>
      )}

      {/* Skip link */}
      {!result && (
        <div className="text-center mt-4">
          <button
            onClick={onSkip}
            className="text-gray-400 hover:text-gray-600 text-sm underline"
          >
            דלג - אני יודע כמה אני רוצה לגבות
          </button>
        </div>
      )}
    </div>
  );
}
