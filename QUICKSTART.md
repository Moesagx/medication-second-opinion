# MediCare - Quick Start Guide

Get your MediCare medication management app up and running in 5 minutes!

## Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **Expo CLI** - Install with: `npm install -g expo-cli`
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

## Installation (2 minutes)

1. **Navigate to the project directory**
   ```bash
   cd /path/to/MediCare
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages (~2 minutes depending on your internet connection)

## Running the App (1 minute)

### Option 1: On Your Phone (Recommended for testing)

1. **Start the development server**
   ```bash
   npm start
   ```
   
   A QR code will appear in your terminal and browser

2. **Scan the QR code**
   - **iOS**: Open Camera app and scan the QR code
   - **Android**: Open Expo Go app and scan the QR code

3. **Wait for the app to load**
   The app will load on your phone in ~30 seconds

### Option 2: On Simulator/Emulator

**iOS Simulator** (Mac only):
```bash
npm run ios
```

**Android Emulator**:
```bash
npm run android
```

**Web Browser** (Limited functionality):
```bash
npm run web
```

## First Steps in the App

### 1. Add Your First Medication

1. Open the app
2. Tap the **"Medications"** tab at the bottom
3. Tap the **"Add Medication"** button (+ icon)
4. Either:
   - Search for your medication in the database, OR
   - Enter it manually
5. Fill in:
   - Medication name (required)
   - Dosage (e.g., "500mg" or "1 tablet")
   - Purpose (what it's for)
   - Frequency (how often you take it)
   - Category (type of medication)
6. Tap **"Save Medication"**

### 2. Check for Drug Interactions

1. Add at least 2 medications
2. Go to **Medications** → tap the menu → **"Interactions"**
3. View any detected interactions
4. Read the recommendations

### 3. Use the AI Assistant

1. Tap the **"AI Assistant"** tab
2. Try asking:
   - "What should I do if I miss a dose?"
   - "Tell me about drug interactions"
   - "How can I remember to take my medications?"
3. Get instant, helpful responses!

### 4. Track Your Medications

1. Go to the **"Diary"** tab
2. View your medication history
3. See your adherence rate
4. Filter by week, month, or all time

### 5. Set Up Reminders

1. Go to **"Profile"** tab
2. Enable **"Notifications"**
3. Your app will remind you to take medications!

## Common Issues & Solutions

### Issue: QR code not scanning

**Solution**: 
- Make sure your phone and computer are on the same WiFi network
- Try typing the URL manually (shown below QR code)
- Restart the Expo server with `npm start --tunnel`

### Issue: "Metro bundler crashed"

**Solution**:
```bash
npm start --clear
```

### Issue: Dependencies not installing

**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules
npm install
```

### Issue: App crashes on startup

**Solution**:
1. Check that all dependencies installed correctly
2. Try: `expo doctor` to diagnose issues
3. Update Expo CLI: `npm install -g expo-cli@latest`

## Development Tips

### Hot Reloading

The app automatically reloads when you save changes:
- **Fast Refresh**: Preserves component state
- **Full Reload**: Shake device or press `R` in terminal

### Debug Menu

- **iOS**: Shake device or press `Cmd + D`
- **Android**: Shake device or press `Cmd/Ctrl + M`

### Useful Commands

```bash
# Start development server
npm start

# Clear cache and start
npm start --clear

# Run on specific platform
npm run ios
npm run android
npm run web

# Run tests
npm test

# Lint code
npm run lint

# Check for issues
expo doctor
```

## Project Structure Overview

```
MediCare/
├── App.tsx                    # App entry point
├── src/
│   ├── navigation/           # Navigation setup
│   ├── screens/              # All app screens
│   │   ├── HomeScreen.tsx
│   │   ├── MedicationsScreen.tsx
│   │   ├── AddMedicationScreen.tsx
│   │   ├── MedicationDetailScreen.tsx
│   │   ├── InteractionsScreen.tsx
│   │   ├── DiaryScreen.tsx
│   │   ├── AIAssistantScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/             # Business logic
│   │   ├── database.ts       # Local storage
│   │   ├── drugAPI.ts        # Drug info API
│   │   ├── aiService.ts      # AI assistant
│   │   └── notifications.ts  # Reminders
│   ├── store/                # State management
│   ├── types/                # TypeScript types
│   ├── utils/                # Helper functions
│   └── theme/                # UI styling
└── package.json              # Dependencies
```

## Key Features You Can Try

### ✅ Medication Management
- Add, edit, delete medications
- Search medication database
- View detailed medication info

### ✅ Drug Interaction Checking
- Real-time interaction detection
- Severity-based warnings
- Clear recommendations

### ✅ AI Assistant
- Ask medication questions
- Get personalized advice
- Context-aware responses

### ✅ Medication Diary
- Track medication history
- Monitor adherence rate
- View statistics

### ✅ Smart Reminders
- Customizable notifications
- Multiple daily reminders
- Never miss a dose

### ✅ Privacy & Security
- Local data storage
- Encrypted sensitive data
- Offline access

## Next Steps

1. **Explore the app** - Try all features
2. **Customize** - Modify theme, add features
3. **Test** - Try on different devices
4. **Deploy** - See DEPLOYMENT.md for production deployment

## Getting Help

### Documentation
- 📖 Full README: `README.md`
- 🚀 Deployment Guide: `DEPLOYMENT.md`
- 🤝 Contributing: `CONTRIBUTING.md`
- 🔒 Security: `SECURITY.md`

### Resources
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Paper](https://reactnativepaper.com/)

### Support
- **Email**: support@medicare.app
- **GitHub Issues**: [Report a bug](https://github.com/yourusername/medicare-app/issues)
- **Community**: [Join our Discord](#)

## Testing the App

### Try These Scenarios:

1. **Add multiple medications**
   - Try common medications like "Aspirin", "Ibuprofen", "Amoxicillin"
   - Check for interactions between them

2. **Test the AI Assistant**
   - Ask about side effects
   - Ask about missed doses
   - Ask about medication timing

3. **Track your medications**
   - Add some test logs
   - View your adherence rate
   - Try different time filters

4. **Customize settings**
   - Enable/disable notifications
   - Try dark mode (if implemented)
   - Explore privacy settings

## Performance Tips

- **First load** may take 30-60 seconds
- **Subsequent loads** are much faster
- **Development mode** is slower than production
- **Production builds** are optimized

## What's Next?

After you're comfortable with the basics:

1. Read the full `README.md`
2. Check out `CONTRIBUTING.md` to contribute
3. Review `SECURITY.md` for security best practices
4. See `DEPLOYMENT.md` to publish your app

---

## Troubleshooting Checklist

- [ ] Node.js version 16 or higher
- [ ] Expo CLI installed globally
- [ ] Dependencies installed (`node_modules` folder exists)
- [ ] Phone and computer on same WiFi
- [ ] Expo Go app installed on phone
- [ ] No firewall blocking connections

## Still Having Issues?

1. Check the [Expo troubleshooting guide](https://docs.expo.dev/troubleshooting/overview/)
2. Search [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)
3. Open an issue on GitHub
4. Email support@medicare.app

---

**Congratulations!** 🎉 You're now ready to use MediCare!

Happy medication managing! 💊❤️
