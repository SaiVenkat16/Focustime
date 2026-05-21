# FocusTime ⏱️

FocusTime is a React Native mobile application designed to help you stay focused and productive. It allows you to set specific tasks to focus on and tracks your time using a customizable countdown timer.

## ✨ Features

- **Task Input:** Enter a specific task or subject you want to focus on.
- **Customizable Timer:** Adjust your focus session duration with quick-select buttons (10m, 15m, 20m).
- **Progress Tracking:** Visual progress bar to keep you aware of the time left.
- **Haptic Feedback:** Device vibrates when a focus session is completed.
- **Focus History:** Keeps a log of all the tasks you have successfully focused on during the session.
- **Modern UI:** Clean, distraction-free interface built with `react-native-paper`.

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed. This project uses Expo, which makes it easy to run on both iOS and Android.

### Installation

1. Clone or download the repository.
2. Navigate to the project directory:
   ```bash
   cd FocusTime-4.0
   ```
3. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

### Running the App

To start the Expo development server, run:

```bash
npx expo start
```

You can run the app in the following ways:

- **On your physical device:** Download the **Expo Go** app on your iOS or Android device and scan the QR code generated in the terminal.
- **On an emulator/simulator:** Press `a` for Android Emulator or `i` for iOS Simulator directly in the terminal (requires Android Studio or Xcode to be set up).
- **On the web:** Press `w` in the terminal to open the app in your web browser.

## 🛠️ Tech Stack

- **React Native:** Core framework for building the mobile app.
- **Expo:** Development platform and toolkit (SDK ~50).
- **React Native Paper:** Material design component library.
- **Expo Status Bar & Keep Awake:** For device hardware control.

## 📁 Project Structure

- `App.js` - Main entry point and navigation state.
- `/src/components/` - Reusable UI components (`Countdown.js`, `RoundedButton.js`).
- `/src/features/` - Main feature screens (`Focus.js`, `Timer.js`, `FocusHistory.js`, `Timing.js`).
- `/src/utils/` - Constants for styling (`colors.js`, `sizes.js`).
