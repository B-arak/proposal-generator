import { useState } from 'react';
import { useProposal } from '../../hooks/useProposal';
import { generateAndDownload } from '../../docx/builder';
import { validateProposal } from '../../utils/validation';
import { generateId, formatCurrency } from '../../utils/formatting';
import { PROJECT_TYPE_LABELS } from '../../types/proposal';

interface Props {
  onBack: () => void;
}

export function Step5NotesAndReview({ onBack }: Props) {
  const { proposal, dispatch } = useProposal();
  const [newNote, setNewNote] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const toggleNote = (id: string) => {
    dispatch({
      type: 'SET_NOTES',
      payload: proposal.notes.map(n =>
        n.id === id ? { ...n, isIncluded: !n.isIncluded } : n
      ),
    });
  };

  const removeNote = (id: string) => {
    dispatch({
      type: 'SET_NOTES',
      payload: proposal.notes.filter(n => n.id !== id),
    });
  };

  const addNote = () => {
    if (!newNote.trim()) return;
    dispatch({
      type: 'SET_NOTES',
      payload: [...proposal.notes, { id: generateId(), text: newNote.trim(), isIncluded: true }],
    });
    setNewNote('');
  };

  const handleGenerate = async () => {
    const validationErrors = validateProposal(proposal);
    if (validationErrors.length > 0) {
      setErrors(validationErrors.map(e => e.message));
      return;
    }
    setErrors([]);
    setIsGenerating(true);
    try {
      await generateAndDownload(proposal);
    } catch (err) {
      setErrors([`שגיאה ביצירת הקובץ: ${err}`]);
    } finally {
      setIsGenerating(false);
    }
  };

  const includedScope = proposal.scopeItems.filter(s => s.isIncluded);
  const totalPercent = proposal.paymentStages.reduce((sum, s) => sum + s.percentage, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">הערות וסיכום</h2>

      {/* Notes */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3">הערות</h3>
        <div className="space-y-2 mb-4">
          {proposal.notes.map(note => (
            <div key={note.id} className="flex items-start gap-3 group">
              <input
                type="checkbox"
                checked={note.isIncluded}
                onChange={() => toggleNote(note.id)}
                className="w-5 h-5 text-blue-600 rounded mt-0.5"
              />
              <span className={`flex-1 text-sm ${!note.isIncluded ? 'text-gray-400 line-through' : ''}`}>
                {note.text
                  .replace('{hourlyRate}', String(proposal.architect.hourlyRate))
                  .replace('{validityDays}', String(proposal.validityDays))}
              </span>
              <button
                onClick={() => removeNote(note.id)}
                className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 text-sm"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newNote}
            onChange={e => setNewNote(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addNote()}
            placeholder="הוסף הערה..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addNote}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            +
          </button>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">תוקף ההצעה (ימים)</label>
            <select
              value={proposal.validityDays}
              onChange={e => dispatch({ type: 'SET_FIELD', payload: { validityDays: Number(e.target.value) } })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            >
              <option value={30}>30 ימים</option>
              <option value={60}>60 ימים</option>
              <option value={90}>90 ימים</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">תעריף שעתי (₪)</label>
            <input
              type="number"
              value={proposal.architect.hourlyRate}
              onChange={e =>
                dispatch({
                  type: 'SET_FIELD',
                  payload: { architect: { ...proposal.architect, hourlyRate: Number(e.target.value) } },
                })
              }
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-blue-50 rounded-xl border border-blue-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-3 text-blue-900">סיכום ההצעה</h3>
        <div className="grid grid-cols-2 gap-y-2 text-sm">
          <span className="text-gray-600">סוג פרויקט:</span>
          <span className="font-medium">{PROJECT_TYPE_LABELS[proposal.projectType]}</span>

          <span className="text-gray-600">לקוח:</span>
          <span className="font-medium">{proposal.client.title} {proposal.client.name}</span>

          <span className="text-gray-600">פרויקט:</span>
          <span className="font-medium">{proposal.project.name || '—'}</span>

          <span className="text-gray-600">מיקום:</span>
          <span className="font-medium">{proposal.project.location || '—'}</span>

          <span className="text-gray-600">מחיר:</span>
          <span className="font-medium">
            {proposal.pricing.totalPrice ? `${formatCurrency(proposal.pricing.totalPrice)} ₪` : '—'}
            {!proposal.pricing.includesVAT && proposal.pricing.totalPrice ? ' + מע"מ' : ''}
          </span>

          <span className="text-gray-600">סעיפי תכולה:</span>
          <span className="font-medium">{includedScope.length}</span>

          <span className="text-gray-600">שלבי תשלום:</span>
          <span className={`font-medium ${Math.abs(totalPercent - 100) < 0.01 ? 'text-green-600' : 'text-red-600'}`}>
            {proposal.paymentStages.length} שלבים ({totalPercent}%)
          </span>
        </div>
      </div>

      {/* Errors */}
      {errors.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <h4 className="font-semibold text-red-800 mb-2">יש לתקן לפני הורדה:</h4>
          <ul className="list-disc list-inside text-red-700 text-sm space-y-1">
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="text-gray-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          → חזור
        </button>
        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors disabled:opacity-50 shadow-lg"
        >
          {isGenerating ? 'מייצר...' : 'הורד הצעת מחיר (DOCX)'}
        </button>
      </div>
    </div>
  );
}
