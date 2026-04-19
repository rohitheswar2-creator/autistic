import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ProgressBarProps {
  progress: number;
  currentStep: number;
  totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, currentStep, totalSteps }) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          Question {currentStep} of {totalSteps}
        </span>
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
          {Math.round(progress)}% Complete
        </span>
      </div>

      <div className="relative">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        {/* Step indicators */}
        <div className="flex justify-between mt-2">
          {Array.from({ length: totalSteps }, (_, i) => (
            <div
              key={i}
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-300 ${
                i < currentStep
                  ? 'bg-accent-500 border-accent-500 text-white'
                  : i === currentStep
                  ? 'border-primary-500 text-primary-500 bg-white dark:bg-gray-800'
                  : 'border-gray-300 dark:border-gray-600 text-gray-400'
              }`}
            >
              {i < currentStep ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <span className="text-xs font-medium">{i + 1}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;