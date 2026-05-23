# Focus Farm

A React Native + Expo app that helps break brainrot habits through mindfulness exercises and a virtual 4×4 farm.

## Stack

- Expo SDK 53 + expo-router
- NativeWind (Tailwind)
- Zustand + AsyncStorage
- react-native-svg, react-native-reanimated

## Setup

```bash
npm install
npx expo start
```

## Project structure

```
app/(tabs)/     # Farm, Blocklist, Sleep, Stats screens
components/     # Reusable UI
constants/      # theme.ts, plants.tsx
mock/           # Book MCQ data
store/          # farm, blocklist, sleep, stats stores
```

## Core loop

1. Blocked app opened → `InterceptionModal`
2. Breathe or Book MCQ exercise
3. Pass → `addPlant()` | Skip/fail → `removePlant()`
4. Sleep streak (3 days, 7+ hrs) → bonus plant

## Brand colors

| Token  | Hex       |
|--------|-----------|
| Sky    | `#EAF3DE` |
| Moss   | `#3B6D11` |
| Leaf   | `#639922` |
| Sprout | `#97C459` |
| Bark   | `#6B4226` |
| Soil   | `#3B2A1A` |
| Amber  | `#BA7517` |
| Danger | `#D85A30` |
