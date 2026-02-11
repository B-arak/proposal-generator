const STEPS = [
  'סוג פרויקט',
  'פרטי לקוח',
  'תכולה ומחיר',
  'שלבי תשלום',
  'הערות וסיכום',
];

interface Props {
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function StepIndicator({ currentStep, onStepClick }: Props) {
  return (
    <div className="flex items-center justify-between mb-8">
      {STEPS.map((label, i) => {
        const isActive = i === currentStep;
        const isDone = i < currentStep;
        return (
          <button
            key={i}
            onClick={() => onStepClick(i)}
            className={`flex flex-col items-center gap-1 flex-1 group ${
              i <= currentStep ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <div className="flex items-center w-full">
              {i > 0 && (
                <div
                  className={`h-0.5 flex-1 ${
                    isDone ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              )}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white ring-4 ring-blue-200'
                    : isDone
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {isDone ? '✓' : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 flex-1 ${
                    isDone ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
            <span
              className={`text-xs mt-1 ${
                isActive ? 'text-blue-700 font-bold' : 'text-gray-500'
              }`}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
