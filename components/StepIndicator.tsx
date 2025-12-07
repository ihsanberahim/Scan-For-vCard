import React from 'react';
import { AppState } from '../types';
import { Scan, Edit3, QrCode } from 'lucide-react';

interface StepIndicatorProps {
  currentState: AppState;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentState }) => {
  const getStepStatus = (step: number) => {
    let activeStep = 1;
    if (currentState === AppState.REVIEW) activeStep = 2;
    if (currentState === AppState.RESULT) activeStep = 3;
    
    if (step < activeStep) return 'completed';
    if (step === activeStep) return 'active';
    return 'pending';
  };

  const steps = [
    { id: 1, label: 'Scan', icon: Scan },
    { id: 2, label: 'Review', icon: Edit3 },
    { id: 3, label: 'Share', icon: QrCode },
  ];

  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex justify-between items-center relative">
        {/* Connector Line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 transform -translate-y-1/2 rounded-full"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-indigo-600 -z-10 transform -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out"
          style={{ width: currentState === AppState.RESULT ? '100%' : currentState === AppState.REVIEW ? '50%' : '0%' }}
        ></div>

        {steps.map((step) => {
          const status = getStepStatus(step.id);
          const Icon = step.icon;
          
          return (
            <div key={step.id} className="flex flex-col items-center bg-white p-2 rounded-lg">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300
                ${status === 'completed' || status === 'active' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-300 text-gray-400'}
              `}>
                <Icon size={20} />
              </div>
              <span className={`text-xs font-medium mt-1 ${status === 'active' ? 'text-indigo-600' : 'text-gray-500'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;