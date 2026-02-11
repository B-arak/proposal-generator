import { useState } from 'react';
import { ProposalProvider, useProposal } from './hooks/useProposal';
import { AppShell } from './components/layout/AppShell';
import { StepIndicator } from './components/layout/StepIndicator';
import { Step0PricingCalc } from './components/wizard/Step0PricingCalc';
import { Step1ProjectType } from './components/wizard/Step1ProjectType';
import { Step2ClientDetails } from './components/wizard/Step2ClientDetails';
import { Step3ScopeAndPricing } from './components/wizard/Step3ScopeAndPricing';
import { Step4PaymentStages } from './components/wizard/Step4PaymentStages';
import { Step5NotesAndReview } from './components/wizard/Step5NotesAndReview';

function WizardContent() {
  const [step, setStep] = useState(-1); // Start at pricing calculator (-1)
  const { dispatch } = useProposal();

  const totalSteps = 5;
  const goNext = () => setStep(s => Math.min(s + 1, totalSteps - 1));
  const goBack = () => setStep(s => Math.max(s - 1, -1));

  const handleUsePricing = (price: number) => {
    dispatch({ type: 'SET_PRICING', payload: { totalPrice: price } });
    setStep(0); // Move to project type step
  };

  const handleSkipCalc = () => {
    setStep(0);
  };

  // Pricing calculator (step -1) shows before the wizard
  if (step === -1) {
    return (
      <Step0PricingCalc
        onUsePricing={handleUsePricing}
        onSkip={handleSkipCalc}
      />
    );
  }

  return (
    <>
      <StepIndicator currentStep={step} onStepClick={setStep} />
      {step === 0 && <Step1ProjectType onNext={goNext} />}
      {step === 1 && <Step2ClientDetails onNext={goNext} onBack={goBack} />}
      {step === 2 && <Step3ScopeAndPricing onNext={goNext} onBack={goBack} />}
      {step === 3 && <Step4PaymentStages onNext={goNext} onBack={goBack} />}
      {step === 4 && <Step5NotesAndReview onBack={goBack} />}
    </>
  );
}

export default function App() {
  return (
    <ProposalProvider>
      <AppShell>
        <WizardContent />
      </AppShell>
    </ProposalProvider>
  );
}
