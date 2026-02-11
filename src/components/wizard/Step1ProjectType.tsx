import { useProposal } from '../../hooks/useProposal';
import { PROJECT_TYPE_LABELS, PROJECT_TYPE_ICONS, type ProjectType } from '../../types/proposal';

const PROJECT_TYPES: ProjectType[] = [
  'residential',
  'tama38_2',
  'public_building',
  'feasibility',
  'taba',
  'custom',
];

interface Props {
  onNext: () => void;
}

export function Step1ProjectType({ onNext }: Props) {
  const { proposal, dispatch } = useProposal();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">בחר סוג פרויקט</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {PROJECT_TYPES.map(pt => (
          <button
            key={pt}
            onClick={() => dispatch({ type: 'SET_PROJECT_TYPE', payload: pt })}
            className={`p-6 rounded-xl border-2 text-center transition-all hover:shadow-md ${
              proposal.projectType === pt
                ? 'border-blue-600 bg-blue-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-blue-300'
            }`}
          >
            <div className="text-3xl mb-2">{PROJECT_TYPE_ICONS[pt]}</div>
            <div className="font-semibold">{PROJECT_TYPE_LABELS[pt]}</div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            תאריך לועזי
          </label>
          <input
            type="text"
            value={proposal.gregorianDate}
            onChange={e =>
              dispatch({ type: 'SET_FIELD', payload: { gregorianDate: e.target.value } })
            }
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            תאריך עברי (אופציונלי)
          </label>
          <input
            type="text"
            value={proposal.hebrewDate}
            placeholder={"למשל: א' אב תשפ\"ו"}
            onChange={e =>
              dispatch({ type: 'SET_FIELD', payload: { hebrewDate: e.target.value } })
            }
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex justify-start">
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
