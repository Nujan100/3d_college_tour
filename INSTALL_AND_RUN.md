# Installation & Running Guide

## ⚡ 30-Second Quick Start

### Step 1: Open Terminal
```bash
cd /Users/nujanshrestha/Documents/3d_college
```

### Step 2: Start Server
```bash
python3 -m http.server 8000
```

### Step 3: Open Browser
Go to: **http://localhost:8000**

### Step 4: Start Exploring!
- **Click** canvas to enable pointer lock
- **WASD** to move
- **Mouse** to look around

---

## 📋 Detailed Installation

### Prerequisites
- **OS**: macOS, Windows, or Linux
- **Browser**: Chrome, Firefox, Safari, or Edge (latest version)
- **Python**: Python 3 (built-in on macOS)
- **Internet**: For loading Three.js from CDN

### Is Python installed?
```bash
python3 --version
# Should show: Python 3.x.x
```

### Project Location
```
/Users/nujanshrestha/Documents/3d_college/
```

---

## 🚀 Running the Application

### Option 1: Python 3 (Recommended)

**Open Terminal and run:**
```bash
cd /Users/nujanshrestha/Documents/3d_college
python3 -m http.server 8000
```

**You should see:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

**Open browser:** http://localhost:8000

**To stop:** Press `Ctrl+C` in terminal

---

### Option 2: Python 2

```bash
cd /Users/nujanshrestha/Documents/3d_college
python -m SimpleHTTPServer 8000
```

**Open browser:** http://localhost:8000

---

### Option 3: Node.js

**Install http-server (first time only):**
```bash
npm install -g http-server
```

**Run:**
```bash
cd /Users/nujanshrestha/Documents/3d_college
http-server . -p 8000
```

**Open browser:** http://localhost:8000

---

### Option 4: VS Code Live Server

1. **Install extension:**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search "Live Server"
   - Click Install

2. **Run:**
   - Right-click `index.html`
   - Click "Open with Live Server"
   - Browser opens automatically

3. **To stop:**
   - Close the browser tab OR
   - Click "Live Server" status bar item

---

## ✅ Verification Checklist

After starting server and opening browser:

- [ ] Page loads without errors
- [ ] Loading screen appears (with progress bar)
- [ ] After 2-3 seconds, campus appears
- [ ] You're at the main gate looking at campus
- [ ] Sky is blue, buildings visible
- [ ] Minimap in top-right corner
- [ ] Day/night button in top-left
- [ ] No red errors in console (F12→Console)

---

## 🎮 First Time Playing

### Step 1: Enable Pointer Lock
- **Click** on the canvas (3D scene)
- Your mouse cursor should disappear
- You can now look around freely

### Step 2: Move Around
- **W** - Walk forward toward buildings
- **A/D** - Strafe left/right
- **S** - Walk backward
- **Shift** - Hold to sprint (move faster)
- **Space** - Jump

### Step 3: Explore Buildings
- **Walk to a building** (they're big, pink/gray/green structures)
- **Look up** to see the building name
- **Click on the building** to see information
- **Press 1, 2, or 3** to change floors inside buildings

### Step 4: Try Features
- **Look at minimap** (top-right) to see your position
- **Press the 🌙 button** (top-left) to toggle day/night
- **Press ESC** to close popups
- **Press 1, 2, 3** to change floors

---

## 🛠️ Troubleshooting Installation

### Server Won't Start

**Error: "Address already in use"**
- Port 8000 is taken by another program
- Use different port: `python3 -m http.server 9000`
- Then open: http://localhost:9000

**Error: "Command not found"**
- Python not installed
- Install from: https://www.python.org/downloads/
- Restart terminal after install

**Error: "Permission denied"**
- Check folder permissions: `ls -la`
- Grant permissions: `chmod +x /path/to/folder`

### Browser Issues

**Page is blank/black**
- Wait 3+ seconds
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check browser console: F12 → Console
- Try different browser

**TextContent is blurry**
- WebGL not supported
- Try: https://get.webgl.org/ to verify WebGL works
- Update browser to latest version
- Update graphics drivers

**Page loads but nothing to interact with**
- Check JavaScript is enabled
- F12 → Console → Look for red errors
- Try refreshing page

---

## 📂 File Structure

```
3d_college/
├── index.html           ← Main page (open this in browser)
├── style.css            ← Styling
├── README.md            ← Full documentation
├── GETTING_STARTED.md   ← Setup help
├── QUICK_REFERENCE.md   ← Commands cheatsheet
├── DEVELOPER_GUIDE.md   ← Architecture info
├── CAMPUS_MAP.md        ← Visual layout
├── INSTALL_AND_RUN.md   ← This file
│
└── js/
    ├── main.js          ← Game loop
    ├── debug-utils.js   ← Debug tools
    ├── core/
    │   ├── scene.js
    │   └── physics.js
    ├── player/
    │   └── controls.js
    ├── world/
    │   ├── campus.js
    │   ├── buildings.js
    │   ├── terrain.js
    │   ├── vegetation.js
    │   └── roads.js
    └── ui/
        └── hud.js
```

---

## 📖 Next Steps

### After Installation
1. Play around for 5 minutes
2. Read: [GETTING_STARTED.md](GETTING_STARTED.md)
3. Use: [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for commands
4. Explore: [CAMPUS_MAP.md](CAMPUS_MAP.md) for locations
5. For devs: [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)

### Debug Commands
Once in-game, open browser console (F12):
```javascript
showDebugHelp()  // Show all debug commands
getPlayerPosition()  // Get your exact location
teleportPresets.library()  // Quick teleport to library
debugGameState()  // Show game info
```

### Common Commands
```javascript
// Teleport to buildings
teleportPresets.mainGate()
teleportPresets.mainBuilding()
teleportPresets.library()
teleportPresets.science()
teleportPresets.engineering()
teleportPresets.studentCenter()

// Show information
debugGameState()
debugBuildings()
debugScene()
```

---

## 🔧 Advanced Setup (Optional)

### Use Custom Port
```bash
python3 -m http.server 3000  # Use port 3000 instead
# Then open: http://localhost:3000
```

### Run Without Browser Bar
```bash
# Create a simple launcher script
python3 -m http.server 8000 &
open http://localhost:8000
```

### Production Server (not for local testing)
```bash
# Use proper web server like nginx or Apache
# Not recommended for development
# Use Python/Node server above instead
```

---

## 💡 Tips

**For Smooth Experience:**
- Close other browser tabs
- Use Chrome or Firefox (fastest)
- Keep browser zoom at 100%
- Disable extensions (F12 → Extensions)
- Update graphics drivers

**For Development:**
- Open DevTools (F12) before starting
- Keep console visible for errors
- Use debug utilities: `showDebugHelp()`
- Edit files and refresh browser automatically

---

## ❓ Frequently Asked

**Q: Do I need internet?**
A: Yes, for Three.js CDN. Can be fixed with local Three.js.

**Q: Will it run on my machine?**
A: If you can run Python/Node and have a modern browser, yes!

**Q: Can I modify the code?**
A: Yes! It's vanilla JavaScript - completely customizable.

**Q: How do I add buildings?**
A: Edit `js/world/buildings.js` - see DEVELOPER_GUIDE.md

**Q: Is it open source?**
A: Yes! Free to use and modify.

---

## 📞 Support

**Having issues?**
1. Check [GETTING_STARTED.md](GETTING_STARTED.md) troubleshooting
2. Check browser console (F12)
3. Try the debug utilities
4. Review [DEVELOPER_GUIDE.md](DEVELOPER_GUIDE.md)

**Want to extend it?**
- See DEVELOPER_GUIDE.md for architecture
- All code is well-commented
- Uses only Three.js, no heavy frameworks

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Full feature documentation |
| GETTING_STARTED.md | Initial setup & troubleshooting |
| QUICK_REFERENCE.md | Commands & keyboard controls |
| CAMPUS_MAP.md | Campus layout & locations |
| DEVELOPER_GUIDE.md | Architecture & extension guide |
| INSTALL_AND_RUN.md | This file - setup instructions |

---

## ✨ You're Ready!

```bash
cd /Users/nujanshrestha/Documents/3d_college
python3 -m http.server 8000
# Open browser: http://localhost:8000
# Click canvas, press WASD, enjoy!
```

**Happy exploring!** 🎓🌍

---

*For detailed information, see the other documentation files.*
*For development questions, see DEVELOPER_GUIDE.md*
