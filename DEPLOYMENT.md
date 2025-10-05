# MediCare Deployment Guide

This guide covers the deployment process for the MediCare medication management app to both iOS App Store and Google Play Store.

## Prerequisites

### General
- Active Apple Developer Account ($99/year)
- Google Play Developer Account ($25 one-time)
- Expo account (free)
- EAS CLI installed: `npm install -g eas-cli`

### Environment Setup
- Node.js 16+
- Expo CLI
- Xcode (for iOS builds, Mac only)
- Android Studio (for Android builds)

## Build Configuration

### 1. Configure app.json

Ensure your `app.json` has all required fields:

```json
{
  "expo": {
    "name": "MediCare",
    "slug": "medicare-app",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.medicare.app",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.medicare.app",
      "versionCode": 1
    }
  }
}
```

### 2. Create EAS Build Profile

Create `eas.json` in the project root:

```json
{
  "build": {
    "preview": {
      "distribution": "internal"
    },
    "production": {
      "distribution": "store"
    }
  },
  "submit": {
    "production": {}
  }
}
```

## iOS Deployment

### Step 1: Configure App Store Connect

1. Log in to [App Store Connect](https://appstoreconnect.apple.com)
2. Create a new app
3. Fill in app information:
   - Name: MediCare
   - Primary Language
   - Bundle ID: com.medicare.app
   - SKU: medicare-app-ios

### Step 2: Prepare Assets

Required screenshots:
- 6.5" iPhone (1284 x 2778 pixels) - 3-10 screenshots
- 5.5" iPhone (1242 x 2208 pixels) - 3-10 screenshots
- iPad Pro 12.9" (2048 x 2732 pixels) - 3-10 screenshots

### Step 3: Build for iOS

```bash
# Login to EAS
eas login

# Configure build
eas build:configure

# Build for iOS production
eas build --platform ios --profile production
```

### Step 4: Submit to App Store

```bash
# Submit to App Store
eas submit --platform ios --profile production
```

### Step 5: Complete App Store Listing

1. App Information
   - Name
   - Subtitle
   - Category: Medical/Health & Fitness
   - Age Rating: 12+ (Medical/Treatment Information)

2. App Privacy
   - Privacy Policy URL
   - Data collection details

3. App Review Information
   - Demo account (if required)
   - Contact information
   - Notes for reviewer

4. Pricing and Availability
   - Price: Free (or paid)
   - Availability: Worldwide

## Android Deployment

### Step 1: Configure Google Play Console

1. Log in to [Google Play Console](https://play.google.com/console)
2. Create a new application
3. Fill in basic information:
   - App name: MediCare
   - Default language
   - App or Game: App
   - Free or Paid: Free

### Step 2: Prepare Assets

Required graphics:
- Icon: 512 x 512 px
- Feature Graphic: 1024 x 500 px
- Phone screenshots: At least 2 (minimum 320px, maximum 3840px)
- 7-inch tablet screenshots: At least 2 (optional)
- 10-inch tablet screenshots: At least 2 (optional)

### Step 3: Build for Android

```bash
# Build for Android production
eas build --platform android --profile production
```

### Step 4: Submit to Play Store

```bash
# Submit to Play Store
eas submit --platform android --profile production
```

### Step 5: Complete Play Store Listing

1. Main Store Listing
   - App name: MediCare
   - Short description (80 characters max)
   - Full description (4000 characters max)
   - Screenshots and graphics
   - Categorization: Medical/Health & Fitness
   - Content rating: Complete questionnaire
   - Contact details

2. App Content
   - Privacy Policy URL
   - App access (explain any special access requirements)
   - Ads declaration
   - Content rating
   - Target audience
   - News apps (if applicable)

3. Pricing & Distribution
   - Countries: Select all or specific countries
   - Primarily child-directed: No
   - Contains ads: No (if applicable)
   - In-app purchases: No (if applicable)

## App Store Descriptions

### Short Description (80 chars for Android)
Smart medication management with AI assistance and drug interaction checking.

### Full Description (4000 chars max)

```
MediCare - Your Smart Medication Management Companion

Take control of your health with MediCare, the comprehensive medication management app powered by AI. Whether you're managing multiple medications, tracking adherence, or need quick answers about your prescriptions, MediCare is here to help.

KEY FEATURES:

📋 Easy Medication Tracking
• Add medications by search or manual entry
• Set custom dosing schedules
• Track multiple medications effortlessly

⚠️ Drug Interaction Warnings
• Real-time interaction checking
• Severity-based alerts (mild, moderate, severe)
• Clear explanations and recommendations

🤖 AI-Powered Assistant
• Ask questions about your medications
• Get personalized health advice
• Voice and text support
• Context-aware responses

📊 Medication Diary
• Complete medication history
• Adherence rate monitoring
• Visual statistics and insights
• Side effects logging

🔔 Smart Reminders
• Customizable notifications
• Multiple daily reminders
• Refill alerts
• Never miss a dose

📱 Beautiful, Modern Interface
• Clean, intuitive design
• Easy navigation
• Dark mode support
• Accessible for all users

🔒 Privacy & Security
• Local data storage
• Encrypted sensitive information
• Offline access to drug info
• HIPAA-compliant design

PERFECT FOR:
• Managing multiple prescriptions
• Chronic condition management
• Elderly care and assistance
• Healthcare professionals
• Family caregivers

WHY MEDICARE?
✓ Comprehensive drug database
✓ Evidence-based recommendations
✓ User-friendly interface
✓ Regular updates and improvements
✓ Excellent customer support

IMPORTANT MEDICAL DISCLAIMER:
This app is for informational purposes only and does not replace professional medical advice. Always consult your healthcare provider regarding your medications and health conditions.

Download MediCare today and take the first step toward better medication management!
```

### Keywords (iOS App Store)

medication, drugs, pills, prescriptions, reminders, health, medical, pharmacy, dosage, tracker, adherence, AI assistant, drug interactions

## Privacy Policy

Before submission, you must have a privacy policy URL. Key points to include:

1. Data Collection
   - What data is collected
   - How it's used
   - How it's stored

2. User Rights
   - Access to data
   - Data deletion
   - Data portability

3. Security Measures
   - Encryption
   - Local storage
   - No third-party sharing

4. Contact Information
   - Support email
   - Company address

## App Review Checklist

### iOS
- [ ] App is fully functional
- [ ] All features accessible without login (if applicable)
- [ ] No crashes or bugs
- [ ] Privacy policy linked
- [ ] Medical disclaimer visible
- [ ] Screenshots represent actual app
- [ ] App description accurate

### Android
- [ ] APK/AAB uploaded
- [ ] Content rating completed
- [ ] Privacy policy URL added
- [ ] All graphics uploaded
- [ ] App description complete
- [ ] Target SDK version up to date
- [ ] No violations of policies

## Testing Before Submission

```bash
# iOS TestFlight
eas build --platform ios --profile preview
eas submit --platform ios --profile preview

# Android Internal Testing
eas build --platform android --profile preview
eas submit --platform android --profile preview
```

## Common Rejection Reasons

### iOS
1. App crashes
2. Incomplete features
3. Privacy policy issues
4. Medical claims without proper disclaimers
5. Misleading screenshots

### Android
1. Incomplete store listing
2. Missing privacy policy
3. Content rating issues
4. Target SDK version too low
5. Sensitive permissions without explanation

## Post-Launch

### Monitoring
- Monitor crash reports (Sentry, Firebase Crashlytics)
- Track user reviews and ratings
- Monitor app performance metrics
- Watch for security vulnerabilities

### Updates
- Release updates regularly
- Fix bugs promptly
- Add new features based on feedback
- Keep dependencies up to date

### Marketing
- Create landing page
- Social media presence
- App Store Optimization (ASO)
- Collect user testimonials

## Support

For deployment issues:
- Expo Forums: https://forums.expo.dev
- EAS Docs: https://docs.expo.dev/eas
- Apple Developer Forums: https://developer.apple.com/forums
- Google Play Support: https://support.google.com/googleplay

---

**Last Updated**: 2025-10-05
**App Version**: 1.0.0
