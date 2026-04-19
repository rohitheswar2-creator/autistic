import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { Question, Answer } from '../types';

interface QuestionnaireProps {
  question: Question;
  currentAnswer: Answer | undefined;
  onAnswer: (questionId: number, answer: Answer) => void;
  onNext: () => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
  canProceed: boolean;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({
  question,
  currentAnswer,
  onAnswer,
  onNext,
  onBack,
  isFirst,
  isLast,
  canProceed
}) => {
  const handleOptionSelect = (option: Question['options'][0]) => {
    const answer: Answer = {
      questionId: question.id,
      value: option.value,
      label: option.label,
      color: option.color
    };
    onAnswer(question.id, answer);
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      accent: 'from-accent-400 to-accent-600 hover:from-accent-500 hover:to-accent-700',
      primary: 'from-primary-400 to-primary-600 hover:from-primary-500 hover:to-primary-700',
      secondary: 'from-secondary-400 to-secondary-600 hover:from-secondary-500 hover:to-secondary-700'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.accent;
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Question Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 mb-8"
      >
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {question.title}
        </motion.h2>

        <motion.p
          className="text-lg font-semibold text-gray-800 dark:text-gray-200 leading-relaxed mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {question.description}
        </motion.p>

        {/* Answer Options */}
        <div className="space-y-4">
          {question.options.map((option, index) => (
            <motion.button
              key={option.id}
              onClick={() => handleOptionSelect(option)}
              className={`option-card w-full text-left group ${
                currentAnswer?.label === option.label ? 'option-selected' : ''
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    currentAnswer?.label === option.label
                      ? `bg-gradient-to-r ${getColorClasses(option.color)} border-transparent`
                      : 'border-gray-400 dark:border-gray-400 group-hover:border-primary-500 dark:group-hover:border-primary-400'
                  }`}>
                    {currentAnswer?.label === option.label && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <span className={`text-lg font-semibold transition-colors duration-200 ${
                    currentAnswer?.label === option.label
                      ? 'text-gray-900 dark:text-white'
                      : 'text-gray-800 dark:text-gray-100 group-hover:text-gray-900 dark:group-hover:text-gray-100'
                  }`}>
                    {option.label}
                  </span>
                </div>

                {currentAnswer?.label === option.label && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${getColorClasses(option.color)}`}
                  />
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Navigation */}
      <motion.div
        className="flex justify-between items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          onClick={onBack}
          disabled={isFirst}
          className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
            isFirst
              ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'btn-secondary hover:scale-105'
          }`}
          whileHover={!isFirst ? { scale: 1.05 } : {}}
          whileTap={!isFirst ? { scale: 0.95 } : {}}
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Back</span>
        </motion.button>

        <motion.button
          onClick={onNext}
          disabled={!canProceed}
          className={`flex items-center space-x-2 px-8 py-3 rounded-xl font-medium transition-all duration-200 ${
            canProceed
              ? 'btn-primary'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
          whileHover={canProceed ? { scale: 1.05 } : {}}
          whileTap={canProceed ? { scale: 0.95 } : {}}
        >
          <span>{isLast ? 'View Results' : 'Next'}</span>
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Encouraging Message */}
      <motion.div
        className="text-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-gray-600 dark:text-gray-300 italic font-medium">
          {currentAnswer
            ? "Great choice! Let's continue with the next question."
            : "Take your time to choose the option that best describes the child's behavior."
          }
        </p>
      </motion.div>
    </div>
  );
};

export default Questionnaire;