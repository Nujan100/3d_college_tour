/**
 * 3D Campus Explorer - Main Entry Point
 * Initializes Three.js scene, renderer, and all game systems
 */

import { createScene, createRenderer, createCamera } from './core/scene.js';
import { createCampus } from './world/campus.js';
import { createPlayerController } from './player/controls.js';
import { initializeUI } from './ui/hud.js';
import { createPhysicsWorld, updatePhysics } from './core/physics.js';

// Global state
const gameState = {
    isLoading: true,
    isNight: false,
    currentBuilding: null,
    currentFloor: 1,
    canMove: true,
};

// Scene management
let scene, camera, renderer;
let campus, playerController, physicsWorld;
let clock = new THREE.Clock();
let raycaster = new THREE.Raycaster();
let mouse = new THREE.Vector2();
let uiSystem;

/**
 * Update loading screen progress
 */
function updateProgress(message, percent = null) {
    const text = document.getElementById('loading-text');
    const detail = document.getElementById('loading-detail');
    const progress = document.querySelector('.loading-progress');
    
    if (text) text.textContent = message;
    if (detail) detail.textContent = message;
    if (progress && percent) {
        progress.style.width = Math.min(percent, 95) + '%';
    }
    
    console.log(message);
}

/**
 * Initialize the game
 */
async function init() {
    try {
        updateProgress('Initializing 3D environment...', 10);
        
        // Setup Three.js core
        updateProgress('Creating scene...', 15);
        const canvasElement = document.getElementById('canvas');
        scene = createScene();
        
        updateProgress('Creating camera...', 20);
        camera = createCamera(canvasElement);
        
        updateProgress('Creating renderer...', 25);
        renderer = createRenderer(canvasElement);

        // Initialize physics
        updateProgress('Creating physics world...', 30);
        physicsWorld = createPhysicsWorld();
        scene.userData.physicsWorld = physicsWorld;

        // Create campus environment
        updateProgress('Building campus...', 40);
        campus = createCampus(scene, physicsWorld);
        
        updateProgress('Creating player...', 60);
        playerController = createPlayerController(camera, scene, gameState, physicsWorld);

        // Initialize UI
        updateProgress('Setting up UI...', 75);
        uiSystem = initializeUI(scene, camera, renderer, gameState, campus);

        // Setup event listeners
        updateProgress('Finalizing...', 85);
        setupEventListeners();

        console.log('Initialization complete!');
        updateProgress('Ready to explore!', 100);
        
        // Hide loading screen
        fadeOutLoadingScreen();

        // Start game loop
        animate();
    } catch (error) {
        console.error('Initialization failed:', error);
        console.error('Stack trace:', error.stack);
        updateProgress('ERROR: ' + error.message, 100);
        showError('Failed to initialize game: ' + error.message);
    }
}

/**
 * Main animation loop
 */
function animate() {
    requestAnimationFrame(animate);

    const deltaTime = Math.min(clock.getDelta(), 0.1);

    if (!gameState.isLoading && gameState.canMove) {
        // Update player controller
        playerController.update(deltaTime);

        // Update physics
        updatePhysics(physicsWorld, deltaTime);

        // Update campus (animations, etc.)
        if (campus.update) {
            campus.update(deltaTime);
        }

        // Update minimap
        if (uiSystem && uiSystem.updateMinimap) {
            uiSystem.updateMinimap(playerController.getPosition());
        }
    }

    // Render scene
    renderer.render(scene, camera);
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Window resize handler
    window.addEventListener('resize', onWindowResize);

    // Mouse click for interactions
    window.addEventListener('click', onMouseClick);
    window.addEventListener('mousemove', onMouseMove);

    // Keyboard shortcuts
    window.addEventListener('keydown', onKeyDown);

    // Day/Night toggle
    document.getElementById('toggle-day-night').addEventListener('click', toggleDayNight);
}

/**
 * Handle window resize
 */
function onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

/**
 * Handle mouse move for raycasting
 */
function onMouseMove(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
}

/**
 * Handle mouse click for interactions
 */
function onMouseClick(event) {
    if (gameState.isLoading || !gameState.canMove) return;

    raycaster.setFromCamera(mouse, camera);

    // Get all interactive objects
    const interactives = campus.getInteractiveObjects();
    const intersects = raycaster.intersectObjects(interactives, true);

    if (intersects.length > 0) {
        const clickedObject = intersects[0].object;
        const building = findBuildingFromObject(clickedObject);

        if (building && building.onInteract) {
            building.onInteract(gameState);
        }
    }
}

/**
 * Find building from clicked object
 */
function findBuildingFromObject(obj) {
    if (obj.userData && obj.userData.building) {
        return obj.userData.building;
    }
    if (obj.parent) {
        return findBuildingFromObject(obj.parent);
    }
    return null;
}

/**
 * Handle keyboard input
 */
function onKeyDown(event) {
    if (gameState.isLoading) return;

    // Floor switching (1, 2, 3 keys)
    if (event.key === '1' || event.key === '2' || event.key === '3') {
        const floor = parseInt(event.key);
        if (campus.switchFloor) {
            campus.switchFloor(floor);
            gameState.currentFloor = floor;
            updateFloorIndicator(floor);
        }
    }

    // Escape to close popups
    if (event.key === 'Escape') {
        const popup = document.getElementById('info-popup');
        if (popup && !popup.classList.contains('hidden')) {
            popup.classList.add('hidden');
        }
    }
}

/**
 * Update floor indicator UI
 */
function updateFloorIndicator(floor) {
    document.getElementById('floor-number').textContent = floor;
}

/**
 * Toggle day/night mode
 */
function toggleDayNight() {
    gameState.isNight = !gameState.isNight;
    const button = document.getElementById('toggle-day-night');
    button.textContent = gameState.isNight ? '☀️' : '🌙';

    // Update lighting
    const ambientLight = scene.getObjectByName('ambientLight');
    const directionalLight = scene.getObjectByName('directionalLight');

    if (ambientLight) {
        ambientLight.intensity = gameState.isNight ? 0.3 : 0.7;
    }
    if (directionalLight) {
        directionalLight.intensity = gameState.isNight ? 0.4 : 0.9;
    }

    // Update background
    if (gameState.isNight) {
        scene.background = new THREE.Color(0x1a1a2e);
        scene.fog.color = new THREE.Color(0x1a1a2e);
    } else {
        scene.background = new THREE.Color(0x87ceeb);
        scene.fog.color = new THREE.Color(0x87ceeb);
    }

    showStatusMessage(gameState.isNight ? 'Night Mode Enabled' : 'Day Mode Enabled');
}

/**
 * Show status message
 */
function showStatusMessage(message) {
    const statusEl = document.getElementById('status-message');
    statusEl.textContent = message;
    statusEl.classList.add('show');

    setTimeout(() => {
        statusEl.classList.remove('show');
    }, 3000);
}

/**
 * Fade out loading screen
 */
function fadeOutLoadingScreen() {
    gameState.isLoading = false;
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 500);
    document.getElementById('hud').classList.remove('hidden');
}

/**
 * Show error message
 */
function showError(message) {
    const loadingText = document.getElementById('loading-text');
    loadingText.textContent = 'Error: ' + message;
    loadingText.style.color = '#ff6b6b';
}

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', init);

// Expose global functions for debugging
window.gameState = gameState;
window.showStatusMessage = showStatusMessage;
