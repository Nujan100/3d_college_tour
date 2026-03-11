# Quick Reference Guide

## CLI Commands

### Start Local Server
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx http-server . -p 8000

# Live Server (VS Code extension)
# Right-click index.html → Open with Live Server
```

## Browser Console Commands

### Navigation
```javascript
// Show player position and coordinates
getPlayerPosition()

// Teleport player to coordinates
teleportPlayer(x, y, z)

// Quick teleport to buildings
teleportPresets.mainGate()
teleportPresets.mainBuilding()
teleportPresets.library()
teleportPresets.science()
teleportPresets.engineering()
teleportPresets.studentCenter()
teleportPresets.courtyard()
```

### Game Information
```javascript
// Show current game state
debugGameState()

// Show all buildings on campus
debugBuildings()

// Show camera info
debugCamera()

// Show physics colliders
debugPhysicsColliders()

// Show performance metrics
debugPerformance()

// Show all available commands
showDebugHelp()
```

### Testing
```javascript
// Test the info popup
testShowPopup()
```

## Keyboard Controls

| Key | Action |
|-----|--------|
| W | Move Forward |
| S | Move Backward |
| A | Move Left |
| D | Move Right |
| Shift | Sprint |
| Space | Jump |
| Mouse Move | Look Around |
| 1 | Floor 1 |
| 2 | Floor 2 |
| 3 | Floor 3 |
| ESC | Close Popup |
| Click | Enable Pointer Lock |
| Click Building | Show Info |

## File Locations

### Core Files
- **index.html** - Main HTML file
- **style.css** - All styling and UI
- **js/main.js** - Game loop and entry point

### Systems
- **js/core/scene.js** - Three.js setup
- **js/core/physics.js** - Collision detection
- **js/player/controls.js** - Player movement

### World Building
- **js/world/campus.js** - Campus orchestrator
- **js/world/buildings.js** - Building creation
- **js/world/terrain.js** - Ground and paths
- **js/world/vegetation.js** - Trees and plants
- **js/world/roads.js** - Roads and infrastructure

### UI
- **js/ui/hud.js** - HUD and popups

### Utilities
- **js/debug-utils.js** - Debug tools

## Coordinate System

```
        Z (North)
        ↑
        |
←───X───O───→ X (East)
(West)  |
        |
     ↓ -Z (South)
```

**Key Locations:**
- Origin (0, 0, 0) - Center of courtyard
- Main Gate - (0, y, 100) - North entrance
- Buildings - Various (see CAMPUS_MAP.md)

## Common Modifications

### Change Background Color
```javascript
// In js/core/scene.js
scene.background = new THREE.Color(0x87ceeb); // RGB hex
```

### Adjust Lighting
```javascript
// In js/core/scene.js
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // Dimmer
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0); // Brighter
```

### Change Movement Speed
```javascript
// In js/player/controls.js
const MOVE_SPEED = 35;    // Faster (default 25)
const SPRINT_SPEED = 50;  // Sprint faster
```

### Modify Building Dimensions
```javascript
// In js/world/buildings.js
const width = 50;   // Building width
const depth = 40;   // Building depth
const floorHeight = 4; // Height per floor
```

### Change Fog Distance
```javascript
// In js/core/scene.js
scene.fog = new THREE.Fog(0x87ceeb, 200, 1500); // Near, far
```

## Project Statistics

- **Total Polygons**: ~100,000 (under 150k limit)
- **Polygon Breakdown**:
  - Buildings: ~40k
  - Terrain/Ground: ~10k
  - Vegetation: ~30k
  - Other: ~20k
- **Total Asset Size**: <5MB
- **Target FPS**: 60
- **Memory Usage**: 50-100MB

## Directory Structure

```
3d_college/
├── index.html                 # Main webpage
├── style.css                  # All styling
├── README.md                  # Main documentation
├── GETTING_STARTED.md         # Setup guide
├── CAMPUS_MAP.md              # Campus layout
├── DEVELOPER_GUIDE.md         # Architecture guide
├── QUICK_REFERENCE.md         # This file
│
└── js/
    ├── main.js                # Game loop
    ├── debug-utils.js         # Debug tools
    ├── core/
    │   ├── scene.js           # Three.js setup
    │   └── physics.js         # Collisions
    ├── player/
    │   └── controls.js        # Player movement
    ├── world/
    │   ├── campus.js          # Campus builder
    │   ├── buildings.js       # Building factory
    │   ├── terrain.js         # Ground & paths
    │   ├── vegetation.js      # Trees & plants
    │   └── roads.js           # Roads & parking
    └── ui/
        └── hud.js             # UI elements
```

## Keyboard Modifier Use

- **Pointer Lock**: Click canvas to enable mouse look
- **Shift Key**: Hold to sprint (move faster)
- **Number Keys**: 1-3 to switch building floors

## Performance Checklist

- [ ] Game loads in <3 seconds
- [ ] No black screen or errors
- [ ] 60 FPS on full detail
- [ ] Can move with WASD
- [ ] Mouse look responds
- [ ] Building clicks show popups
- [ ] Floor switching works
- [ ] Minimap shows player position
- [ ] Day/night toggle works
- [ ] No console errors

## Optimization Priority

If performance is slow:
1. Reduce browser zoom to 100%
2. Close other browser tabs
3. Disable extensions
4. Try different browser (Chrome/Firefox faster)
5. Reduce shadow resolution in code
6. Disable shadows entirely

## Hot Keys (Debug)

- **Ctrl+Shift+I** (or F12) - Open Developer Tools
- **Ctrl+Shift+R** - Hard refresh (clear cache)
- **Cmd+Option+I** (Mac) - Developer Tools

## Network Requirements

- **HTTPS**: Not required for localhost
- **CDN**: Three.js from jsDelivr CDN
- **Internet**: Required for initial load
- **Bandwidth**: Minimal after loading

## Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best performance |
| Firefox | ✅ Full | Stable support |
| Safari | ✅ Full | macOS 11+ required |
| Edge | ✅ Full | Chromium-based |
| Mobile | ⚠️ Limited | Touch controls needed |

## Troubleshooting Map

| Problem | Solution | Reference |
|---------|----------|-----------|
| Black screen | Check console, refresh | GETTING_STARTED.md |
| Can't move | Click canvas first | README.md |
| No buildings | Check browser console | DEVELOPER_GUIDE.md |
| Slow performance | Close tabs, reduce zoom | Optimization section above |
| Minimap missing | Check CSS loaded | GETTING_STARTED.md |

## Useful Three.js Concepts

### Materials
```javascript
new THREE.MeshStandardMaterial({
    color: 0x666666,        // Hex color
    metalness: 0.5,         // 0-1
    roughness: 0.8,         // 0-1
    emissive: 0x000000,     // Self-illuminated
});
```

### Lighting Types
- **AmbientLight**: Everywhere equally
- **DirectionalLight**: Like sun (casts shadows)
- **PointLight**: Radiates from point
- **SpotLight**: Cone-shaped light

### Shadows
```javascript
mesh.castShadow = true;      // Object casts shadow
mesh.receiveShadow = true;   // Surface receives shadow
```

---

## Getting Help

1. **Check documentation**: README.md, GETTING_STARTED.md
2. **Use debug tools**: `showDebugHelp()`
3. **Check console**: F12 → Console for errors
4. **Check code comments**: Each file has detailed comments
5. **Review DEVELOPER_GUIDE.md**: For architecture questions

---

**Enjoy exploring the campus!** 🎓
