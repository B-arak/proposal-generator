import { useProposal } from '../../hooks/useProposal';
import { generateId, hebrewLetter } from '../../utils/formatting';
import { PAYMENT_TEMPLATES } from '../../data/paymentTemplates';

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export function Step4PaymentStages({ onNext, onBack }: Props) {
  const { proposal, dispatch } = useProposal();
  const stages = proposal.paymentStages;

  const total = stages.reduce((sum, s) => sum + s.percentage, 0);
  const isValid = Math.abs(total - 100) < 0.01;

  const updateStage = (id: string, field: 'percentage' | 'description', value: string) => {
    dispatch({
      type: 'SET_PAYMENT_STAGES',
      payload: stages.map(s =>
        s.id === id
          ? { ...s, [field]: field === 'percentage' ? Number(value) || 0 : value }
          : s
      ),
    });
  };

  const addStage = () => {
    dispatch({
      type: 'SET_PAYMENT_STAGES',
      payload: [...stages, { id: generateId(), percentage: 0, description: '' }],
    });
  };

  const removeStage = (id: string) => {
    dispatch({
      type: 'SET_PAYMENT_STAGES',
      payload: stages.filter(s => s.id !== id),
    });
  };

  const moveStage = (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= stages.length) return;
    const newStages = [...stages];
    [newStages[index], newStages[newIndex]] = [newStages[newIndex], newStages[index]];
    dispatch({ type: 'SET_PAYMENT_STAGES', payload: newStages });
  };

  const resetToDefault = () => {
    dispatch({
      type: 'SET_PAYMENT_STAGES',
      payload: PAYMENT_TEMPLATES[proposal.projectType].map(s => ({ ...s, id: generateId() })),
    });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">שלבי תשלום</h2>
        <button
          onClick={resetToDefault}
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          איפוס לברירת מחדל
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>סה"כ</span>
            <span className={isValid ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
              {total.toFixed(1)}%
            </span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                isValid ? 'bg-green-500' : total > 100 ? 'bg-red-500' : 'bg-yellow-500'
              }`}
              style={{ width: `${Math.min(total, 100)}%` }}
            />
          </div>
          {!isValid && (
            <p className="text-red-600 text-sm mt-1">
              {total > 100 ? `עודף של ${(total - 100).toFixed(1)}%` : `חסרים ${(100 - total).toFixed(1)}%`}
            </p>
          )}
        </div>

        {/* Table header */}
        <div className="grid grid-cols-[40px_60px_80px_1fr_80px] gap-2 mb-2 text-sm font-semibold text-gray-500 border-b pb-2">
          <span></span>
          <span>שלב</span>
          <span>אחוז</span>
          <span>תיאור</span>
          <span></span>
        </div>

        {/* Stage rows */}
        <div className="space-y-2">
          {stages.map((stage, i) => (
            <div key={stage.id} className="grid grid-cols-[40px_60px_80px_1fr_80px] gap-2 items-center group">
              <div className="flex flex-col gap-0.5">
                <button
                  onClick={() => moveStage(i, -1)}
                  disabled={i === 0}
                  className="text-gray-400 hover:text-gray-600 disabled:opacity-20 text-xs"
                >
                  ▲
                </button>
                <button
                  onClick={() => moveStage(i, 1)}
                  disabled={i === stages.length - 1}
                  className="text-gray-400 hover:text-gray-600 disabled:opacity-20 text-xs"
                >
                  ▼
                </button>
              </div>
              <span className="text-center font-medium text-gray-600">{hebrewLetter(i)}</span>
              <input
                type="number"
                step="0.5"
                min="0"
                max="100"
                value={stage.percentage || ''}
                onChange={e => updateStage(stage.id, 'percentage', e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-center focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                value={stage.description}
                onChange={e => updateStage(stage.id, 'description', e.target.value)}
                className="border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={() => removeStage(stage.id)}
                className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity text-center"
              >
                ✕ הסר
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addStage}
          className="mt-4 w-full border-2 border-dashed border-gray-300 text-gray-500 rounded-lg py-2 hover:border-blue-400 hover:text-blue-600 transition-colors"
        >
          + הוסף שלב
        </button>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-gray-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          → חזור
        </button>
        <button
          onClick={onNext}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          הבא ←
        </button>
      </div>
    </div>
  );
}
