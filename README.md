# Food Intake Logger

A cross-platform (iOS & Android) mobile app for tracking daily food and drink intake. Built for athletes and health-conscious users who want to stay on top of their nutrition.

## Features

- **Daily Food Log** — Log every meal and drink throughout the day
- **Meal Categories** — Breakfast, Lunch, Dinner, Snack, Drink (color-coded)
- **Calorie Tracking** — Enter estimated calories per item; progress bar against daily goal
- **Weight / Portion Size** — Input food weight in grams, ounces, ml, or cups
- **Notes** — Optional notes per entry (e.g. "homemade", "with honey")
- **Edit & Delete** — Full CRUD for each entry
- **History** — Browse past days with daily summaries
- **Statistics** — 7-day overview: average calories, weight logged, days tracked, bar chart
- **Offline-first** — All data stored locally via AsyncStorage (no account needed)

## Screens

| Screen | Description |
|--------|-------------|
| **Today** | Today's food log grouped by meal type + summary bar |
| **Add / Edit Entry** | Form to add or edit a food/drink item |
| **History** | List of past logged days with calories & weight |
| **Day Detail** | Read-only view of a past day's entries |
| **Stats** | 7-day calorie bar chart and summary cards |

## Tech Stack

- **React Native** (Expo managed workflow)
- **React Navigation** (Bottom tabs + Stack)
- **@react-native-async-storage/async-storage** — local persistence
- **@expo/vector-icons** (Ionicons)

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS or Android)

### Installation

```bash
git clone <repo-url>
cd Food-intake-logger
npm install
```

### Running the App

```bash
# Start the dev server
npm start

# Or target a specific platform
npm run android   # Android emulator or device
npm run ios       # iOS simulator (macOS only)
```

Scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS) to run on your device.

### Building for Production

Using [EAS Build](https://docs.expo.dev/build/introduction/):

```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## Project Structure

```
Food-intake-logger/
├── App.js                        # Root: Navigation + FoodProvider
├── app.json                      # Expo config
├── src/
│   ├── context/
│   │   └── FoodContext.js        # Global state & CRUD operations
│   ├── utils/
│   │   └── storage.js            # AsyncStorage helpers
│   ├── screens/
│   │   ├── TodayScreen.js        # Daily log view
│   │   ├── AddEntryScreen.js     # Add/edit form
│   │   ├── HistoryScreen.js      # Past days list
│   │   ├── DayDetailScreen.js    # Past day detail
│   │   └── StatsScreen.js        # 7-day statistics
│   └── components/
│       ├── EntryCard.js          # Individual food entry card
│       └── SummaryBar.js         # Calories/weight summary + progress bar
```
