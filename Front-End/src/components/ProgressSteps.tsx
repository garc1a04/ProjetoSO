import React from 'react';

interface ProgressStepsProps {
  currentStep: number;
  totalSteps: number;
  steps?: string[];
}

export function ProgressSteps({ currentStep, totalSteps, steps }: ProgressStepsProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step, index) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center gap-2">
              <div 
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 
                  ${step <= currentStep 
                    ? 'bg-[var(--color-primary)] text-white' 
                    : 'bg-gray-200 text-[var(--color-text-tertiary)]'
                  }
                  ${step === currentStep ? 'ring-4 ring-blue-100' : ''}`}
              >
                {step < currentStep ? (
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                    <path d="M1 8L7 14L19 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <span>{step}</span>
                )}
              </div>
              {steps && (
                <span className={`text-sm ${step <= currentStep ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-tertiary)]'}`}>
                  {steps[index]}
                </span>
              )}
            </div>
            {index < totalSteps - 1 && (
              <div className="flex-1 h-1 mx-4 rounded-full bg-gray-200">
                <div 
                  className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-300"
                  style={{ width: step < currentStep ? '100%' : '0%' }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <p className="text-center mt-4 text-[var(--color-text-secondary)]">
        Etapa {currentStep} de {totalSteps}
      </p>
    </div>
  );
}
