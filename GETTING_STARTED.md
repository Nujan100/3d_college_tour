# Getting Started with 3D Campus Explorer

## Quick Start (30 seconds)

1. Open terminal in `/Users/nujanshrestha/Documents/3d_college`
2. Run: `python3 -m http.server 8000`
3. Open browser: `http://localhost:8000`
4. **Click** on the canvas to enable mouse look
5. Use **WASD** to move, **Mouse** to look around

## First Time Setup

### 1. Verify Environment
- Node.js OR Python 3 (for local server)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (Three.js loaded from CDN)

### 2. Start Local Server

**Using Python 3:**
```bash
cd /Users/nujanshrestha/Documents/3d_college
python3 -m http.server 8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
npx http-server . -p 8000
```

**Using Live Server (VS Code):**
- Install Live Server extension
- Right-click index.html → "Open with Live Server"

### 3. Access the Application
- Browser: http://localhost:8000
- Press F12 to open developer console (for debugging)

## Controls Refresher

| Control | Action |
|---------|--------|
| **W** | Move forward |
| **S** | Move backward |
| **A** | Move left |
| **D** | Move right |
| **Shift** | Sprint |
| **Space** | Jump |
| **Mouse** | Look around |
| **Click Canvas** | Enable pointer lock |
| **1, 2, 3** | Switch floors |
| **Click Building** | Show info |
| **ESC** | Close popup |
| **🌙 Button** | Toggle day/night |

## Troubleshooting Guide

### Issue: Black Screen
**Solution:**
1. Check browser console (F12) for errors
2. Ensure JavaScript is enabled
3. Verify WebGL support: Go to https://get.webgl.org/
4. Wait 3-5 seconds for scene to load
5. Try refreshing the page

### Issue: Can't Move Character
**Solution:**
1. **Click on canvas first** to enable pointer lock
2. Check if WASD keys are working in browser console:
   ```javascript
   window.addEventListener('keydown', (e) => console.log(e.key));
   ```
3. Try disabling browser extensions
4. Ensure you're not over a focused form field

### Issue: No Buildings Visible
**Solution:**
1. Open console: F12 → Console tab
2. Run: `debugScene()` (see debugging section)
3. Check if renderer is initialized: `window.renderer`
4. Verify THREE.js loaded: `window.THREE`

### Issue: Minimap Not Showing
**Solution:**
1. Check CSS is loaded: F12 → Elements → check style tags
2. Verify canvas exists: `document.getElementById('minimap')`
3. Run: `debugScene()` and check canvas count

### Issue: Performance is Slow
**Solution:**
1. Check FPS in browser (F12 → Performance tab)
2. Reduce browser zoom (Ctrl + - or Cmd + -)
3. Disable browser extensions
4. Close other browser tabs
5. Try browser: Chrome or Firefox (generally fastest)

### Issue: Can Walk Through Buildings
**Solution:**
1. This is expected if colliders aren't working
2. Check console for physics errors
3. Run: `debugPhysicsColliders()` to verify colliders exist
4. Teleport to safe spot: `teleportPresets.mainGate()`

## Using Debug Tools

Open browser console (F12) and use these commands:

### Navigation
```javascript
// Show player position
getPlayerPosition()

// Teleport to building
teleportPresets.mainBuilding()  // other options: library, science, engineering, studentCenter
```

### Information
```javascript
// Show game state
debugGameState()

// Show all buildings
debugBuildings()

// Show camera info
debugCamera()

// Show physics colliders
debugPhysicsColliders()
```

### Testing
```javascript
// Test the info popup
testShowPopup()

// Show all available commands
showDebugHelp()
```

### Full Debug Help
```javascript
showDebugHelp()
```

This displays all available debug commands with examples.

## Scene Navigation

### Spawn Point
- Location: Main gate entrance
- Coordinates: (0, 1.6, 100)

### Key Buildings
1. **Main Academic Building** - (-60, 0, 30)
2. **Central Library** - (60, 0, 30)
3. **Science Center** - (-80, 0, -40)
4. **Engineering Center** - (80, 0, -40)
5. **Student Center** - (0, 0, -80)

**Teleport example:**
```javascript
// Go to library
teleportPlayer(60, 1.6, 30)
```

## Common Issues & Solutions

### Issue: Page loads but nothing displays
**Causes & Fixes:**
- THREE.js CDN down: Check internet connection
- Browser cache: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- JavaScript disabled: Enable in browser settings
- Outdated browser: Update to latest version

### Issue: Lag or stuttering
**Causes & Fixes:**
- Low GPU: Reduce viewport size or disable shadows
- Heavy background processes: Close other apps
- Browser inefficiency: Try Chrome or Firefox
- Overdraw: Reduce fog distance in code

### Issue: Controls feel unresponsive
**Causes & Fixes:**
- Pointer lock not enabled: Click canvas first
- High latency: Close background network apps
- Browser lag: Restart browser

### Issue: Audio issues (if added)
**Causes & Fixes:**
- Browser autoplay policy: Click canvas in game
- Audio context suspended: Interact with page
- Permission denied: Check browser permissions

## Performance Optimization Tips

### For Better Performance
1. **Close unused browser tabs**
2. **Use Chrome or Firefox** (faster WebGL)
3. **Reduce browser zoom** to 100%
4. **Disable browser extensions**
5. **Update graphics drivers**

### For Scene Optimization (Code Level)
Edit `js/core/scene.js`:
- Set lower shadow resolution (2048 instead of 4096)
- Reduce fog distance
- Disable shadows: `shadowMap.enabled = false`

## Testing Checklist

- [ ] Scene loads after 2-3 seconds
- [ ] Player can move with WASD
- [ ] Mouse look works (pointer lock enabled)
- [ ] Minimap appears in top-right
- [ ] Day/night button works (🌙 → ☀️)
- [ ] Can click buildings to show info
- [ ] Floor switching works (Press 1, 2, 3)
- [ ] No console errors (F12 → Console)
- [ ] FPS stable above 30 (F12 → Performance)

## Reporting Issues

When reporting issues, include:
1. Browser name and version
2. Operating system
3. Steps to reproduce
4. Console error messages (F12 → Console)
5. Screenshot of issue

Example issue report:
```
Browser: Chrome 120.0.6099.129
OS: macOS 14.2
Issue: Black screen on load
Steps: 1. Open http://localhost:8000
       2. Wait 5 seconds
       3. No content appears
Error: (paste from console)
```

## Advanced Debugging

### Inspecting Scene Hierarchy
```javascript
// In browser console
window.scene.traverse((obj) => {
    if (obj.isMesh) console.log(obj.name || 'Unnamed', obj);
});
```

### Checking Memory Usage
```javascript
if (performance.memory) {
    console.log('Used:', (performance.memory.usedJSHeapSize / 1048576).toFixed(2), 'MB');
    console.log('Total:', (performance.memory.jsHeapSizeLimit / 1048576).toFixed(2), 'MB');
}
```

### Monitoring Frame Time
```javascript
let frameCount = 0;
const startTime = performance.now();

// In animation loop (add this temporarily):
frameCount++;
if (frameCount % 60 === 0) {
    const elapsed = performance.now() - startTime;
    console.log('FPS:', (60000 / elapsed).toFixed(1));
}
```

## FAQ

**Q: Do I need internet?**
A: Yes, for Three.js CDN. But you can download Three.js locally if needed.

**Q: Can I run this on mobile?**
A: Yes, but controls need to be adapted. Touch controls aren't implemented yet.

**Q: How do I modify campus layout?**
A: Edit `js/world/buildings.js` to change building positions and sizes.

**Q: Can I add new buildings?**
A: Yes, follow the template in `buildings.js` and create new functions.

**Q: Is there a multiplayer feature?**
A: Not yet, but the architecture supports it with WebSockets.

## Getting Help

1. **Check this guide** - Most issues are covered above
2. **Use debug tools** - `showDebugHelp()` in console
3. **Check browser console** - F12 → Console for errors
4. **Review code comments** - Each module has detailed comments
5. **Check README.md** - Main documentation

---

**Need more help?** Check the full documentation in `README.md`
