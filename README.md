# Autism Screening System

A premium, emotionally-intelligent web application for autism screening assessments. Built with React, TypeScript, TailwindCSS, and Framer Motion for a world-class user experience.

## ✨ Features

- **Multi-step Questionnaire**: One question per screen with smooth transitions
- **Premium UI/UX**: Glassmorphism design with calming color palette
- **Progress Tracking**: Visual progress bar with step indicators
- **Results Analysis**: Comprehensive scoring with risk assessment and insights
- **Interactive Charts**: Recharts visualizations for response breakdown
- **Dark Mode**: Toggle between light and dark themes
- **Progress Persistence**: Saves answers to localStorage automatically
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Responsive Design**: Mobile-first approach that works on all devices
- **Emotional UX**: Gentle, reassuring microcopy throughout the experience

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React hooks + localStorage

## 🏥 Clinical Features

- **10 Standardized Questions**: Based on established autism screening criteria
- **3-Point Scoring System**:
  - ✅ Low Risk (0 points)
  - ⚠️ Moderate Risk (1 point)
  - ❌ High Risk (2 points)
- **Risk Assessment**: Low/Moderate/High risk levels based on total score
- **Smart Insights**: Contextual recommendations based on responses
- **Report Generation**: Downloadable assessment summary

## 🎯 User Experience

### Questionnaire Flow
1. **Welcome Screen**: Gentle introduction with clear instructions
2. **Question Screens**: One focused question per screen with 3 answer options
3. **Progress Tracking**: Visual progress bar and step indicators
4. **Results Screen**: Comprehensive analysis with charts and recommendations

### Design Philosophy
- **Calming Colors**: Teal, blue, and soft purple palette
- **Glassmorphism**: Modern frosted glass effects
- **Smooth Animations**: Subtle transitions and micro-interactions
- **Emotional Intelligence**: Reassuring language and thoughtful UX

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd autism-screening-system

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProgressBar.tsx  # Progress tracking component
│   ├── Questionnaire.tsx # Main question interface
│   ├── Results.tsx      # Results analysis page
│   └── ThemeToggle.tsx  # Dark mode toggle
├── types.ts            # TypeScript interfaces
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 📊 Scoring Logic

- **Total Score Range**: 0-20 points
- **Risk Levels**:
  - **Low Risk**: 0-5 points
  - **Moderate Risk**: 6-10 points
  - **High Risk**: 11-20 points

## ♿ Accessibility

- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: ARIA labels and semantic HTML
- **Focus Management**: Clear focus indicators
- **Color Contrast**: WCAG AA compliant
- **Responsive**: Works on all screen sizes

## 🔒 Privacy & Ethics

- **Local Storage Only**: No data sent to servers
- **No Personal Information**: Assessment is anonymous
- **Clinical Disclaimer**: Clear warnings about professional consultation
- **Ethical Language**: Non-alarming, supportive communication

## 📝 License

This project is for educational and research purposes. Please consult healthcare professionals for actual medical assessments.

## 🤝 Contributing

This is a specialized medical screening tool. Contributions should be reviewed by healthcare professionals and UX experts.

## 📞 Support

For technical issues or questions about the implementation, please refer to the code documentation or create an issue in the repository.