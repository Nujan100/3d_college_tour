/**
 * Buildings Generator - Creates campus buildings with multiple floors
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createPath } from './terrain.js';
import { addCollider } from '../core/physics.js';

/**
 * Create all campus buildings
 */
export function createBuildings(scene, physicsWorld) {
    const buildings = [];

    // Main Academic Building (center-left)
    const mainBuilding = createMainBuilding([-60, 0, 30]);
    scene.add(mainBuilding.mesh);
    buildings.push({
        mesh: mainBuilding.mesh,
        name: 'Main Academic Building',
        position: [-60, 0, 30],
        floors: mainBuilding.floors,
        switchFloor: mainBuilding.switchFloor,
        onInteract: mainBuilding.onInteract,
    });

    // Library Building (center-right)
    const libraryBuilding = createLibraryBuilding([60, 0, 30]);
    scene.add(libraryBuilding.mesh);
    buildings.push({
        mesh: libraryBuilding.mesh,
        name: 'Central Library',
        position: [60, 0, 30],
        floors: libraryBuilding.floors,
        switchFloor: libraryBuilding.switchFloor,
        onInteract: libraryBuilding.onInteract,
    });

    // Science Building (left side)
    const scienceBuilding = createScienceBuilding([-80, 0, -40]);
    scene.add(scienceBuilding.mesh);
    buildings.push({
        mesh: scienceBuilding.mesh,
        name: 'Science & Research Center',
        position: [-80, 0, -40],
        floors: scienceBuilding.floors,
        switchFloor: scienceBuilding.switchFloor,
        onInteract: scienceBuilding.onInteract,
    });

    // Engineering Building (right side)
    const engineeringBuilding = createEngineeringBuilding([80, 0, -40]);
    scene.add(engineeringBuilding.mesh);
    buildings.push({
        mesh: engineeringBuilding.mesh,
        name: 'Engineering Center',
        position: [80, 0, -40],
        floors: engineeringBuilding.floors,
        switchFloor: engineeringBuilding.switchFloor,
        onInteract: engineeringBuilding.onInteract,
    });

    // Student Center (back)
    const studentCenter = createStudentCenter([0, 0, -80]);
    scene.add(studentCenter.mesh);
    buildings.push({
        mesh: studentCenter.mesh,
        name: 'Student Center',
        position: [0, 0, -80],
        floors: studentCenter.floors,
        switchFloor: studentCenter.switchFloor,
        onInteract: studentCenter.onInteract,
    });

    // Create paths connecting buildings
    const path1 = createPath(new THREE.Vector3(-60, 0.1, 30), new THREE.Vector3(60, 0.1, 30), 3);
    scene.add(path1);
    
    const path2 = createPath(new THREE.Vector3(0, 0.1, 30), new THREE.Vector3(0, 0.1, -80), 3);
    scene.add(path2);
    
    const path3 = createPath(new THREE.Vector3(-60, 0.1, 30), new THREE.Vector3(-80, 0.1, -40), 2);
    scene.add(path3);
    
    const path4 = createPath(new THREE.Vector3(60, 0.1, 30), new THREE.Vector3(80, 0.1, -40), 2);
    scene.add(path4);

    // Add colliders for buildings
    buildings.forEach((building) => {
        // Create simple box colliders for each building
        const collider = {
            position: new THREE.Vector3(...building.position),
            scale: { x: 20, y: 10, z: 15 }
        };
        physicsWorld.colliders.push(collider);
    });

    return buildings;
}

/**
 * Create Main Academic Building - 3 floors
 */
function createMainBuilding(position) {
    const group = new THREE.Group();
    const floors = [];

    // Building dimensions
    const width = 40;
    const depth = 30;
    const floorHeight = 4;

    // Create 3 floors
    for (let floor = 0; floor < 3; floor++) {
        const floorMesh = createBuildingFloor(
            width,
            depth,
            floorHeight,
            0x8B4513,
            floor + 1
        );
        floorMesh.position.y = floor * floorHeight;
        floorMesh.userData.floor = floor + 1;
        floorMesh.userData.building = 'main';
        group.add(floorMesh);
        floors.push(floorMesh);
    }

    group.position.set(...position);

    // Create exterior information
    const infoLabel = createBuildingLabel('MAIN BUILDING');
    infoLabel.position.y = 12.5;
    infoLabel.position.z = -16;
    group.add(infoLabel);

    // Add shadow casting
    group.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    return {
        mesh: group,
        floors: floors,
        switchFloor: function (floorNumber) {
            floors.forEach((floor, index) => {
                floor.visible = index + 1 === floorNumber;
            });
        },
        onInteract: function (gameState) {
            console.log('Interacting with Main Building');
            showBuildingInfo('Main Academic Building', [
                'Lecture halls',
                'Faculty offices',
                'Conference rooms',
                'Classrooms',
            ]);
        },
    };
}

/**
 * Create Library Building - 4 floors
 */
function createLibraryBuilding(position) {
    const group = new THREE.Group();
    const floors = [];

    const width = 35;
    const depth = 28;
    const floorHeight = 3.5;

    for (let floor = 0; floor < 4; floor++) {
        const floorMesh = createBuildingFloor(
            width,
            depth,
            floorHeight,
            0x4a4a4a,
            floor + 1
        );
        floorMesh.position.y = floor * floorHeight;
        floorMesh.userData.floor = floor + 1;
        floorMesh.userData.building = 'library';
        group.add(floorMesh);
        floors.push(floorMesh);
    }

    group.position.set(...position);

    const infoLabel = createBuildingLabel('LIBRARY');
    infoLabel.position.y = 14;
    infoLabel.position.z = -15;
    group.add(infoLabel);

    group.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    return {
        mesh: group,
        floors: floors,
        switchFloor: function (floorNumber) {
            floors.forEach((floor, index) => {
                floor.visible = index + 1 === floorNumber;
            });
        },
        onInteract: function (gameState) {
            showBuildingInfo('Central Library', [
                'Research databases',
                'Reading halls',
                'Computer labs',
                'Study areas',
                'Archive collections',
            ]);
        },
    };
}

/**
 * Create Science Building
 */
function createScienceBuilding(position) {
    const group = new THREE.Group();
    const floors = [];

    const width = 45;
    const depth = 35;
    const floorHeight = 4.5;

    for (let floor = 0; floor < 3; floor++) {
        const floorMesh = createBuildingFloor(
            width,
            depth,
            floorHeight,
            0x2d5016,
            floor + 1
        );
        floorMesh.position.y = floor * floorHeight;
        floorMesh.userData.floor = floor + 1;
        floorMesh.userData.building = 'science';
        group.add(floorMesh);
        floors.push(floorMesh);
    }

    group.position.set(...position);

    const infoLabel = createBuildingLabel('SCIENCE');
    infoLabel.position.y = 13.5;
    infoLabel.position.z = -20;
    group.add(infoLabel);

    group.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    return {
        mesh: group,
        floors: floors,
        switchFloor: function (floorNumber) {
            floors.forEach((floor, index) => {
                floor.visible = index + 1 === floorNumber;
            });
        },
        onInteract: function (gameState) {
            showBuildingInfo('Science & Research Center', [
                'Physics labs',
                'Chemistry labs',
                'Biology research',
                'Medical facilities',
                'Research offices',
            ]);
        },
    };
}

/**
 * Create Engineering Building
 */
function createEngineeringBuilding(position) {
    const group = new THREE.Group();
    const floors = [];

    const width = 50;
    const depth = 40;
    const floorHeight = 4;

    for (let floor = 0; floor < 4; floor++) {
        const floorMesh = createBuildingFloor(
            width,
            depth,
            floorHeight,
            0x666666,
            floor + 1
        );
        floorMesh.position.y = floor * floorHeight;
        floorMesh.userData.floor = floor + 1;
        floorMesh.userData.building = 'engineering';
        group.add(floorMesh);
        floors.push(floorMesh);
    }

    group.position.set(...position);

    const infoLabel = createBuildingLabel('ENGINEERING');
    infoLabel.position.y = 16;
    infoLabel.position.z = -22;
    group.add(infoLabel);

    group.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    return {
        mesh: group,
        floors: floors,
        switchFloor: function (floorNumber) {
            floors.forEach((floor, index) => {
                floor.visible = index + 1 === floorNumber;
            });
        },
        onInteract: function (gameState) {
            showBuildingInfo('Engineering Center', [
                'CAD labs',
                'Manufacturing lab',
                'Robotics center',
                'Design studios',
                'Project workspaces',
            ]);
        },
    };
}

/**
 * Create Student Center
 */
function createStudentCenter(position) {
    const group = new THREE.Group();
    const floors = [];

    const width = 60;
    const depth = 25;
    const floorHeight = 3.5;

    for (let floor = 0; floor < 2; floor++) {
        const floorMesh = createBuildingFloor(
            width,
            depth,
            floorHeight,
            0xcd853f,
            floor + 1
        );
        floorMesh.position.y = floor * floorHeight;
        floorMesh.userData.floor = floor + 1;
        floorMesh.userData.building = 'student';
        group.add(floorMesh);
        floors.push(floorMesh);
    }

    group.position.set(...position);

    const infoLabel = createBuildingLabel('STUDENT CENTER');
    infoLabel.position.y = 7;
    infoLabel.position.z = -15;
    group.add(infoLabel);

    group.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    return {
        mesh: group,
        floors: floors,
        switchFloor: function (floorNumber) {
            floors.forEach((floor, index) => {
                floor.visible = index + 1 === floorNumber;
            });
        },
        onInteract: function (gameState) {
            showBuildingInfo('Student Center', [
                'Cafeteria',
                'Student lounges',
                'Game room',
                'Event space',
                'Information desk',
            ]);
        },
    };
}

/**
 * Create a building floor with realistic walls and architectural details
 */
function createBuildingFloor(width, depth, height, color, floorNumber) {
    const group = new THREE.Group();

    // Create realistic floor material
    const floorGeometry = new THREE.BoxGeometry(width, 0.2, depth);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: floorNumber === 1 ? 0xa0a0a0 : 0xb8b8b8,
        roughness: 0.6,
        metalness: 0.1,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.position.y = height / 2;
    floor.receiveShadow = true;
    floor.castShadow = true;
    group.add(floor);

    // Create realistic exterior wall materials based on color
    let wallMaterial;
    if (color === 0x8B4513) {
        // Brick red building
        wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xa0522d,
            roughness: 0.85,
            metalness: 0.0,
        });
    } else if (color === 0x4a4a4a) {
        // Dark concrete/stone
        wallMaterial = new THREE.MeshStandardMaterial({
            color: 0x5a5a5a,
            roughness: 0.9,
            metalness: 0.05,
        });
    } else if (color === 0x2d5016) {
        // Green-tinted stone
        wallMaterial = new THREE.MeshStandardMaterial({
            color: 0x3d6018,
            roughness: 0.85,
            metalness: 0.0,
        });
    } else if (color === 0x666666) {
        // Light gray concrete
        wallMaterial = new THREE.MeshStandardMaterial({
            color: 0x757575,
            roughness: 0.8,
            metalness: 0.1,
        });
    } else if (color === 0xcd853f) {
        // Tan/sand colored building
        wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xd4a574,
            roughness: 0.8,
            metalness: 0.0,
        });
    } else {
        wallMaterial = new THREE.MeshStandardMaterial({
            color: color,
            roughness: 0.8,
            metalness: 0.05,
        });
    }

    // Front wall with better proportions
    const frontWallGeom = new THREE.BoxGeometry(width, height, 0.4);
    const frontWall = new THREE.Mesh(frontWallGeom, wallMaterial);
    frontWall.position.set(0, height / 2, depth / 2 + 0.2);
    frontWall.castShadow = true;
    frontWall.receiveShadow = true;
    group.add(frontWall);

    // Back wall
    const backWall = new THREE.Mesh(frontWallGeom, wallMaterial);
    backWall.position.set(0, height / 2, -depth / 2 - 0.2);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    group.add(backWall);

    // Side walls - thicker for realism
    const sideWallGeom = new THREE.BoxGeometry(0.4, height, depth + 0.5);
    const sideWall1 = new THREE.Mesh(sideWallGeom, wallMaterial);
    sideWall1.position.set(-width / 2 - 0.2, height / 2, 0);
    sideWall1.castShadow = true;
    sideWall1.receiveShadow = true;
    group.add(sideWall1);

    const sideWall2 = new THREE.Mesh(sideWallGeom, wallMaterial);
    sideWall2.position.set(width / 2 + 0.2, height / 2, 0);
    sideWall2.castShadow = true;
    sideWall2.receiveShadow = true;
    group.add(sideWall2);

    // Add realistic windows with frame
    addWindowsToFloor(group, width, height, depth);

    // Add internal walls (rooms)
    addRoomDividers(group, width, height, depth);
    
    // Add roof overhang (architectural detail)
    const roofOvang = new THREE.BoxGeometry(width + 2, 0.3, depth + 2);
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0x333333,
        roughness: 0.7,
        metalness: 0.1,
    });
    const roof = new THREE.Mesh(roofOvang, roofMaterial);
    roof.position.y = height + 0.15;
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);

    return group;
}

/**
 * Add realistic windows to building floor with frames and glass
 */
function addWindowsToFloor(group, width, height, depth) {
    // Window frame material (aluminum/steel)
    const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0x404040,
        metalness: 0.8,
        roughness: 0.3,
    });

    // Window glass material (reflective, slightly tinted)
    const glassMaterial = new THREE.MeshStandardMaterial({
        color: 0x6699cc,
        metalness: 0.3,
        roughness: 0.1,
        transparent: true,
        opacity: 0.7,
    });

    // Add windows across front facade
    const windowWidth = 1.8;
    const windowHeight = 1.5;
    const windowSpacing = 5.5;
    const windowCount = Math.floor(width / windowSpacing);
    
    for (let i = 0; i < windowCount; i++) {
        const xPos = -width / 2 + 2.5 + i * windowSpacing;
        const yPos = height / 2 + 0.5;
        const zPos = depth / 2 + 0.3;

        // Window frame (outer border)
        const frameGeom = new THREE.BoxGeometry(windowWidth + 0.15, windowHeight + 0.15, 0.1);
        const frame = new THREE.Mesh(frameGeom, frameMaterial);
        frame.position.set(xPos, yPos, zPos);
        frame.castShadow = true;
        frame.receiveShadow = true;
        group.add(frame);

        // Window glass
        const glassGeom = new THREE.BoxGeometry(windowWidth, windowHeight, 0.08);
        const glass = new THREE.Mesh(glassGeom, glassMaterial);
        glass.position.set(xPos, yPos, zPos + 0.05);
        glass.receiveShadow = true;
        group.add(glass);
    }

    // Add back wall windows (fewer, smaller)
    const backWindowCount = Math.max(1, Math.floor(windowCount * 0.6));
    for (let i = 0; i < backWindowCount; i++) {
        const xPos = -width / 2 + 5 + i * windowSpacing;
        const yPos = height / 2 + 0.5;
        const zPos = -depth / 2 - 0.3;

        const smallWindowGeom = new THREE.BoxGeometry(1.2, 1.0, 0.1);
        const frame = new THREE.Mesh(smallWindowGeom, frameMaterial);
        frame.position.set(xPos, yPos, zPos);
        frame.castShadow = true;
        frame.receiveShadow = true;
        group.add(frame);

        const glass = new THREE.Mesh(
            new THREE.BoxGeometry(1.05, 0.85, 0.08),
            glassMaterial
        );
        glass.position.set(xPos, yPos, zPos - 0.05);
        glass.receiveShadow = true;
        group.add(glass);
    }
}

/**
 * Add internal room dividers
 */
function addRoomDividers(group, width, height, depth) {
    const dividerMaterial = new THREE.MeshStandardMaterial({
        color: 0xaaaaaa,
        roughness: 0.8,
    });

    // Horizontal divider
    const hDividerGeom = new THREE.BoxGeometry(width - 1, 0.2, 0.3);
    const hDivider = new THREE.Mesh(hDividerGeom, dividerMaterial);
    hDivider.position.set(0, height / 2 + 0.1, 0);
    hDivider.receiveShadow = true;
    group.add(hDivider);

    // Vertical dividers
    const vDividerGeom = new THREE.BoxGeometry(0.3, 0.2, depth - 2);
    const vDivider1 = new THREE.Mesh(vDividerGeom, dividerMaterial);
    vDivider1.position.set(-width / 4, height / 2 + 0.1, 0);
    vDivider1.receiveShadow = true;
    group.add(vDivider1);

    const vDivider2 = new THREE.Mesh(vDividerGeom, dividerMaterial);
    vDivider2.position.set(width / 4, height / 2 + 0.1, 0);
    vDivider2.receiveShadow = true;
    group.add(vDivider2);
}

/**
 * Create building label/sign
 */
function createBuildingLabel(text) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#222222';
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 128);

    const texture = new THREE.CanvasTexture(canvas);
    const geometry = new THREE.PlaneGeometry(2, 1);
    const material = new THREE.MeshStandardMaterial({ map: texture });
    const sign = new THREE.Mesh(geometry, material);
    sign.castShadow = true;

    return sign;
}

/**
 * Show building info popup
 */
function showBuildingInfo(buildingName, features) {
    const popup = document.getElementById('info-popup');
    const title = document.getElementById('popup-title');
    const content = document.getElementById('popup-content');
    const actions = document.getElementById('popup-actions');

    title.textContent = buildingName;
    content.innerHTML = '<strong>Facilities:</strong><br>' + features.join('<br>');
    
    actions.innerHTML = '';
    const button = document.createElement('button');
    button.textContent = 'Enter Building';
    button.onclick = () => {
        console.log('Entered', buildingName);
        popup.classList.add('hidden');
    };
    actions.appendChild(button);

    popup.classList.remove('hidden');
}
