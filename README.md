# 🌍 React Native Translator App

A modern, cross-platform translation application built with React Native and Expo, featuring real-time translation powered by Google Translate API.

## 📱 Features

- 🔄 **Real-time Translation** - Instant text translation between 50+ languages
- 🌐 **50+ Languages** - Support for major world languages including auto-detection
- 📚 **Translation History** - Keep track of your previous translations
- 🎨 **Modern UI** - Clean, intuitive interface with tab navigation
- 📱 **Cross-platform** - Works on both iOS and Android
- 🔍 **Language Selection** - Easy language picker with visual indicators
- ⚡ **Fast & Reliable** - Powered by Google Translate API (web scraping)

## 🛠️ Tech Stack

### **Frontend Framework**
- **React Native** `0.79.5` - Cross-platform mobile development
- **Expo** `~53.0.22` - Development platform and build tools
- **React** `19.0.0` - UI library

### **Navigation**
- **React Navigation** `7.x` - Navigation framework
  - Bottom Tab Navigator - Main app navigation
  - Material Top Tab Navigator - Home screen tabs
- **Safe Area Context** - Handle device safe areas

### **State Management**
- **Redux Toolkit** `2.8.2` - Modern Redux for state management
- **React Redux** `9.2.0` - React bindings for Redux

### **UI Components & Icons**
- **Expo Vector Icons** `15.0.0` - Icon library
- **React Native Paper View** - Tab view components
- **React Native Screens** - Native screen optimization

### **Translation API**
- **Google Translate API** (Web Scraping) - Free translation service
- **Custom API wrapper** - Handles language codes and API calls

### **Development Tools**
- **Babel** `7.20.0` - JavaScript compiler
- **Yarn** `1.22.22` - Package manager

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or newer) - [Download here](https://nodejs.org/)
- **Yarn** package manager - [Install guide](https://yarnpkg.com/getting-started/install)
- **Expo CLI** - Install globally: `npm install -g @expo/cli`
- **Mobile device** or **emulator**:
  - **iOS**: Xcode Simulator (macOS only)
  - **Android**: Android Studio with AVD Manager
  - **Physical device**: Expo Go app ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Translator
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   yarn start
   # or
   npx expo start
   ```

4. **Run on your preferred platform**
   ```bash
   # For iOS simulator (macOS only)
   yarn ios
   
   # For Android emulator
   yarn android
   
   # For web browser
   yarn web
   
   # Or scan QR code with Expo Go app on your phone
   ```

## 📂 Project Structure

```
Translator/
├── 📁 api/                     # API integration
│   ├── translate.js            # Google Translate API wrapper
│   └── md5.min.js             # MD5 hashing utility
├── 📁 assets/                  # Static assets
│   ├── icon.png               # App icon
│   ├── icon1.png & icon1Sel.png   # Home tab icons
│   ├── icon2.png & icon2Sel.png   # History tab icons
│   └── splash.png             # Splash screen
├── 📁 redux/                   # State management
│   ├── state.js               # Initial state & language list
│   ├── slice.js               # Redux slice with actions
│   └── store.js               # Redux store configuration
├── 📁 views/                   # Screen components
│   ├── Home.jsx               # Translation interface
│   ├── History.jsx            # Translation history
│   └── Language.jsx           # Language selection
├── App.js                      # Main app component & navigation
├── package.json               # Dependencies & scripts
├── app.json                   # Expo configuration
└── babel.config.js            # Babel configuration
```

## 🔧 Available Scripts

```bash
# Development
yarn start          # Start Expo development server
yarn ios            # Run on iOS simulator
yarn android        # Run on Android emulator  
yarn web            # Run in web browser

# Dependencies
yarn install        # Install all dependencies
yarn add <package>  # Add new dependency
```

## 🌐 Supported Languages

The app supports 50+ languages including:

**Major Languages:**
- 🇺🇸 English
- 🇨🇳 Chinese (Simplified & Traditional)
- 🇪🇸 Spanish
- 🇫🇷 French
- 🇩🇪 German
- 🇯🇵 Japanese
- 🇰🇷 Korean
- 🇮🇹 Italian
- 🇵🇹 Portuguese
- 🇷🇺 Russian

**And many more...** including Arabic, Hindi, Thai, Vietnamese, and European languages.

## 🔌 API Integration

### Google Translate API (Web Scraping)

The app uses Google Translate's internal API endpoint:
- **Endpoint**: `https://translate.googleapis.com/translate_a/single`
- **Method**: Web scraping (no API key required)
- **Rate Limits**: Reasonable usage recommended
- **Cost**: Free

### Language Code Format
```javascript
// Example language codes
{
  "English": "en",
  "Chinese (Simplified)": "zh-cn", 
  "Spanish": "es",
  "Auto Detect": "auto"
}
```

## 📱 App Navigation

### **Bottom Tab Navigation**
- **Home Tab**: Translation interface with language selection
- **History Tab**: View previous translations

### **Top Tab Navigation (Home)**
- **Translate**: Main translation interface
- **Language**: Language selection screen

## 🎨 UI/UX Features

- **Material Design** principles
- **Custom tab icons** with selected states
- **Purple theme** (`#4b3c96`) for headers
- **Responsive layout** for different screen sizes
- **Keyboard handling** for better text input experience
- **Visual feedback** for language selection

## 🔄 State Management

### Redux Structure
```javascript
// Global State
{
  translate: {
    LANGUAGE_LIST: [...],      // Available languages
    curIndex: 1,              // Current language index
    history: []               // Translation history
  }
}
```

### Available Actions
- `changeLan(index)` - Change current language
- `addHistory({text, result})` - Add translation to history

## 🚨 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx expo start --clear
   ```

2. **Dependencies conflicts**
   ```bash
   rm -rf node_modules yarn.lock
   yarn install
   ```

3. **iOS simulator not working**
   - Ensure Xcode is installed (macOS only)
   - Try: `npx expo run:ios`

4. **Android emulator issues**
   - Ensure Android Studio & AVD Manager are set up
   - Try: `npx expo run:android`

**Built with ❤️ using React Native & Expo**

For questions or support, please open an issue in the repository.
