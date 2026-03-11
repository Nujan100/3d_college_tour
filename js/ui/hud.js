/**
 * HUD - Heads Up Display UI System
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * Initialize all UI elements
 */
export function initializeUI(scene, camera, renderer, gameState, campus) {
    // Setup minimap
    setupMinimap(scene, camera, gameState);

    // Setup popup system
    setupPopupSystem();

    // Setup floor indicator
    setupFloorIndicator(gameState);

    return {
        updateMinimap: (playerPos) => updateMinimap(playerPos, scene, gameState),
    };
}

/**
 * Setup minimap
 */
function setupMinimap(scene, camera, gameState) {
    const canvas = document.getElementById('minimap');
    const ctx = canvas.getContext('2d');

    // Store minimap context in gameState
    gameState.minimapContext = ctx;
    gameState.minimapCanvas = canvas;

    // Update minimap on animation loop
    gameState.updateMinimapView = (playerPos) => {
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = '#2d3e50';
        ctx.lineWidth = 1;
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * (canvas.width / 10), 0);
            ctx.lineTo(i * (canvas.width / 10), canvas.height);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i * (canvas.height / 10));
            ctx.lineTo(canvas.width, i * (canvas.height / 10));
            ctx.stroke();
        }

        // Draw buildings
        ctx.fillStyle = '#4a7d7d';
        const buildings = [
            { x: -60, z: 30, w: 20, h: 15 },
            { x: 60, z: 30, w: 18, h: 14 },
            { x: -80, z: -40, w: 22, h: 17 },
            { x: 80, z: -40, w: 25, h: 20 },
            { x: 0, z: -80, w: 30, h: 12 },
        ];

        buildings.forEach((building) => {
            const screenX = canvas.width / 2 + building.x / 3;
            const screenY = canvas.height / 2 + building.z / 3;
            ctx.fillRect(screenX, screenY, building.w / 3, building.h / 3);
        });

        // Draw player position
        ctx.fillStyle = '#ff6b6b';
        const playerScreenX = canvas.width / 2 + playerPos.x / 3;
        const playerScreenY = canvas.height / 2 + playerPos.z / 3;
        ctx.beginPath();
        ctx.arc(playerScreenX, playerScreenY, 4, 0, Math.PI * 2);
        ctx.fill();

        // Draw direction indicator
        ctx.strokeStyle = '#ff6b6b';
        ctx.lineWidth = 2;
        const dirX = Math.sin(camera.rotation.y) * 8;
        const dirZ = Math.cos(camera.rotation.y) * 8;
        ctx.beginPath();
        ctx.moveTo(playerScreenX, playerScreenY);
        ctx.lineTo(playerScreenX + dirX, playerScreenY + dirZ);
        ctx.stroke();

        // Draw compass
        ctx.fillStyle = '#4a9eff';
        ctx.font = 'bold 10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('N', canvas.width / 2, 10);
    };
}

/**
 * Update minimap (called each frame)
 */
function updateMinimap(playerPos, scene, gameState) {
    if (gameState.updateMinimapView) {
        gameState.updateMinimapView(playerPos);
    }
}

/**
 * Setup popup/info display system
 */
function setupPopupSystem() {
    const popup = document.getElementById('info-popup');
    const closeBtn = document.querySelector('.popup-close');

    closeBtn.addEventListener('click', () => {
        popup.classList.add('hidden');
    });

    // Close popup when clicking outside
    document.addEventListener('click', (e) => {
        if (
            e.target !== popup &&
            !popup.contains(e.target) &&
            !e.target.classList.contains('interactive')
        ) {
            // Don't auto-close, only close with button
        }
    });
}

/**
 * Setup floor indicator
 */
function setupFloorIndicator(gameState) {
    // Floor indicator is updated by main.js when floor changes
}

/**
 * Show popup with building/location info
 */
export function showPopup(title, content, actions = []) {
    const popup = document.getElementById('info-popup');
    const titleEl = document.getElementById('popup-title');
    const contentEl = document.getElementById('popup-content');
    const actionsEl = document.getElementById('popup-actions');

    titleEl.textContent = title;
    contentEl.innerHTML = content;

    actionsEl.innerHTML = '';
    actions.forEach((action) => {
        const btn = document.createElement('button');
        btn.textContent = action.label;
        btn.onclick = action.callback;
        actionsEl.appendChild(btn);
    });

    popup.classList.remove('hidden');
}

/**
 * Hide popup
 */
export function hidePopup() {
    const popup = document.getElementById('info-popup');
    popup.classList.add('hidden');
}

/**
 * Show location/room info
 */
export function showLocationInfo(name, description, instructions = '') {
    const content = `
        <p><strong>${description}</strong></p>
        ${instructions ? `<p style="margin-top: 10px; font-size: 0.9em; opacity: 0.8;">${instructions}</p>` : ''}
    `;

    showPopup(name, content, [
        {
            label: 'Close',
            callback: hidePopup,
        },
    ]);
}
