import { useProposal } from '../../hooks/useProposal';

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export function Step2ClientDetails({ onNext, onBack }: Props) {
  const { proposal, dispatch } = useProposal();

  const showUnits = proposal.projectType === 'residential' || proposal.projectType === 'tama38_2';
  const showDunam = proposal.projectType === 'taba';

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">פרטי לקוח ופרויקט</h2>

      {/* Client details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">פרטי הלקוח</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">תואר</label>
            <select
              value={proposal.client.title}
              onChange={e => dispatch({ type: 'SET_CLIENT', payload: { title: e.target.value } })}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="מר">מר</option>
              <option value="גב'">גב'</option>
              <option value="חברת">חברת</option>
              <option value="">ללא</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">שם הלקוח *</label>
            <input
              type="text"
              value={proposal.client.name}
              onChange={e => dispatch({ type: 'SET_CLIENT', payload: { name: e.target.value } })}
              placeholder="שם מלא"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ארגון / חברה</label>
            <input
              type="text"
              value={proposal.client.organization}
              onChange={e => dispatch({ type: 'SET_CLIENT', payload: { organization: e.target.value } })}
              placeholder="שם החברה"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Project details */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">פרטי הפרויקט</h3>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">שם הפרויקט * (ישמש ככותרת ההצעה)</label>
            <input
              type="text"
              value={proposal.project.name}
              onChange={e => dispatch({ type: 'SET_PROJECT', payload: { name: e.target.value } })}
              placeholder='למשל: תכנון בית כנסת מרכזי - כרמי הנדיב'
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">מיקום / כתובת</label>
              <input
                type="text"
                value={proposal.project.location}
                onChange={e => dispatch({ type: 'SET_PROJECT', payload: { location: e.target.value } })}
                placeholder="עיר, רחוב"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">גוש / חלקה</label>
              <input
                type="text"
                value={proposal.project.gushHelka}
                onChange={e => dispatch({ type: 'SET_PROJECT', payload: { gushHelka: e.target.value } })}
                placeholder="גוש 1234 חלקה 56"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">שטח במ"ר</label>
              <input
                type="number"
                value={proposal.project.areaSqm ?? ''}
                onChange={e => dispatch({ type: 'SET_PROJECT', payload: { areaSqm: e.target.value ? Number(e.target.value) : null } })}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {showDunam && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">שטח בדונם</label>
                <input
                  type="number"
                  step="0.01"
                  value={proposal.project.areaDunam ?? ''}
                  onChange={e => dispatch({ type: 'SET_PROJECT', payload: { areaDunam: e.target.value ? Number(e.target.value) : null } })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
            {showUnits && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">מספר יחידות דיור</label>
                <input
                  type="number"
                  value={proposal.project.areaUnits ?? ''}
                  onChange={e => dispatch({ type: 'SET_PROJECT', payload: { areaUnits: e.target.value ? Number(e.target.value) : null } })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">פרטי מגרש</label>
            <input
              type="text"
              value={proposal.project.plotDetails}
              onChange={e => dispatch({ type: 'SET_PROJECT', payload: { plotDetails: e.target.value } })}
              placeholder="מגרש 681 ע&quot;פ תכנית..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">מצב תכנוני</label>
            <textarea
              value={proposal.project.zoningInfo}
              onChange={e => dispatch({ type: 'SET_PROJECT', payload: { zoningInfo: e.target.value } })}
              rows={2}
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
