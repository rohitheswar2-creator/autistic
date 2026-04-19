import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { RotateCcw, Download, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { AssessmentData, RiskInsights } from '../types';

interface ResultsProps {
  data: AssessmentData;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ data, onRestart }) => {
  const { totalScore, riskLevel, answers, questions } = data;

  // Calculate risk insights
  const getRiskInsights = (): RiskInsights => {
    if (totalScore <= 5) {
      return {
        level: 'low',
        title: 'Low Risk Indicators',
        description: 'The responses suggest typical developmental patterns. Continue monitoring development as with any child.',
        recommendations: [
          'Continue regular developmental check-ups',
          'Monitor social, communication, and behavioral development',
          'Consider routine screening at recommended ages'
        ],
        color: 'accent'
      };
    } else if (totalScore <= 10) {
      return {
        level: 'moderate',
        title: 'Moderate Risk Indicators',
        description: 'Some areas may benefit from closer observation. Consider discussing these observations with a healthcare professional.',
        recommendations: [
          'Schedule a developmental evaluation',
          'Discuss concerns with pediatrician',
          'Monitor progress over the next few months',
          'Consider early intervention services if appropriate'
        ],
        color: 'primary'
      };
    } else {
      return {
        level: 'high',
        title: 'High Risk Indicators',
        description: 'Multiple areas show concerning patterns. Professional evaluation is strongly recommended.',
        recommendations: [
          'Consult a pediatrician or developmental specialist immediately',
          'Consider comprehensive developmental assessment',
          'Explore early intervention services',
          'Discuss with specialists in child development'
        ],
        color: 'secondary'
      };
    }
  };

  const insights = getRiskInsights();

  // Prepare chart data
  const chartData = answers.map(answer => {
    const question = questions.find(q => q.id === answer.questionId);
    return {
      name: question?.title.split(' ').slice(0, 2).join(' ') || '',
      score: answer.value,
      fullName: question?.title || '',
      color: answer.color === 'accent' ? '#10b981' : answer.color === 'primary' ? '#0ea5e9' : '#d946ef'
    };
  });

  const riskDistribution = [
    { name: 'Low Risk', value: answers.filter(a => a.value === 0).length, color: '#10b981' },
    { name: 'Moderate Risk', value: answers.filter(a => a.value === 1).length, color: '#0ea5e9' },
    { name: 'High Risk', value: answers.filter(a => a.value === 2).length, color: '#d946ef' }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      accent: 'text-accent-600 bg-accent-50 border-accent-200',
      primary: 'text-primary-600 bg-primary-50 border-primary-200',
      secondary: 'text-secondary-600 bg-secondary-50 border-secondary-200'
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.accent;
  };

  const getIcon = (level: string) => {
    switch (level) {
      case 'low': return <CheckCircle className="w-8 h-8" />;
      case 'moderate': return <Info className="w-8 h-8" />;
      case 'high': return <AlertTriangle className="w-8 h-8" />;
      default: return <Info className="w-8 h-8" />;
    }
  };

  const handleDownload = () => {
    // Simple PDF-like text export (in a real app, you'd use a proper PDF library)
    const report = `
Autism Screening Assessment Report
================================

Assessment Date: ${new Date().toLocaleDateString()}
Total Score: ${totalScore}/20
Risk Level: ${insights.level.toUpperCase()}

${insights.title}
${insights.description}

Recommendations:
${insights.recommendations.map(rec => `- ${rec}`).join('\n')}

Detailed Responses:
${answers.map((answer, index) => {
  const question = questions.find(q => q.id === answer.questionId);
  return `${index + 1}. ${question?.title}: ${answer.label}`;
}).join('\n')}

---
This report is for informational purposes only and should not replace professional medical advice.
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autism-screening-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Risk Level Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-card p-8 text-center border-2 ${getColorClasses(insights.color)}`}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-4"
        >
          {getIcon(insights.level)}
        </motion.div>

        <h2 className="text-3xl font-bold mb-2">{insights.title}</h2>
        <p className="text-lg mb-4">{insights.description}</p>

        <div className="text-4xl font-bold mb-2">
          Total Score: {totalScore}/20
        </div>
        <div className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${getColorClasses(insights.color)}`}>
          {insights.level.toUpperCase()} RISK LEVEL
        </div>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8"
      >
        <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Recommended Next Steps
        </h3>
        <div className="space-y-3">
          {insights.recommendations.map((rec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-start space-x-3"
            >
              <div className={`w-2 h-2 rounded-full mt-2 bg-gradient-to-r ${
                insights.color === 'accent' ? 'from-accent-400 to-accent-600' :
                insights.color === 'primary' ? 'from-primary-400 to-primary-600' :
                'from-secondary-400 to-secondary-600'
              }`} />
              <p className="text-gray-800 dark:text-gray-200">{rec}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Response Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
            Response Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" />
              <XAxis
                dataKey="name"
                stroke="#6b7280"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis stroke="#6b7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value: number, name: string, props: any) => [
                  `${value === 0 ? 'Low' : value === 1 ? 'Moderate' : 'High'} Risk`,
                  props.payload.fullName
                ]}
              />
              <Bar dataKey="score" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">
            Risk Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center space-x-6 mt-4">
            {riskDistribution.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {item.name}: {item.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <motion.button
          onClick={handleDownload}
          className="btn-secondary flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Download className="w-5 h-5" />
          <span>Download Report</span>
        </motion.button>

        <motion.button
          onClick={onRestart}
          className="btn-primary flex items-center justify-center space-x-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RotateCcw className="w-5 h-5" />
          <span>Retake Assessment</span>
        </motion.button>
      </motion.div>

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center text-sm font-medium text-gray-600 dark:text-gray-300 mt-8"
      >
        <p>
          This screening tool is for informational purposes only and should not replace professional medical advice.
          Please consult with qualified healthcare professionals for proper evaluation and diagnosis.
        </p>
      </motion.div>
    </div>
  );
};

export default Results;