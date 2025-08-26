# Precious Metals Price Tracker (React Native + Expo)

A React Native (Expo) app that displays **real-time and historical prices** for precious metals (Gold, Silver, Platinum, Palladium) using the [MetalpriceAPI](https://metalpriceapi.com/).


---

## ✨ Features
- Live price updates for **Gold, Silver, Platinum, Palladium**  
- Price conversions: **per ounce, per gram, per kilogram**  
- Historical **7-day trend chart** (using VictoryChart)  
- Auto-refresh every **30 seconds**  
- Pull-to-refresh support  
- Dark theme UI 

---

## 🛠️ Tech Stack
- React Native (Expo)
- TypeScript
- React Navigation
- Expo Linear Gradient
- Metals.Dev API

---

## 📂 Project Structure
precious-metals/
│
├── components/       → Reusable UI components (Loader, etc.)
├── screens/          → App screens (HomeScreen, MetalScreen)
├── types/            → TypeScript types & constants
├── images/           → Screenshots (output1.png → output4.png)
├── App.tsx           → Entry point
└── package.json      → Dependencies

---

## ⚙️ Installation & Setup

1. **Extract the ZIP file**
   unzip precious-metals.zip
   cd precious-metals

2. **Install dependencies**
   npm install

3. **Add API Key**
   - Create a `.env` file in the root folder:
     METALS_API_KEY=your_api_key_here
   - Replace with your Metals.Dev API key.

4. **Run the project**
   npx expo start
   - Press `a` for Android Emulator, `i` for iOS Simulator, or scan QR with Expo Go app.

---

## 📸 Screenshots

### Home Screen
![Home Screen](./images/output.png)

### Metal Details – Gold
![Gold Details](./images/output2.png)

### Metal Details – Silver
![Silver Details](./images/output3.png)

### Metal Details – Platinum
![Platinum Details](./images/output1.png)

### Metal Details – Palladium
![Platinum Details](./images/output4.png)

---

## ✅ Deployment
- Works on both Android & iOS (Expo managed workflow).
- No native code modifications required.

---

## 📒 Notes (Approach, Challenges & Execution)

### Approach
- Designed a **dark theme UI** with soft cards and highlights.
- Implemented **Home Screen** to list all metals with smooth press animation.
- Implemented **Metal Details Screen** to fetch and display:
  - Live price per oz, gram, and kg
  - Price change (+/−)
  - 7-day historical trend chart using real API data
- Used **TypeScript** for type safety and maintainability.
- Added **loader**, auto-refresh (30s), and pull-to-refresh for better UX.

### Challenges
- Integrating **MetalpriceAPI** (handling daily historical requests).
- Handling missing API data (some days return no price).
- Ensuring performance while fetching multiple days in history.
- Styling charts & cards in a way that’s readable on dark backgrounds.

### Unsolved / Improvements
- Expand chart beyond 7-day history (e.g., 1m, 3m, 1y trends).
- Add multi-currency support (USD → INR/EUR/etc.).
- Implement **price alerts** & push notifications.
- Polish UI with icons, animations, and theming options.

---

## 👨‍💻 Author
- **Manish Singh**  
- Email: my987654321manish@gmail.com
