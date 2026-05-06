# Quick Start Guide

Get the PRC Joyful Track mobile app running in 5 minutes!

## 📦 Prerequisites

- **Node.js** 16+ ([Download](https://nodejs.org))
- **npm** or **yarn** or **bun**
- **Expo CLI**: `npm install -g expo-cli`

## ⚡ 5-Minute Setup

### 1. Clone & Install (2 min)
```bash
git clone https://github.com/mind-developer/pcr-joyful-track-mobile.git
cd pcr-joyful-track-mobile
npm install
```

### 2. Configure (1 min)
```bash
cp .env.example .env.local
```
> Edit `.env.local` if you have custom API endpoints

### 3. Run (2 min)
```bash
npm run dev
# or
expo start
```

## 📱 Choose Your Platform

After `npm run dev`, the terminal shows a menu:

```
   iOS Simulator
   i
   
   Android Emulator
   a
   
   Web Browser
   w
   
   Expo Go (Scan QR)
   s
```

### First-Time Users
**→ Press `w`** for Web (easiest, no setup needed)

### Have Simulator/Emulator Ready?
**→ Press `i`** (iOS) or `a` (Android)

### Have Expo Go App?
**→ Press `s`** and scan the QR code on your phone

## 🎮 Test the App

### Login Credentials (Mock)
```
CPF:      111.444.777-35
Password: any password
```

### Screens Available
1. **Login** - Enter credentials above
2. **Home** - View profile & barcode
3. **History** - See consumption records

## 💡 Tips

### Hot Reload
- Changes auto-reload (saves on save)
- Module reload: `r`
- Full restart: `Ctrl+T`

### Debugging
- Open DevTools: `j` (web) or shake device (mobile)
- View logs: `o` (open in browser)

### Stop Server
- Press `Ctrl+C` in terminal

## 🚀 Next Steps

1. **Explore Code**: Check out `src/screens/` for component examples
2. **Read Full Docs**: See [README.md](./README.md) for complete guide
3. **Connect API**: Update endpoints in `.env.local`
4. **Build Custom Feature**: Add screens in `src/screens/`

## 📚 Useful Commands

```bash
npm run dev           # Start dev server
npm run android       # Android Emulator
npm run ios          # iOS Simulator
npm run web          # Web browser
npm run type-check   # Check types
npm run lint         # Lint code
npm run build        # Production build
```

## ❌ Troubleshooting

### Metro bundler crashed?
```bash
npm install
npm start -- --reset-cache
```

### Port 8081 already in use?
```bash
npm start -- --port 3000
```

### Module not found?
```bash
rm -rf node_modules package-lock.json
npm install
```

### Clear Expo cache?
```bash
expo start -c
```

## 🤔 Questions?

- 📖 Full docs: [README.md](./README.md)
- 💬 GitHub Discussions: [Ask here](https://github.com/mind-developer/pcr-joyful-track-mobile/discussions)
- 🐛 Found a bug?: [Report issue](https://github.com/mind-developer/pcr-joyful-track-mobile/issues)

---

**Happy coding!** 🚀

Now jump to the [Full README](./README.md) to learn about:
- Project architecture
- API integration
- Building for production
- Component library
- Contributing guidelines
