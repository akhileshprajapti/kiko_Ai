import React from 'react';
import { CheckCircle } from 'lucide-react';

interface ProgressIndicatorProps {
  stages: string[];
  currentStage: number;
  onStageClick: (stage: number) => void;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  stages,
  currentStage,
  onStageClick
}) => {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-nowrap overflow-x-auto hide-scrollbar">
          <div className="flex items-center w-full">
            {stages.map((stage, index) => (
              <React.Fragment key={index}>
                {/* Stage button */}
                <button
                  className={`flex items-center ${index <= currentStage ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
                  onClick={() => index <= currentStage && onStageClick(index)}
                  disabled={index > currentStage}
                >
                  <div className="flex items-center justify-center flex-shrink-0">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-300 ${
                        index < currentStage 
                          ? 'bg-success text-white' 
                          : index === currentStage
                          ? 'bg-primary text-white'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {index < currentStage ? (
                        <CheckCircle size={16} />
                      ) : (
                        index + 1
                      )}
                    </div>
                  </div>
                  <span 
                    className={`ml-2 text-sm font-medium whitespace-nowrap ${
                      index < currentStage 
                        ? 'text-success' 
                        : index === currentStage
                        ? 'text-primary'
                        : 'text-gray-500'
                    }`}
                  >
                    {stage}
                  </span>
                </button>
                
                {/* Connector line */}
                {index < stages.length - 1 && (
                  <div className="flex-1 mx-2 h-1 rounded-full min-w-8 max-w-24 transition-all duration-300 flex-shrink-0">
                    <div 
                      className={`h-full rounded-full ${
                        index < currentStage ? 'bg-success' : 'bg-gray-200'
                      }`}
                      style={{ width: '100%' }}
                    ></div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;