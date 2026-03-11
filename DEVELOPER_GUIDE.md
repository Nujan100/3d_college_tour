# Developer Guide - Architecture & Extension

## Architecture Overview

The 3D Campus Explorer is built with a modular, component-based architecture:

```
main.js (Game Loop & State Management)
    ├── Core Systems
    │   ├── scene.js (Three.js Setup)
    │   └── physics.js (Collision Detection)
    ├── World Building
    │   ├── campus.js (Orchestrator)
    │   ├── buildings.js (Campus Buildings)
    │   ├── terrain.js (Ground & Paths)
    │   ├── vegetation.js (Trees & Plants)
    │   └── roads.js (Roads & Infrastructure)
    ├── Player System
    │   └── controls.js (Movement & Camera)
    └── UI System
        └── hud.js (HUD & Popups)
```

## Core Systems

### 1. Scene System (`js/core/scene.js`)

Creates and configures the Three.js scene with lighting:

**Key Functions:**
- `createScene()` - Initialize Three.js scene with sky, fog, lighting
- `createCamera()` - Setup perspective camera
- `createRenderer()` - Setup WebGL renderer with shadows
- `createSkybox()` - Optional skybox for atmosphere

**Lighting Setup:**
```javascript
// Ambient light (general illumination)
AmbientLight: 0.7 intensity

// Directional light (sun)
DirectionalLight: 0.9 intensity
Position: (100, 200, 50)
Shadows: 4096x4096 resolution

// Hemisphere light (sky colors)
```

**Customization:**
```javascript
// Change lighting
const ambientLight = scene.getObjectByName('ambientLight');
ambientLight.intensity = 0.5; // Darker scene

// Change fog distance
scene.fog = new THREE.Fog(0x87ceeb, 300, 1500); // Near, far
```

### 2. Physics System (`js/core/physics.js`)

Simple collision detection using bounding boxes:

**Key Functions:**
- `createPhysicsWorld()` - Initialize physics world
- `addCollider()` - Add collision object
- `checkCollision()` - Check if point collides
- `getCollisionAdjustedPosition()` - Get safe position without collision

**Usage:**
```javascript
// In your code
const world = createPhysicsWorld();

// Add a collision box
addCollider(world, boxGeometry, position, scale);

// Check collision
const touchingWall = checkCollision(world, playerPos, radius);

// Get adjusted position (avoid walls)
const safePos = getCollisionAdjustedPosition(world, newPos, radius);
```

**Extending Physics:**
Replace with Cannon-es for advanced physics:
```bash
npm install cannon-es
```

## World Building System

### Campus Orchestrator (`js/world/campus.js`)

Main entry point for building the entire campus:

**Responsibilities:**
- Load all world components
- Setup physics colliders
- Manage interactive objects
- Provide switching and interaction methods

**Key Methods:**
```javascript
campus.switchFloor(floorNumber)  // Change building floors
campus.getInteractiveObjects()   // Get all clickable objects
```

### Buildings (`js/world/buildings.js`)

Creates procedural buildings with multiple floors:

**Building Factory Functions:**
- `createMainBuilding()` - 3-floor academic building
- `createLibraryBuilding()` - 4-floor library
- `createScienceBuilding()` - 3-floor science center
- `createEngineeringBuilding()` - 4-floor engineering center
- `createStudentCenter()` - 2-floor student building

**Building Structure:**
```javascript
{
    mesh: THREE.Group,           // 3D model
    name: string,                // Display name
    position: [x, y, z],         // Location
    floors: Array<THREE.Group>,  // Floor meshes
    switchFloor: function,       // Floor switching logic
    onInteract: function,        // Click handler
}
```

**Adding New Buildings:**

1. Create factory function:
```javascript
function createMyBuilding(position) {
    const group = new THREE.Group();
    
    // Create floors
    for (let floor = 0; floor < 3; floor++) {
        const floorMesh = createBuildingFloor(width, depth, height, color, floor + 1);
        floorMesh.position.y = floor * height;
        floorMesh.userData.floor = floor + 1;
        group.add(floorMesh);
    }
    
    group.position.set(...position);
    
    return {
        mesh: group,
        floors: floors,
        switchFloor: function(floor) { /* Toggle floor visibility */ },
        onInteract: function(gameState) { /* Show popup */ }
    };
}
```

2. Add to campus in `createBuildings()`:
```javascript
const myBuilding = createMyBuilding([x, y, z]);
scene.add(myBuilding.mesh);
buildings.push(myBuilding);
```

### Terrain (`js/world/terrain.js`)

Creates ground and paths:

**Functions:**
- `createGround()` - Main ground plane with texture
- `createPath()` - Road/walkway between points
- `createTerrainElevation()` - Optional hills (unused)

**Ground Customization:**
```javascript
// Change ground color
ctx.fillStyle = '#2d7d2d'; // Green

// Change texture pattern
for (let i = 0; i < 1000; i++) { /* Add more variation */ }
```

### Vegetation (`js/world/vegetation.js`)

Trees and plants:

**Functions:**
- `createVegetation()` - Place all trees
- `createTree()` - Single tree model
- `createShrub()` - Shrub/bush
- `createClouds()` - Animated clouds (optional)

**Adding Trees:**
```javascript
const treePositions = [
    [-90, 0, 20],  // Trees appear at these locations
    [90, 0, 40],
    // ... more positions
];
```

### Roads (`js/world/roads.js`)

Campus roads and infrastructure:

**Functions:**
- `createRoads()` - All campus roads
- `createRoad()` - Single road between points
- `createParkingLot()` - Parking area
- `createCourtyard()` - Central courtyard with fountain

**Adding More Roads:**
```javascript
const myRoad = createRoad(startPos, endPos, width, color);
scene.add(myRoad);
```

## Player System

### Player Controller (`js/player/controls.js`)

Handles movement and camera:

**Key Features:**
- WASD movement with acceleration
- Mouse look with pointer lock
- Gravity and jumping
- Collision avoidance

**Movement Constants:**
```javascript
const MOVE_SPEED = 25;        // Normal walk speed
const SPRINT_SPEED = 40;      // Sprinting multiplier
const MOUSE_SENSITIVITY = 0.003; // Camera sensitivity
const ACCELERATION = 5;       // Movement acceleration
```

**Customizing Controls:**

Change movement speed:
```javascript
const MOVE_SPEED = 35;     // Faster movement
```

Enable jumping:
```javascript
// Already implemented with Space bar
// Jump happens when isGrounded = true
```

Add new movement abilities:
```javascript
// In setupInputListeners()
window.addEventListener('keydown', (e) => {
    if (e.key === 'c') {
        this.isCrouching = true;
        // Reduce player height, movement would go here
    }
});
```

## UI System

### HUD (`js/ui/hud.js`)

Interface elements:

**Components:**
- Minimap (2D overhead view)
- Info popups (Building information)
- Floor indicator
- Status messages
- Loading screen

**Showing Popups:**
```javascript
const popup = document.getElementById('info-popup');
popup.classList.remove('hidden'); // Show
popup.classList.add('hidden');    // Hide
```

**Updating Minimap:**
```javascript
gameState.updateMinimapView = (playerPos) => {
    const ctx = gameState.minimapContext;
    // Draw minimap with player position
};
```

## Game Loop & State

### Main Game Loop (`js/main.js`)

Central control and update loop:

**Update Sequence:**
1. Update player controller (WASD, mouse)
2. Update physics (collisions)
3. Update campus (animations)
4. Update minimap
5. Render scene

**Game State:**
```javascript
const gameState = {
    isLoading: boolean,       // Still loading?
    isNight: boolean,         // Night mode?
    currentBuilding: object,  // Active building
    currentFloor: number,     // Active floor
    canMove: boolean,         // Can player move?
};
```

**Extending Game Loop:**

Add custom updates:
```javascript
function animate() {
    // ... existing code ...
    
    // Add custom update
    if (myCustomSystem) {
        myCustomSystem.update(deltaTime);
    }
    
    // ... rest of loop ...
}
```

## Performance Optimization

### Current Performance

- **Target**: 60 FPS at 1080p
- **Polygon Count**: ~100k (limit: 150k)
- **Draw Calls**: ~20-30
- **Memory**: ~50-100MB

### Optimization Techniques

**1. Level of Detail (LOD)**
```javascript
// Hide distance objects
building.position.distanceTo(camera.position) > 300 ? hide(building) : show(building);
```

**2. Object Pooling**
```javascript
// Reuse objects instead of creating new ones
const treePool = [];
for (let i = 0; i < 100; i++) {
    treePool.push(createTree());
}
```

**3. Instancing** (for repeated objects)
```javascript
// Use InstancedMesh for many trees
const count = 1000;
const geometry = new THREE.SphereGeometry(1, 8, 8);
const material = new THREE.MeshStandardMaterial({ color: 0x2d5016 });
const instances = new THREE.InstancedMesh(geometry, material, count);

for (let i = 0; i < count; i++) {
    const matrix = new THREE.Matrix4();
    matrix.setPosition(x, y, z);
    instances.setMatrixAt(i, matrix);
}
```

**4. Shadow Optimization**
```javascript
// Reduce shadow resolution in scene.js
directionalLight.shadow.mapSize.width = 2048;  // Instead of 4096
directionalLight.shadow.mapSize.height = 2048;
```

**5. Texture Optimization**
```javascript
// Use smaller textures, enable mipmap
texture.magFilter = THREE.LinearFilter;
texture.minFilter = THREE.LinearMipMapLinearFilter;
```

## Adding Features

### Add A New Interactive Element

Example: Add a fountain you can click:

1. **Create the fountain mesh:**
```javascript
function createFountain(position) {
    const group = new THREE.Group();
    
    const baseGeom = new THREE.CylinderGeometry(5, 6, 0.5, 32);
    const baseMesh = new THREE.Mesh(baseGeom, material);
    group.add(baseMesh);
    
    group.position.set(...position);
    group.userData.interactive = true;
    group.userData.type = 'fountain';
    
    return group;
}
```

2. **Add to scene:**
```javascript
const fountain = createFountain([0, 0, 0]);
scene.add(fountain);
campus.interactiveObjects.push(fountain);
```

3. **Handle interaction:**
```javascript
// In onMouseClick of main.js
if (clickedObject.userData.type === 'fountain') {
    showPopup('Fountain', 'Water fountains are found throughout campus.');
}
```

### Add Animated Elements

Example: Animated cloud or sun movement:

```javascript
// In campus.update()
campus.update = function (deltaTime) {
    // Update clouds
    scene.traverse((obj) => {
        if (obj.userData.isCloud) {
            obj.position.x += obj.userData.speed * deltaTime;
            if (obj.position.x > 400) {
                obj.position.x = -400;
            }
        }
    });
};
```

### Add Day/Night Cycle Timer

```javascript
let timeOfDay = 0;  // 0-1 cycle

function updateDayNightCycle(deltaTime) {
    timeOfDay += deltaTime / 300;  // 5 minute cycle
    if (timeOfDay > 1) timeOfDay = 0;
    
    const ambientLight = scene.getObjectByName('ambientLight');
    const intensity = 0.3 + Math.cos(timeOfDay * Math.PI * 2) * 0.4;
    ambientLight.intensity = intensity;
    
    // Update skybox color
    const lightness = Math.cos(timeOfDay * Math.PI * 2);
    scene.background.copy(new THREE.Color(0x87ceeb).lerp(new THREE.Color(0x1a1a2e), 0.5 - lightness * 0.5));
}

// Call in animate loop:
updateDayNightCycle(deltaTime);
```

## Debugging

### Browser Console Commands

```javascript
// Show all scene objects
window.scene.traverse((obj) => console.log(obj.name || 'unnamed', obj));

// Get building by name
window.campus.buildings.find(b => b.name === 'Main Academic Building');

// Modify lighting
window.scene.getObjectByName('ambientLight').intensity = 1;

// Check memory
console.memory
```

### Add Custom Logger

```javascript
// Add to any module
const DEBUG = true;

function log(...args) {
    if (DEBUG) {
        console.log('[Module]', ...args);
    }
}
```

## Best Practices

### Code Organization

- ✅ One function = one responsibility
- ✅ Reuse code with helper functions
- ✅ Use descriptive variable names
- ✅ Add comments for complex logic

### Performance

- ✅ Reuse geometries and materials
- ✅ Use object pooling for many objects
- ✅ Minimize draw calls
- ✅ Profile regularly (DevTools)

### Maintainability

- ✅ Keep modules focused
- ✅ Document functions with JSDoc
- ✅ Use consistent naming
- ✅ Test changes incrementally

## Troubleshooting Development Issues

**Objects not visible:**
- Check if added to scene: `scene.add(obj)`
- Check if outside camera near/far: `camera.near < dist < camera.far`
- Check if behind camera or inside clipping planes

**Performance issues:**
- Profile with DevTools
- Check polygon count with `console.log(scene.geometry.attribute.position.count)`
- Reduce shadow map resolution
- Use LOD for distant objects

**Physics not working:**
- Verify colliders created: `debugPhysicsColliders()`
- Check collision radius matches player size
- Ensure physics world passed to player controller

**Controls unresponsive:**
- Verify event listeners attached
- Check if gameState.canMove is true
- Test keyboard with: `console.addEventListener('keydown', (e) => console.log(e.key))`

---

**Happy building! Extend the campus and create amazing experiences!** 🎓
