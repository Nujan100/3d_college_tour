/**
 * Debug Utilities - Helper functions for debugging the campus explorer
 * Load this file in browser console: copy and paste this entire script
 */

// Display current game state
function debugGameState() {
    console.group('Game State');
    console.log('IsLoading:', window.gameState.isLoading);
    console.log('IsNight:', window.gameState.isNight);
    console.log('CurrentFloor:', window.gameState.currentFloor);
    console.log('CanMove:', window.gameState.canMove);
    console.group();
}

// Get player position
function getPlayerPosition() {
    if (window.playerController) {
        const pos = window.playerController.getPosition();
        console.log(`Player Position: x=${pos.x.toFixed(2)}, y=${pos.y.toFixed(2)}, z=${pos.z.toFixed(2)}`);
        return pos;
    } else {
        console.error('Player controller not initialized');
    }
}

// Teleport player to location
function teleportPlayer(x, y, z) {
    if (window.playerController) {
        window.playerController.setPosition(x, y, z);
        console.log(`Teleported to (${x}, ${y}, ${z})`);
    }
}

// Check scene health
function debugScene() {
    const scene = window.scene;
    if (!scene) {
        console.error('Scene not initialized');
        return;
    }
    
    console.group('Scene Debug Info');
    console.log('Total Objects:', scene.children.length);
    console.log('Background Color:', scene.background);
    console.log('Fog:', scene.fog);
    
    // Count meshes
    let meshCount = 0;
    scene.traverse((child) => {
        if (child.isMesh) meshCount++;
    });
    console.log('Total Meshes:', meshCount);
    console.groupEnd();
}

// List all buildings
function debugBuildings() {
    if (!window.campus || !window.campus.buildings) {
        console.error('Campus not initialized');
        return;
    }
    
    console.group('Campus Buildings');
    window.campus.buildings.forEach((building, idx) => {
        console.log(`${idx + 1}. ${building.name}`);
        console.log(`   Position: (${building.position.join(', ')})`);
        console.log(`   Floors: ${building.floors.length}`);
    });
    console.groupEnd();
}

// Show physics colliders
function debugPhysicsColliders() {
    const world = window.physicsWorld;
    if (!world) {
        console.error('Physics world not initialized');
        return;
    }
    
    console.group('Physics Colliders');
    console.log('Total Colliders:', world.colliders.length);
    world.colliders.forEach((collider, idx) => {
        console.log(`Collider ${idx + 1}:`);
        console.log(`   Position: (${collider.position.x.toFixed(2)}, ${collider.position.y.toFixed(2)}, ${collider.position.z.toFixed(2)})`);
        console.log(`   Scale: x=${collider.scale.x}, y=${collider.scale.y}, z=${collider.scale.z}`);
    });
    console.groupEnd();
}

// Check camera state
function debugCamera() {
    const camera = window.camera;
    if (!camera) {
        console.error('Camera not initialized');
        return;
    }
    
    console.group('Camera Debug Info');
    console.log('Position:', camera.position);
    console.log('Rotation:', camera.rotation);
    console.log('Aspect Ratio:', camera.aspect);
    console.log('FOV:', camera.fov);
    console.log('Near/Far:', camera.near, '/', camera.far);
    console.groupEnd();
}

// Performance metrics
function debugPerformance() {
    console.group('Performance Metrics');
    
    const stats = {
        'FPS': Math.round(1000 / 16), // Assuming 60 FPS if running smoothly
        'Memory Usage': `~${(performance.memory?.usedJSHeapSize / 1048576).toFixed(2) || 'N/A'} MB`,
    };
    
    Object.keys(stats).forEach(key => {
        console.log(`${key}: ${stats[key]}`);
    });
    console.groupEnd();
}

// Test interaction popup
function testShowPopup() {
    const popup = document.getElementById('info-popup');
    const title = document.getElementById('popup-title');
    const content = document.getElementById('popup-content');
    
    title.textContent = 'Test Building';
    content.innerHTML = '<p>This is a test popup to verify the UI system is working correctly.</p>';
    popup.classList.remove('hidden');
    
    console.log('Test popup shown. Click the X button to close.');
}

// Teleport presets for buildings
const teleportPresets = {
    mainGate: () => teleportPlayer(0, 1.6, 100),
    mainBuilding: () => teleportPlayer(-60, 1.6, 30),
    library: () => teleportPlayer(60, 1.6, 30),
    science: () => teleportPlayer(-80, 1.6, -40),
    engineering: () => teleportPlayer(80, 1.6, -40),
    studentCenter: () => teleportPlayer(0, 1.6, -80),
    courtyard: () => teleportPlayer(0, 1.6, 0),
};

// Commands reference
function showDebugHelp() {
    console.log(`
=====================================
3D CAMPUS EXPLORER - DEBUG COMMANDS
=====================================

GAME STATE:
  debugGameState()           - Show current game state
  getPlayerPosition()        - Get current player position
  teleportPlayer(x, y, z)    - Teleport player to coordinates

SCENE & PHYSICS:
  debugScene()               - Show scene information
  debugPhysicsColliders()    - Show all collision objects
  debugCamera()              - Show camera properties
  
BUILDINGS & LOCATIONS:
  debugBuildings()           - List all campus buildings

PERFORMANCE:
  debugPerformance()         - Show performance metrics

UI TESTING:
  testShowPopup()            - Test the info popup system

TELEPORT PRESETS (quick navigation):
  teleportPresets.mainGate()        - Main gate entrance
  teleportPresets.mainBuilding()    - Main academic building
  teleportPresets.library()         - Central library
  teleportPresets.science()         - Science center
  teleportPresets.engineering()     - Engineering center
  teleportPresets.studentCenter()   - Student center
  teleportPresets.courtyard()       - Central courtyard

OTHER:
  showDebugHelp()            - Show this message
  
=====================================
    `);
}

// Auto-run help on load
console.log('3D Campus Explorer Debug Tools Loaded!');
console.log('Type "showDebugHelp()" for available commands.');

// Export for testing
window.debugTools = {
    debugGameState,
    getPlayerPosition,
    teleportPlayer,
    debugScene,
    debugBuildings,
    debugPhysicsColliders,
    debugCamera,
    debugPerformance,
    testShowPopup,
    teleportPresets,
    showDebugHelp,
};
