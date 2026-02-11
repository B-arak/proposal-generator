import { useProposal } from '../../hooks/useProposal';
import { generateId } from '../../utils/formatting';
import { useState } from 'react';

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export function Step3ScopeAndPricing({ onNext, onBack }: Props) {
  const { proposal, dispatch } = useProposal();
  const [newScope, setNewScope] = useState('');

  const toggleScope = (id: string) => {
    dispatch({
      type: 'SET_SCOPE_ITEMS',
      payload: proposal.scopeItems.map(s =>
        s.id === id ? { ...s, isIncluded: !s.isIncluded } : s
      ),
    });
  };

  const addScope = () => {
    if (!newScope.trim()) return;
    dispatch({
      type: 'SET_SCOPE_ITEMS',
      payload: [...proposal.scopeItems, { id: generateId(), description: newScope.trim(), isIncluded: true }],
    });
    setNewScope('');
  };

  const removeScope = (id: string) => {
    dispatch({
      type: 'SET_SCOPE_ITEMS',
      payload: proposal.scopeItems.filter(s => s.id !== id),
    });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">תכולת עבודה ותמחור</h2>

      {/* Intro text */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">פתיח ההצעה</h3>
        <textarea
          value={proposal.introText}
          onChange={e => dispatch({ type: 'SET_FIELD', payload: { introText: e.target.value } })}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Scope items */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">תכולת העבודה</h3>
        <div className="space-y-2 mb-4">
          {proposal.scopeItems.map(item => (
            <div key={item.id} className="flex items-center gap-3 group">
              <input
                type="checkbox"
                checked={item.isIncluded}
                onChange={() => toggleScope(item.id)}
                className="w-5 h-5 text-blue-600 rounded"
              />
              <span className={`flex-1 ${!item.isIncluded ? 'text-gray-400 line-through' : ''}`}>
                {item.description}
              </span>
              <button
                onClick={() => removeScope(item.id)}
                className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                title="הסר"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newScope}
            onChange={e => setNewScope(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addScope()}
            placeholder="הוסף סעיף תכולה..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addScope}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Pricing */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">תמחור</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">מחיר כולל (₪) *</label>
            <input
              type="number"
              value={proposal.pricing.totalPrice ?? ''}
              onChange={e =>
                dispatch({
                  type: 'SET_PRICING',
                  payload: { totalPrice: e.target.value ? Number(e.target.value) : null },
                })
              }
              placeholder="480,000"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={proposal.pricing.includesVAT}
                onChange={e =>
                  dispatch({ type: 'SET_PRICING', payload: { includesVAT: e.target.checked } })
                }
                className="w-5 h-5 text-blue-600 rounded"
              />
              <span>כולל מע"מ</span>
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">תעריף למ"ר נוסף (₪)</label>
            <input
              type="number"
              value={proposal.pricing.perSqmOverage ?? ''}
              onChange={e =>
                dispatch({
                  type: 'SET_PRICING',
                  payload: { perSqmOverage: e.target.value ? Number(e.target.value) : null },
                })
              }
              placeholder="220"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">הערת תעריף נוסף</label>
            <input
              type="text"
              value={proposal.pricing.overageNote}
              onChange={e =>
                dispatch({ type: 'SET_PRICING', payload: { overageNote: e.target.value } })
              }
              placeholder="תנאי תוספת מחיר..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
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
