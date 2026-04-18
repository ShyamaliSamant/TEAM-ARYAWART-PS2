# AcoustiAI React Native - Quick Start Guide

## 📱 Installation & Setup (10 minutes)

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- iOS (Xcode) or Android (Android Studio) development environment

### Step 1: Create the Expo Project
```bash
npx create-expo-app AcoustiAI-ReactNative
cd AcoustiAI-ReactNative
```

### Step 2: Copy Project Files
Copy all files from the provided folder structure:
- `package.json` → Root
- `app.json` → Root
- `babel.config.js` → Root
- `tsconfig.json` → Root
- `tailwind.config.js` → Root
- `src/` folder → Root

### Step 3: Install Dependencies
```bash
npm install
```

Or with yarn:
```bash
yarn install
```

### Step 4: Install Expo Vector Icons
```bash
npx expo-vector-icons@latest install
```

## 🏃 Running the App

### Development Mode
```bash
npx expo start
```

You'll see a terminal with options:
```
i   Open iOS Simulator
a   Open Android Emulator
w   Open in web browser (limited support)
c   Clear cache
q   Quit
```

### iOS
```bash
npx expo start --ios
```

### Android
```bash
npx expo start --android
```

## 📂 File Structure

After setup, your project should look like:
```
AcoustiAI-ReactNative/
├── App.js
├── app.json
├── package.json
├── babel.config.js
├── tailwind.config.js
├── tsconfig.json
├── src/
│   ├── screens/
│   │   ├── Landing/
│   │   ├── Dashboard/
│   │   ├── Technician/
│   │   ├── Logs/
│   │   └── About/
│   ├── components/
│   │   ├── common/
│   │   ├── LiveWaveformGraph.js
│   │   ├── DigitalTwin.js
│   │   ├── AIIntelligencePanel.js
│   │   ├── AIAgentPanel.js
│   │   ├── EventTicker.js
│   │   └── CriticalAlertModal.js
│   ├── navigation/
│   │   └── RootNavigator.js
│   ├── context/
│   │   └── SimulationContext.js
│   ├── styles/
│   │   ├── colors.js
│   │   └── typography.js
│   └── utils/
│       ├── constants.js
│       ├── animations.js
│       └── chartConfig.js
└── node_modules/
```

## 🔧 Configuration

### Update app.json
Customize your app's name, icons, and permissions:
```json
{
  "expo": {
    "name": "Your App Name",
    "slug": "your-app-slug",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png"
    },
    "android": {
      "permissions": [
        "RECORD_AUDIO",
        "INTERNET"
      ]
    }
  }
}
```

### Add Icons & Splash
Create or download:
- `icon.png` (192x192) → `assets/`
- `splash.png` (1024x1024) → `assets/`
- `adaptive-icon.png` (216x216) → `assets/` (Android)

## 🚀 Build for Production

### iOS Build
```bash
eas build --platform ios
```

### Android Build
```bash
eas build --platform android
```

### Both Platforms
```bash
eas build
```

First time? Set up EAS:
```bash
npx eas-cli login
npx eas-cli build:configure
```

## 🧪 Testing

### Test Navigation
1. Launch app
2. Tap each tab (Home, Dashboard, Tech, Logs, About)
3. Verify smooth transitions

### Test Dashboard
1. Go to Dashboard tab
2. Click "START" button
3. Observe:
   - Live waveform animates
   - AI panel updates
   - Digital twin pulses
   - Event ticker shows events

### Test Animations
1. Dashboard screen should have smooth 60fps animations
2. Critical alert should animate in smoothly
3. Digital twin should rotate and pulse

### Test Charts
1. Waveform should display line chart
2. Events should show in ticker
3. No console errors

## 🐛 Debugging

### Expo DevTools
Press `j` in terminal to open Debugger

### React Native Debugger
1. Download: https://github.com/jhen0409/react-native-debugger
2. Open in Debugger
3. Press `Cmd+T` (Mac) or `Ctrl+T` (Windows) to connect

### Console Logs
Visible in terminal when running `npx expo start`

## 📋 Troubleshooting

### Issue: "Cannot find module"
**Solution:**
```bash
npm install
npx expo start --clear
```

### Issue: Chart not rendering
**Solution:**
- Ensure `react-native-svg` is installed
- Check chart dimensions
- Verify data format

### Issue: Icons not showing
**Solution:**
```bash
npx expo-vector-icons@latest install
npx expo start --clear
```

### Issue: Animations laggy
**Solution:**
- Close other apps
- Use actual device instead of simulator
- Check for too many simultaneous animations

### Issue: "Unable to load script"
**Solution:**
```bash
# Clear cache and restart
npx expo start --clear
```

### Issue: Android build fails
**Solution:**
```bash
# Update Android SDK
npx expo-cli@latest
eas-cli@latest
```

## 📱 Device Testing

### Physical iOS Device
1. Install Expo Go app from App Store
2. Run `npx expo start`
3. Scan QR code with iPhone camera
4. Tap notification to open in Expo Go

### Physical Android Device
1. Install Expo Go app from Play Store
2. Run `npx expo start`
3. Scan QR code with Android device
4. App launches in Expo Go

## 🌐 API Integration

Update API endpoints in your screens:

**Before:**
```jsx
const response = await fetch('http://localhost:3000/api/data');
```

**After (Mobile):**
```jsx
const response = await fetch('https://your-api.com/api/data');
```

Add `expo-constants` for environment variables:
```jsx
import Constants from 'expo-constants';
const API_URL = Constants.expoConfig.extra.apiUrl;
```

## 📊 Monitoring Performance

### Use React Native Profiler
```js
import { InteractionManager } from 'react-native';

InteractionManager.runAfterInteractions(() => {
  // Heavy computation
});
```

### Frame Rate Monitor
```bash
adb shell setprop debug.atrace.tags.enableflags 1
adb shell atrace --async_start gfx
```

## 🎨 Customization

### Colors
Edit `src/styles/colors.js`:
```js
export const COLORS = {
  neon: {
    green: '#00ff88',  // ← Change here
    // ...
  }
}
```

### Fonts
Add to app.json:
```json
"plugins": [
  ["expo-font", {
    "fonts": ["./assets/fonts/MyFont.ttf"]
  }]
]
```

## 📚 Next Steps

1. **Integrate with Backend**: Update API calls
2. **Add Audio**: Implement actual microphone input
3. **Customize Branding**: Update colors, fonts, logos
4. **Optimize Performance**: Profile and optimize
5. **Deploy**: Build and submit to app stores

## 💡 Tips & Best Practices

- Use `SafeAreaView` for notch-safe areas
- Test on both iOS and Android
- Use `console.log` for debugging
- Profile animations with Reanimated devtools
- Keep components small and focused
- Use context for global state
- Cache API responses locally

## 🆘 Support & Resources

- **Expo Docs:** https://docs.expo.dev/
- **React Navigation:** https://reactnavigation.org/
- **React Native Reanimated:** https://docs.swmansion.com/react-native-reanimated/
- **Community:** https://forums.expo.dev/
- **GitHub Issues:** Report bugs here

## 🎓 Learning Resources

- React Native Fundamentals
- Expo Best Practices
- Navigation Patterns
- Animation Performance
- Mobile App Design

---

**Happy Coding!** 🚀

For questions or issues, check the docs or GitHub issues.
