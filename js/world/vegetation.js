/**
 * Vegetation - Trees, shrubs, and plants
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * Create vegetation (trees, shrubs) around campus
 */
export function createVegetation(scene, physicsWorld) {
    const vegetation = [];

    // Tree positions around campus
    const treePositions = [
        // Around main building
        [-90, 0, 20],
        [-90, 0, 40],
        [-90, 0, 60],
        [-90, 0, -20],
        
        // Around library
        [90, 0, 20],
        [90, 0, 40],
        [90, 0, 60],
        [90, 0, -20],
        
        // Left side
        [-120, 0, 0],
        [-130, 0, -40],
        [-110, 0, -80],
        [-60, 0, -100],
        
        // Right side
        [120, 0, 0],
        [130, 0, -40],
        [110, 0, -80],
        [60, 0, -100],
        
        // Center paths
        [0, 0, 60],
        [20, 0, 80],
        [-20, 0, 80],
        [30, 0, -60],
        [-30, 0, -60],
        
        // Entrance area
        [-10, 0, 120],
        [10, 0, 120],
        [0, 0, 110],
    ];

    treePositions.forEach((pos) => {
        const tree = createTree();
        tree.position.set(pos[0], pos[1], pos[2]);
        scene.add(tree);
        vegetation.push(tree);
    });

    // Create shrub clusters
    const shrubAreas = [
        [-70, 0, 80],
        [70, 0, 80],
        [-50, 0, -70],
        [50, 0, -70],
    ];

    shrubAreas.forEach((area) => {
        createShrubCluster(area, scene);
    });

    return vegetation;
}

/**
 * Create a single tree with more realistic appearance
 */
function createTree() {
    const group = new THREE.Group();

    // Trunk - more realistic bark material
    const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.75, 8, 12);
    const barkTexture = createBarkTexture();
    const trunkMaterial = new THREE.MeshStandardMaterial({
        map: barkTexture,
        color: 0x5c3d1f,
        roughness: 0.95,
        metalness: 0.0,
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.y = 4;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    // Multiple foliage volumes for more natural shape
    const foliageMaterialDark = new THREE.MeshStandardMaterial({
        color: 0x2d6b1f,
        roughness: 0.85,
    });
    
    const foliageMaterialLight = new THREE.MeshStandardMaterial({
        color: 0x3d8b2f,
        roughness: 0.8,
    });

    // Main foliage sphere
    const foliageSphereGeometry = new THREE.SphereGeometry(4, 10, 10);
    const foliageSphere1 = new THREE.Mesh(foliageSphereGeometry, foliageMaterialLight);
    foliageSphere1.position.y = 8;
    foliageSphere1.scale.set(1, 1.1, 1);
    foliageSphere1.castShadow = true;
    foliageSphere1.receiveShadow = true;
    group.add(foliageSphere1);

    // Secondary foliage sphere (for depth)
    const foliageSphere2 = new THREE.Mesh(foliageSphereGeometry, foliageMaterialDark);
    foliageSphere2.position.set(0.5, 7, 0.5);
    foliageSphere2.scale.set(0.8, 0.9, 0.8);
    foliageSphere2.castShadow = true;
    foliageSphere2.receiveShadow = true;
    group.add(foliageSphere2);

    // Top foliage accent (lighter color, lighter area)
    const foliageSphere3 = new THREE.Mesh(foliageSphereGeometry, foliageMaterialLight);
    foliageSphere3.position.set(-0.8, 9, -0.8);
    foliageSphere3.scale.set(0.6, 0.7, 0.6);
    foliageSphere3.castShadow = true;
    foliageSphere3.receiveShadow = true;
    group.add(foliageSphere3);

    return group;
}

/**
 * Create bark texture for tree trunks
 */
function createBarkTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Base brown color
    ctx.fillStyle = '#4a2811';
    ctx.fillRect(0, 0, 128, 256);

    // Add bark lines (vertical)
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
        const x = (i + Math.random() * 0.5) * 12;
        const startY = 0;
        let y = 0;
        
        ctx.beginPath();
        ctx.moveTo(x, startY);
        while (y < 256) {
            y += Math.random() * 20 + 10;
            const offsetX = Math.random() * 4 - 2;
            ctx.lineTo(x + offsetX, y);
        }
        ctx.stroke();
    }

    // Add texture variation (lighter areas)
    ctx.fillStyle = 'rgba(150, 100, 50, 0.2)';
    for (let i = 0; i < 300; i++) {
        const x = Math.random() * 128;
        const y = Math.random() * 256;
        const size = Math.random() * 3 + 0.5;
        ctx.fillRect(x, y, size, size);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.repeat.set(1, 3);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    
    return texture;
}

/**
 * Create a cluster of shrubs
 */
function createShrubCluster(centerPos, scene) {
    const shrubCount = 5;
    const shrubSpread = 8;

    for (let i = 0; i < shrubCount; i++) {
        const offsetX = (Math.random() - 0.5) * shrubSpread;
        const offsetZ = (Math.random() - 0.5) * shrubSpread;
        
        const shrub = createShrub();
        shrub.position.set(
            centerPos[0] + offsetX,
            centerPos[1],
            centerPos[2] + offsetZ
        );
        scene.add(shrub);
    }
}

/**
 * Create a single shrub
 */
function createShrub() {
    const group = new THREE.Group();

    const shrubGeometry = new THREE.SphereGeometry(1.5, 6, 6);
    const shrubMaterial = new THREE.MeshStandardMaterial({
        color: 0x3a7d3a,
        roughness: 0.8,
    });

    const shrub = new THREE.Mesh(shrubGeometry, shrubMaterial);
    shrub.castShadow = true;
    shrub.receiveShadow = true;
    group.add(shrub);

    return group;
}

/**
 * Create animated clouds
 */
export function createClouds(scene) {
    const cloudCount = 8;

    for (let i = 0; i < cloudCount; i++) {
        const cloud = createCloud();
        cloud.position.set(
            (Math.random() - 0.5) * 800,
            Math.random() * 200 + 200,
            (Math.random() - 0.5) * 800
        );
        cloud.userData.speed = Math.random() * 5 + 5;
        cloud.userData.startX = cloud.position.x;
        scene.add(cloud);
    }
}

/**
 * Create a single cloud
 */
function createCloud() {
    const group = new THREE.Group();

    const cloudMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
    });

    // Create cloud from spheres
    const sphereGeometry = new THREE.SphereGeometry(2, 8, 8);
    const spheres = [
        { pos: [-4, 0, 0], scale: 1 },
        { pos: [0, 0, 0], scale: 1.2 },
        { pos: [4, 0, 0], scale: 1 },
    ];

    spheres.forEach((sphere) => {
        const mesh = new THREE.Mesh(sphereGeometry, cloudMaterial);
        mesh.position.set(sphere.pos[0], sphere.pos[1], sphere.pos[2]);
        mesh.scale.set(sphere.scale, sphere.scale * 0.6, sphere.scale);
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        group.add(mesh);
    });

    return group;
}
