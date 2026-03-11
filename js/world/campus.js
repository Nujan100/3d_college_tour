/**
 * Campus Builder - Main campus environment creator
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { createGround } from './terrain.js';
import { createBuildings } from './buildings.js';
import { createVegetation } from './vegetation.js';
import { createRoads } from './roads.js';
import { addCollider } from '../core/physics.js';

export function createCampus(scene, physicsWorld) {
    const campus = {
        scene: scene,
        buildings: [],
        trees: [],
        colliders: [],
        interactiveObjects: [],
        currentFloor: 1,
        currentBuilding: null,
    };

    // Track physics colliders in initial world setup if not provided
    if (!physicsWorld) {
        physicsWorld = {
            colliders: [],
        };
    }

    // Create ground
    createGround(scene);

    // Create roads and paths
    createRoads(scene, physicsWorld);

    // Create buildings with floors and rooms
    const buildings = createBuildings(scene, physicsWorld);
    campus.buildings = buildings;

    // Create vegetation (trees, shrubs)
    const vegetation = createVegetation(scene, physicsWorld);
    campus.trees = vegetation;

    // Create campus details
    createCampusDetails(scene, physicsWorld);

    // Collect interactive objects
    campus.buildings.forEach((building) => {
        if (building.mesh) {
            building.mesh.userData.interactive = true;
            building.mesh.userData.building = building;
            campus.interactiveObjects.push(building.mesh);
        }
    });

    // Add update method
    campus.update = function (deltaTime) {
        // Update animated elements
        vegetation.forEach((tree) => {
            if (tree.update) tree.update(deltaTime);
        });
    };

    // Add floor switching method
    campus.switchFloor = function (floor) {
        campus.currentFloor = floor;
        if (campus.currentBuilding && campus.currentBuilding.switchFloor) {
            campus.currentBuilding.switchFloor(floor);
        }
    };

    // Get interactive objects for raycasting
    campus.getInteractiveObjects = function () {
        return campus.interactiveObjects;
    };

    return campus;
}

/**
 * Create campus details like benches, lamps, signs
 */
function createCampusDetails(scene, physicsWorld) {
    // Create lamp posts
    createLampPosts(scene, physicsWorld);

    // Create benches
    createBenches(scene, physicsWorld);

    // Create signs
    createSigns(scene);
}

/**
 * Create decorative lamp posts around campus
 */
function createLampPosts(scene, physicsWorld) {
    const lampPositions = [
        [-80, 0, 80],
        [80, 0, 80],
        [-80, 0, -80],
        [80, 0, -80],
        [0, 0, 120],
        [-60, 0, 0],
        [60, 0, 0],
    ];

    lampPositions.forEach((pos) => {
        const lampPost = createLampPost();
        lampPost.position.set(pos[0], pos[1], pos[2]);
        scene.add(lampPost);
    });
}

/**
 * Create a single lamp post
 */
function createLampPost() {
    const group = new THREE.Group();

    // Pole
    const poleGeometry = new THREE.CylinderGeometry(0.1, 0.15, 8, 8);
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const pole = new THREE.Mesh(poleGeometry, poleMaterial);
    pole.position.y = 4;
    pole.castShadow = true;
    pole.receiveShadow = true;
    group.add(pole);

    // Light fixture
    const fixtureGeometry = new THREE.BoxGeometry(0.3, 0.2, 0.3);
    const fixtureMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const fixture = new THREE.Mesh(fixtureGeometry, fixtureMaterial);
    fixture.position.set(0, 7.8, 0);
    fixture.castShadow = true;
    fixture.receiveShadow = true;
    group.add(fixture);

    // Light glow
    const glowLight = new THREE.PointLight(0xffff99, 1, 50);
    glowLight.position.set(0, 7.5, 0);
    glowLight.castShadow = true;
    group.add(glowLight);

    return group;
}

/**
 * Create benches
 */
function createBenches(scene, physicsWorld) {
    const benchPositions = [
        [-40, 0, 40],
        [40, 0, 40],
        [-50, 0, -50],
        [50, 0, -50],
        [0, 0, 80],
    ];

    benchPositions.forEach((pos) => {
        const bench = createBench();
        bench.position.set(pos[0], pos[1], pos[2]);
        bench.rotation.y = Math.random() * Math.PI;
        scene.add(bench);
    });
}

/**
 * Create a single bench
 */
function createBench() {
    const group = new THREE.Group();

    // Seat
    const seatGeometry = new THREE.BoxGeometry(1.5, 0.1, 0.6);
    const seatMaterial = new THREE.MeshStandardMaterial({ color: 0x8B4513 });
    const seat = new THREE.Mesh(seatGeometry, seatMaterial);
    seat.position.y = 0.4;
    seat.castShadow = true;
    seat.receiveShadow = true;
    group.add(seat);

    // Legs (front)
    const legGeometry = new THREE.BoxGeometry(0.1, 0.4, 0.15);
    const legMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });

    const legs = [
        [-0.7, 0.2, 0.25],
        [0.7, 0.2, 0.25],
        [-0.7, 0.2, -0.25],
        [0.7, 0.2, -0.25],
    ];

    legs.forEach((legPos) => {
        const leg = new THREE.Mesh(legGeometry, legMaterial);
        leg.position.set(legPos[0], legPos[1], legPos[2]);
        leg.castShadow = true;
        leg.receiveShadow = true;
        group.add(leg);
    });

    return group;
}

/**
 * Create directional signs
 */
function createSigns(scene) {
    const signData = [
        { pos: [0, 0, 100], text: 'MAIN GATE', rotation: 0 },
        { pos: [-60, 0, 40], text: 'ADMIN BUILDING', rotation: Math.PI * 0.5 },
        { pos: [60, 0, 40], text: 'LIBRARY', rotation: -Math.PI * 0.5 },
    ];

    signData.forEach((data) => {
        const sign = createDirectionalSign(data.text);
        sign.position.set(data.pos[0], data.pos[1], data.pos[2]);
        sign.rotation.y = data.rotation;
        scene.add(sign);
    });
}

/**
 * Create a directional sign
 */
function createDirectionalSign(text) {
    const group = new THREE.Group();

    // Pole
    const poleGeometry = new THREE.CylinderGeometry(0.08, 0.1, 3, 6);
    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x654321 });
    const pole = new THREE.Mesh(poleGeometry, poleMaterial);
    pole.position.y = 1.5;
    pole.castShadow = true;
    pole.receiveShadow = true;
    group.add(pole);

    // Sign board
    const boardGeometry = new THREE.BoxGeometry(0.8, 0.4, 0.05);
    const boardMaterial = new THREE.MeshStandardMaterial({ color: 0xffcc99 });
    const board = new THREE.Mesh(boardGeometry, boardMaterial);
    board.position.set(0.5, 2.8, 0);
    board.castShadow = true;
    board.receiveShadow = true;
    group.add(board);

    return group;
}
