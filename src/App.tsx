import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import ProgressBar from './components/ProgressBar';
import ThemeToggle from './components/ThemeToggle';
import { AssessmentData, Question, Answer } from './types';

const questions: Question[] = [
  {
    id: 1,
    title: "Response to Name",
    description: "Does the child turn and look when their name is called (without repeated attempts)?",
    options: [
      { id: 'consistent', label: 'Consistent', value: 0, color: 'accent' },
      { id: 'sometimes', label: 'Sometimes', value: 1, color: 'primary' },
      { id: 'rarely', label: 'Rarely/Never', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 2,
    title: "Joint Attention",
    description: "When you point at something across the room, does the child look at it?",
    options: [
      { id: 'yes', label: 'Yes', value: 0, color: 'accent' },
      { id: 'inconsistent', label: 'Inconsistent', value: 1, color: 'primary' },
      { id: 'no', label: 'No', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 3,
    title: "Eye Contact in Interaction",
    description: "During play or communication, does the child make natural eye contact?",
    options: [
      { id: 'frequent', label: 'Frequent', value: 0, color: 'accent' },
      { id: 'limited', label: 'Limited', value: 1, color: 'primary' },
      { id: 'avoids', label: 'Avoids', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 4,
    title: "Communication of Needs",
    description: "How does the child usually express what they want?",
    options: [
      { id: 'words_gestures', label: 'Words/gestures clearly', value: 0, color: 'accent' },
      { id: 'pulling_hand', label: 'Pulling hand/limited signals', value: 1, color: 'primary' },
      { id: 'cries', label: 'Cries/frustration without clear communication', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 5,
    title: "Imitation Skills",
    description: "Can the child copy simple actions (clapping, waving, tapping)?",
    options: [
      { id: 'easily', label: 'Easily', value: 0, color: 'accent' },
      { id: 'with_prompting', label: 'With prompting', value: 1, color: 'primary' },
      { id: 'does_not', label: 'Does not imitate', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 6,
    title: "Pretend / Symbolic Play",
    description: "Does the child engage in pretend play (feeding a doll, using objects imaginatively)?",
    options: [
      { id: 'yes', label: 'Yes', value: 0, color: 'accent' },
      { id: 'minimal', label: 'Minimal', value: 1, color: 'primary' },
      { id: 'none', label: 'None', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 7,
    title: "Social Engagement",
    description: "Does the child try to involve others in play or activities?",
    options: [
      { id: 'actively', label: 'Actively engages', value: 0, color: 'accent' },
      { id: 'occasionally', label: 'Occasionally', value: 1, color: 'primary' },
      { id: 'prefers_alone', label: 'Prefers to play alone consistently', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 8,
    title: "Reaction to Routine Changes",
    description: "How does the child respond when routines or expected patterns change?",
    options: [
      { id: 'adapts', label: 'Adapts easily', value: 0, color: 'accent' },
      { id: 'mild_distress', label: 'Mild distress', value: 1, color: 'primary' },
      { id: 'strong_distress', label: 'Strong distress / meltdown', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 9,
    title: "Repetitive Behaviors",
    description: "Does the child show repeated movements or fixations (hand flapping, lining up toys, spinning objects)?",
    options: [
      { id: 'rare', label: 'Rare/None', value: 0, color: 'accent' },
      { id: 'sometimes', label: 'Sometimes', value: 1, color: 'primary' },
      { id: 'frequent', label: 'Frequent/intense', value: 2, color: 'secondary' }
    ]
  },
  {
    id: 10,
    title: "Sensory Sensitivity",
    description: "Does the child have unusual reactions to sounds, textures, lights, or touch?",
    options: [
      { id: 'typical', label: 'Typical', value: 0, color: 'accent' },
      { id: 'mild', label: 'Mild sensitivity', value: 1, color: 'primary' },
      { id: 'strong', label: 'Strong over/under reaction', value: 2, color: 'secondary' }
    ]
  }
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load saved progress from localStorage
  useEffect(() => {
    const savedAnswers = localStorage.getItem('autism-screening-answers');
    const savedStep = localStorage.getItem('autism-screening-step');
    const savedDarkMode = localStorage.getItem('autism-screening-dark-mode');

    if (savedAnswers) {
      setAnswers(JSON.parse(savedAnswers));
    }
    if (savedStep) {
      setCurrentStep(parseInt(savedStep));
    }
    if (savedDarkMode) {
      setIsDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('autism-screening-answers', JSON.stringify(answers));
    localStorage.setItem('autism-screening-step', currentStep.toString());
    localStorage.setItem('autism-screening-dark-mode', JSON.stringify(isDarkMode));
  }, [answers, currentStep, isDarkMode]);

  const handleAnswer = (questionId: number, answer: Answer) => {
    const newAnswers = [...answers.filter(a => a.questionId !== questionId), answer];
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setAnswers([]);
    setShowResults(false);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const currentQuestion = questions[currentStep];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion?.id);
  const progress = ((currentStep + 1) / questions.length) * 100;

  const assessmentData: AssessmentData = {
    answers,
    questions,
    totalScore: answers.reduce((sum, answer) => sum + answer.value, 0),
    riskLevel: answers.reduce((sum, answer) => sum + answer.value, 0) >= 10 ? 'high' :
               answers.reduce((sum, answer) => sum + answer.value, 0) >= 5 ? 'moderate' : 'low'
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-primary-50 via-white to-secondary-50'
    }`}>
      {/* Background Animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce-subtle"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce-subtle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce-subtle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
            Autism Screening System
          </h1>
          <p className="text-lg font-medium text-gray-700 dark:text-gray-200 max-w-2xl mx-auto">
            A thoughtful assessment tool designed to help understand developmental patterns in children.
            Your responses help create meaningful insights.
          </p>
        </motion.header>

        {/* Theme Toggle */}
        <div className="flex justify-end mb-6">
          <ThemeToggle isDark={isDarkMode} onToggle={toggleDarkMode} />
        </div>

        {/* Progress Bar */}
        {!showResults && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <ProgressBar progress={progress} currentStep={currentStep + 1} totalSteps={questions.length} />
          </motion.div>
        )}

        {/* Main Content */}
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="questionnaire"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Questionnaire
                question={currentQuestion}
                currentAnswer={currentAnswer}
                onAnswer={handleAnswer}
                onNext={handleNext}
                onBack={handleBack}
                isFirst={currentStep === 0}
                isLast={currentStep === questions.length - 1}
                canProceed={!!currentAnswer}
              />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <Results
                data={assessmentData}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;