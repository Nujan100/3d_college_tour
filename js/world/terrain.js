/**
 * Terrain Generator - Creates ground and terrain
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * Create the ground plane
 */
export function createGround(scene) {
    // Main ground plane
    const groundGeometry = new THREE.PlaneGeometry(600, 600);
    
    // Create a textured ground using canvas
    const groundTexture = createGroundTexture();
    
    const groundMaterial = new THREE.MeshStandardMaterial({
        map: groundTexture,
        roughness: 0.8,
        metalness: 0.1,
    });
    
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.userData.isGround = true;
    
    scene.add(ground);

    // Add a boundary wall (invisible collision barrier)
    const boundaryGeometry = new THREE.BoxGeometry(600, 50, 600);
    const boundaryMaterial = new THREE.MeshBasicMaterial({
        visible: false,
    });
    const boundary = new THREE.Mesh(boundaryGeometry, boundaryMaterial);
    boundary.position.y = -25;
    scene.add(boundary);
}

/**
 * Create realistic ground texture using canvas with detailed grass pattern
 */
function createGroundTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base grass green color with more natural tone
    ctx.fillStyle = '#4a7c4e';
    ctx.fillRect(0, 0, 512, 512);

    // Add lighter grass patches (more natural variation)
    ctx.fillStyle = 'rgba(80, 120, 60, 0.5)';
    for (let i = 0; i < 1200; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const size = Math.random() * 6 + 0.5;
        ctx.fillRect(x, y, size, size);
    }

    // Add darker soil/shadow patches
    ctx.fillStyle = 'rgba(35, 60, 30, 0.6)';
    for (let i = 0; i < 300; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const width = Math.random() * 50 + 20;
        const height = Math.random() * 50 + 20;
        ctx.fillRect(x, y, width, height);
    }

    // Add fine grass texture detail
    ctx.fillStyle = 'rgba(60, 100, 50, 0.3)';
    for (let i = 0; i < 3000; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const size = Math.random() * 1.5;
        ctx.fillRect(x, y, size, size);
    }

    // Add random small spots (dirt/worn areas)
    ctx.fillStyle = 'rgba(100, 90, 70, 0.4)';
    for (let i = 0; i < 100; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const radius = Math.random() * 15 + 5;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.repeat.set(8, 8);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.magFilter = THREE.LinearFilter;
    
    return texture;
}

/**
 * Create terrain elevation
 */
export function createTerrainElevation(scene) {
    // Create hills using a heightfield
    const geometry = new THREE.PlaneGeometry(400, 400, 50, 50);
    const positions = geometry.attributes.position;

    for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const z = positions.getZ(i);
        
        // Use perlin-like noise (simple sine/cosine combination)
        const height = Math.sin(x * 0.01) * Math.cos(z * 0.01) * 3;
        positions.setZ(i, height);
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();

    const material = new THREE.MeshStandardMaterial({
        color: 0x2d5016,
        roughness: 0.8,
    });

    const terrain = new THREE.Mesh(geometry, material);
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.y = -1;
    terrain.castShadow = true;
    terrain.receiveShadow = true;

    scene.add(terrain);
}

/**
 * Create realistic concrete paths/walkways with proper materials
 */
export function createPath(startPos, endPos, width = 2) {
    const direction = endPos.clone().sub(startPos);
    const length = direction.length();
    direction.normalize();

    const group = new THREE.Group();

    // Main path/concrete surface
    const pathGeometry = new THREE.BoxGeometry(width, 0.08, length);
    
    // Create a textured concrete material
    const concreteTexture = createConcreteTexture();
    const pathMaterial = new THREE.MeshStandardMaterial({
        map: concreteTexture,
        color: 0xb0b0b0,
        roughness: 0.7,
        metalness: 0.0,
    });

    const path = new THREE.Mesh(pathGeometry, pathMaterial);
    path.castShadow = true;
    path.receiveShadow = true;
    group.add(path);

    // Add subtle wear edges
    const edgeGeometry = new THREE.BoxGeometry(width + 0.3, 0.01, length);
    const edgeMaterial = new THREE.MeshStandardMaterial({
        color: 0x808080,
        roughness: 0.8,
        metalness: 0.0,
    });

    const edge = new THREE.Mesh(edgeGeometry, edgeMaterial);
    edge.position.y = -0.04;
    edge.receiveShadow = true;
    group.add(edge);

    // Position at midpoint
    const midPoint = startPos.clone().add(endPos).multiplyScalar(0.5);
    group.position.copy(midPoint);
    group.position.y = 0.05;

    // Rotate to face direction
    const angle = Math.atan2(direction.x, direction.z);
    group.rotation.y = angle;

    return group;
}

/**
 * Create concrete texture with cracks and weathering
 */
function createConcreteTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Base concrete color
    ctx.fillStyle = '#a8a8a8';
    ctx.fillRect(0, 0, 256, 256);

    // Add lighter areas (weathering)
    ctx.fillStyle = 'rgba(200, 200, 200, 0.3)';
    for (let i = 0; i < 400; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const size = Math.random() * 20 + 5;
        ctx.fillRect(x, y, size, size);
    }

    // Add darker spots (dirt/stains)
    ctx.fillStyle = 'rgba(60, 60, 60, 0.4)';
    for (let i = 0; i < 200; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const radius = Math.random() * 8 + 2;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    // Add edge wear
    ctx.fillStyle = 'rgba(70, 70, 70, 0.5)';
    ctx.fillRect(0, 0, 256, 8);
    ctx.fillRect(0, 248, 256, 8);

    const texture = new THREE.CanvasTexture(canvas);
    texture.repeat.set(2, 4);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    
    return texture;
}
