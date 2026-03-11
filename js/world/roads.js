/**
 * Roads - Campus roads and walkways
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * Create campus roads and paths
 */
export function createRoads(scene, physicsWorld) {
    // Main horizontal road
    const mainRoad = createRoad(
        new THREE.Vector3(-200, 0, 30),
        new THREE.Vector3(200, 0, 30),
        6,
        0x444444
    );
    scene.add(mainRoad);

    // Main vertical road
    const verticalRoad = createRoad(
        new THREE.Vector3(0, 0, 120),
        new THREE.Vector3(0, 0, -100),
        5,
        0x444444
    );
    scene.add(verticalRoad);

    // Side roads
    const sideRoad1 = createRoad(
        new THREE.Vector3(-150, 0, -40),
        new THREE.Vector3(-30, 0, -40),
        3.5,
        0x555555
    );
    scene.add(sideRoad1);

    const sideRoad2 = createRoad(
        new THREE.Vector3(30, 0, -40),
        new THREE.Vector3(150, 0, -40),
        3.5,
        0x555555
    );
    scene.add(sideRoad2);

    // Create parking lot
    createParkingLot(scene, [0, 0, -120]);

    // Create courtyard
    createCourtyard(scene, [0, 0.05, 0]);
}

/**
 * Create a realistic road with texturing and markings
 */
function createRoad(startPos, endPos, width, color) {
    const direction = endPos.clone().sub(startPos);
    const length = direction.length();
    direction.normalize();

    const group = new THREE.Group();

    // Create asphalt texture
    const asphaltTexture = createAsphaltTexture();
    const roadGeometry = new THREE.BoxGeometry(width, 0.12, length);
    const roadMaterial = new THREE.MeshStandardMaterial({
        map: asphaltTexture,
        color: 0x3a3a3a,
        roughness: 0.95,
        metalness: 0.0,
    });

    const road = new THREE.Mesh(roadGeometry, roadMaterial);
    road.castShadow = true;
    road.receiveShadow = true;
    group.add(road);

    // Add road markings
    const markingTexture = createRoadMarkingsTexture(width > 4);
    const markingGeometry = new THREE.BoxGeometry(width * 0.95, 0.01, length);
    const markingMaterial = new THREE.MeshStandardMaterial({
        map: markingTexture,
        color: 0xffff00,
        emissive: 0xffff00,
        emissiveIntensity: 0.1,
    });
    const markings = new THREE.Mesh(markingGeometry, markingMaterial);
    markings.position.y = 0.06;
    markings.receiveShadow = true;
    group.add(markings);

    const midPoint = startPos.clone().add(endPos).multiplyScalar(0.5);
    group.position.copy(midPoint);
    group.position.y = 0.06;

    const angle = Math.atan2(direction.x, direction.z);
    group.rotation.y = angle;

    return group;
}

/**
 * Create realistic asphalt texture
 */
function createAsphaltTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Base dark asphalt color
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(0, 0, 256, 512);

    // Add small stone aggregate texture
    ctx.fillStyle = 'rgba(100, 100, 100, 0.3)';
    for (let i = 0; i < 2000; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 512;
        const size = Math.random() * 1.5 + 0.3;
        ctx.fillRect(x, y, size, size);
    }

    // Add some cracks and wear
    ctx.strokeStyle = 'rgba(60, 60, 60, 0.4)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i < 20; i++) {
        const startX = Math.random() * 256;
        const startY = Math.random() * 512;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        
        for (let j = 0; j < 20; j++) {
            const x = startX + Math.random() * 30 - 15;
            const y = startY + Math.random() * 40 + j * 10;
            ctx.lineTo(x % 256, y);
        }
        ctx.stroke();
    }

    // Add lighter wear areas
    ctx.fillStyle = 'rgba(150, 150, 150, 0.15)';
    for (let i = 0; i < 100; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 512;
        const width = Math.random() * 40 + 20;
        const height = Math.random() * 60 + 30;
        ctx.fillRect(x, y, width, height);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.repeat.set(1, 2);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    
    return texture;
}

/**
 * Create road marking texture
 */
function createRoadMarkingsTexture(isMainRoad) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Transparent base
    ctx.clearRect(0, 0, 256, 1024);

    if (isMainRoad) {
        // Solid center line for main roads
        ctx.fillStyle = '#ffff00';
        ctx.fillRect(115, 0, 26, 1024);
    } else {
        // Dashed lines for secondary roads
        ctx.fillStyle = '#ffffff';
        for (let y = 0; y < 1024; y += 60) {
            ctx.fillRect(115, y, 26, 30);
        }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.repeat.set(1, 1);
    
    return texture;
}

/**
 * Create parking lot
 */
function createParkingLot(scene, position) {
    const group = new THREE.Group();

    // Parking lot surface
    const lotGeometry = new THREE.BoxGeometry(80, 0.05, 50);
    const lotMaterial = new THREE.MeshStandardMaterial({
        color: 0x666666,
        roughness: 0.8,
    });
    const lot = new THREE.Mesh(lotGeometry, lotMaterial);
    lot.position.y = 0.025;
    lot.receiveShadow = true;
    group.add(lot);

    // Create parking spaces
    const spaceWidth = 3;
    const spaceDepth = 6;
    const spacesPerRow = 12;
    const rows = 3;
    const startX = -38;
    const startZ = -20;

    for (let row = 0; row < rows; row++) {
        for (let space = 0; space < spacesPerRow; space++) {
            const x = startX + space * spaceWidth + spaceWidth / 2;
            const z = startZ + row * spaceDepth + spaceDepth / 2;

            // Park space outline
            const outlineGeometry = new THREE.BoxGeometry(spaceWidth - 0.1, 0.02, spaceDepth - 0.1);
            const outlineMaterial = new THREE.MeshStandardMaterial({
                color: 0xffff00,
            });
            const outline = new THREE.Mesh(outlineGeometry, outlineMaterial);
            outline.position.set(x, 0.03, z);
            group.add(outline);
        }
    }

    // Parking lot exit sign
    const signGeometry = new THREE.BoxGeometry(1, 0.3, 0.05);
    const signMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const sign = new THREE.Mesh(signGeometry, signMaterial);
    sign.position.set(40, 1, -15);
    group.add(sign);

    group.position.set(...position);
    scene.add(group);
}

/**
 * Create central courtyard area
 */
function createCourtyard(scene, position) {
    const group = new THREE.Group();

    // Courtyard base (decorative)
    const courtyardGeometry = new THREE.BoxGeometry(100, 0.05, 100);
    const courtyardMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.7,
    });
    const courtyard = new THREE.Mesh(courtyardGeometry, courtyardMaterial);
    courtyard.position.y = 0.025;
    courtyard.receiveShadow = true;
    group.add(courtyard);

    // Decorative fountain in center
    const fountainBase = new THREE.Mesh(
        new THREE.CylinderGeometry(3, 4, 0.3, 16),
        new THREE.MeshStandardMaterial({ color: 0xcccccc })
    );
    fountainBase.position.y = 0.15;
    fountainBase.castShadow = true;
    fountainBase.receiveShadow = true;
    group.add(fountainBase);

    const fountainbowl = new THREE.Mesh(
        new THREE.CylinderGeometry(2.5, 2.8, 0.5, 16),
        new THREE.MeshStandardMaterial({
            color: 0xaaaaaa,
            metalness: 0.3,
        })
    );
    fountainbowl.position.y = 0.5;
    fountainbowl.castShadow = true;
    fountainbowl.receiveShadow = true;
    group.add(fountainbowl);

    // Fountain center column
    const fountainColumn = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.6, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    fountainColumn.position.y = 1.2;
    fountainColumn.receiveShadow = true;
    group.add(fountainColumn);

    // Water light effect
    const waterLight = new THREE.PointLight(0x4da6ff, 0.5, 30);
    waterLight.position.set(0, 1, 0);
    group.add(waterLight);

    group.position.set(...position);
    scene.add(group);
}
