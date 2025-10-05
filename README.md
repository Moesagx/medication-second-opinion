# MediCare - Smart Medication Management App

A comprehensive mobile application for iOS and Android that helps users manage their medications with AI-driven features, drug interaction detection, and personalized health insights.

## 🌟 Features

### Core Functionalities

1. **Medication Management**
   - Add medications easily through search or manual input
   - Comprehensive medication database integration
   - Support for multiple medications with detailed tracking

2. **Drug Interaction Detection**
   - Real-time drug interaction checking using RxNorm API
   - Severity-based warnings (mild, moderate, severe)
   - Clear, user-friendly explanations and recommendations

3. **Dosage Guidelines**
   - Recommended dosage information based on medical standards
   - Flexible frequency settings (daily, weekly, monthly)
   - Custom dosage tracking

4. **Detailed Medication Information**
   - Purpose and usage instructions
   - Active ingredients list
   - Side effects and precautions
   - Contraindications and warnings

5. **AI-Powered Assistant**
   - Interactive chat interface for medication questions
   - Personalized medication advice
   - Voice and text-based queries
   - Context-aware responses based on user's medication profile

6. **Medication Diary & Tracking**
   - Complete medication intake history
   - Adherence rate monitoring
   - Visual statistics and insights
   - Side effects logging

7. **Smart Reminders**
   - Customizable notification system
   - Multiple daily reminders
   - Adherence alerts
   - Refill reminders

8. **Privacy & Security**
   - Local data storage with encryption
   - HIPAA-compliant design principles
   - Offline access to basic drug information
   - No data sharing without consent

## 🏗️ Architecture

### Technology Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack & Bottom Tabs)
- **State Management**: Zustand
- **UI Components**: React Native Paper
- **Storage**: AsyncStorage (local) + Expo SecureStore (sensitive data)
- **Notifications**: Expo Notifications
- **APIs**: 
  - RxNorm API (drug information)
  - OpenFDA API (drug interactions)

### Project Structure

```
MediCare/
├── App.tsx                 # App entry point
├── src/
│   ├── navigation/        # Navigation configuration
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── MedicationsScreen.tsx
│   │   ├── AddMedicationScreen.tsx
│   │   ├── MedicationDetailScreen.tsx
│   │   ├── InteractionsScreen.tsx
│   │   ├── DiaryScreen.tsx
│   │   ├── AIAssistantScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/          # Business logic & API calls
│   │   ├── database.ts
│   │   ├── drugAPI.ts
│   │   ├── aiService.ts
│   │   └── notifications.ts
│   ├── store/             # State management
│   │   └── medicationStore.ts
│   ├── types/             # TypeScript types
│   │   └── medication.ts
│   └── theme/             # UI theme & styling
│       └── theme.ts
├── package.json
├── app.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac only) or Android Studio

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd MediCare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on platform**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web (for testing)
   npm run web
   ```

### Building for Production

#### iOS
```bash
expo build:ios
```

#### Android
```bash
expo build:android
```

## 📱 User Guide

### Adding a Medication

1. Navigate to the Medications tab
2. Tap the "Add Medication" button
3. Search for your medication or enter manually
4. Fill in dosage, frequency, and purpose
5. Select the appropriate category
6. Save the medication

### Checking Drug Interactions

1. Add at least 2 medications to your profile
2. Navigate to Medications → Interactions
3. View interaction warnings sorted by severity
4. Read recommendations and consult your doctor if needed

### Using the AI Assistant

1. Navigate to the AI Assistant tab
2. Type your medication question or use quick actions
3. Receive personalized advice based on your medication profile
4. Continue the conversation for follow-up questions

### Tracking Medication Intake

1. Navigate to the Diary tab
2. View your medication history
3. Filter by week, month, or all time
4. Monitor your adherence rate
5. Log new medication intake

## 🔐 Privacy & Security

- **Local Storage**: All data is stored locally on your device
- **Encryption**: Sensitive data is encrypted using Expo SecureStore
- **No Cloud Sync**: Data never leaves your device without explicit consent
- **HIPAA Considerations**: Designed with healthcare privacy in mind
- **Offline First**: Core features work without internet connection

## 🎨 Design Principles

- **Modern UI**: Clean, minimalistic Material Design
- **Accessibility**: WCAG 2.1 AA compliant
- **Responsive**: Adapts to different screen sizes
- **Intuitive Navigation**: Easy-to-use bottom tab navigation
- **Visual Feedback**: Clear confirmation of user actions
- **Error Handling**: Graceful error messages and recovery

## 🔄 Future Enhancements

### Planned Features

1. **Teleconsultation Integration**
   - Video calls with healthcare providers
   - Share medication list with doctors
   - Prescription management

2. **Healthcare System Integration**
   - EHR/EMR connectivity
   - Pharmacy integration for refills
   - Lab results tracking

3. **Advanced AI Features**
   - Predictive adherence analytics
   - Personalized health insights
   - Drug efficacy tracking

4. **Social Features**
   - Caregiver access and monitoring
   - Family sharing
   - Support groups

5. **Wearable Integration**
   - Apple Health / Google Fit sync
   - Smartwatch notifications
   - Vital signs tracking

6. **Barcode Scanning**
   - Quick medication entry via barcode
   - Package information extraction

## 📊 APIs Used

### RxNorm API
- **Purpose**: Medication information and drug names
- **Endpoint**: https://rxnav.nlm.nih.gov/REST
- **Free**: Yes, no API key required

### OpenFDA API
- **Purpose**: Drug labels, adverse events, recalls
- **Endpoint**: https://api.fda.gov/drug
- **Free**: Yes, rate-limited

## 🧪 Testing

```bash
# Run tests
npm test

# Run linter
npm run lint
```

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📄 License

This project is licensed under the MIT License.

## ⚕️ Medical Disclaimer

**IMPORTANT**: This app is for informational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals regarding your medications and health conditions. Never disregard professional medical advice or delay seeking it because of information provided by this app.

## 📞 Support

For support, please contact: support@medicare.app

## 🙏 Acknowledgments

- RxNorm API by the National Library of Medicine
- OpenFDA by the U.S. Food and Drug Administration
- React Native and Expo communities
- All open-source contributors

---

**Version**: 1.0.0  
**Last Updated**: 2025-10-05

## 🌐 Platform Support

| Platform | Supported | Version |
|----------|-----------|---------|
| iOS | ✅ | 13.0+ |
| Android | ✅ | 6.0+ |
| Web | ⚠️ | Limited |

---

Built with ❤️ for better healthcare management
