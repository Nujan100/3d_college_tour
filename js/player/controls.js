/**
 * Player Controller - Handles movement and camera control
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { getCollisionAdjustedPosition } from '../core/physics.js';

const MOVE_SPEED = 25; // units per second
const SPRINT_SPEED = 40;
const MOUSE_SENSITIVITY = 0.003;
const ACCELERATION = 5;

export class PlayerController {
    constructor(camera, scene, gameState, physicsWorld) {
        this.camera = camera;
        this.scene = scene;
        this.gameState = gameState;
        this.physicsWorld = physicsWorld;

        // Movement state
        this.velocity = new THREE.Vector3(0, 0, 0);
        this.moveDirection = new THREE.Vector3(0, 0, 0);
        this.isGrounded = true;
        this.isSprinting = false;
        this.jumpForce = 15;
        this.gravity = -30;

        // Input state
        this.keys = {};

        // Camera rotation tracking
        this.pitch = 0; // Vertical rotation (up/down)
        this.yaw = 0;   // Horizontal rotation (left/right)
        this.pointerLocked = false;

        // Setup pointer lock controls
        this.setupPointerLock();
        this.setupInputListeners();
    }

    setupPointerLock() {
        const canvas = document.querySelector('canvas');

        canvas.addEventListener('click', () => {
            canvas.requestPointerLock = canvas.requestPointerLock || canvas.mozRequestPointerLock;
            if (canvas.requestPointerLock) {
                canvas.requestPointerLock();
            }
        });

        document.addEventListener('pointerlockchange', () => {
            this.pointerLocked = (document.pointerLockElement === canvas);
            if (this.pointerLocked) {
                console.log('Pointer lock enabled - mouse look active');
            }
        });

        document.addEventListener('mozpointerlockchange', () => {
            this.pointerLocked = (document.mozPointerLockElement === canvas);
            if (this.pointerLocked) {
                console.log('Pointer lock enabled (Firefox) - mouse look active');
            }
        });

        document.addEventListener('mousemove', (e) => {
            if (!this.pointerLocked) return;

            const movementX = e.movementX || e.mozMovementX || 0;
            const movementY = e.movementY || e.mozMovementY || 0;

            // Update yaw (horizontal rotation)
            this.yaw -= movementX * MOUSE_SENSITIVITY;

            // Update pitch (vertical rotation) with clamping
            this.pitch -= movementY * MOUSE_SENSITIVITY;
            this.pitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.pitch));

            // Apply rotation to camera using Euler angles
            const euler = new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ');
            this.camera.quaternion.setFromEuler(euler);
        });
    }

    setupInputListeners() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;

            if (e.key === 'Shift') {
                this.isSprinting = true;
            }

            if (e.key === ' ' && this.isGrounded) {
                this.velocity.y = this.jumpForce;
                this.isGrounded = false;
            }
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;

            if (e.key === 'Shift') {
                this.isSprinting = false;
            }
        });
    }

    update(deltaTime) {
        this.updateMovement(deltaTime);
        this.updatePosition(deltaTime);
        this.updateGrounding();
    }

    updateMovement(deltaTime) {
        const speed = this.isSprinting ? SPRINT_SPEED : MOVE_SPEED;
        const targetVelocity = new THREE.Vector3(0, 0, 0);

        // Get forward direction from camera
        const forward = new THREE.Vector3(0, 0, -1);
        forward.applyQuaternion(this.camera.quaternion);
        forward.y = 0;
        forward.normalize();

        const right = new THREE.Vector3(1, 0, 0);
        right.applyQuaternion(this.camera.quaternion);
        right.y = 0;
        right.normalize();

        // Calculate movement direction
        if (this.keys['w']) targetVelocity.addScaledVector(forward, speed);
        if (this.keys['s']) targetVelocity.addScaledVector(forward, -speed);
        if (this.keys['a']) targetVelocity.addScaledVector(right, -speed);
        if (this.keys['d']) targetVelocity.addScaledVector(right, speed);

        // Apply acceleration
        this.moveDirection.lerp(targetVelocity, Math.min(ACCELERATION * deltaTime, 1));

        // Apply gravity
        this.velocity.y += this.gravity * deltaTime;

        // Combine movement and vertical velocity
        this.velocity.x = this.moveDirection.x;
        this.velocity.z = this.moveDirection.z;
    }

    updatePosition(deltaTime) {
        const newPosition = this.camera.position.clone();
        newPosition.add(this.velocity.clone().multiplyScalar(deltaTime));

        // Check collisions
        if (this.physicsWorld) {
            newPosition.copy(getCollisionAdjustedPosition(this.physicsWorld, newPosition, 0.3));
        }

        this.camera.position.copy(newPosition);
    }

    updateGrounding() {
        const checkPosition = this.camera.position.clone();
        checkPosition.y -= 0.2; // Check slightly below player

        // Simple ground check - if velocity is downward, assume grounded
        if (this.velocity.y <= 0) {
            this.isGrounded = true;
            this.velocity.y = 0;
        } else {
            this.isGrounded = false;
        }

        // Keep minimum height
        if (this.camera.position.y < 0.5) {
            this.camera.position.y = 0.5;
            this.velocity.y = 0;
            this.isGrounded = true;
        }
    }

    setPosition(x, y, z) {
        this.camera.position.set(x, y, z);
    }

    getPosition() {
        return this.camera.position.clone();
    }
}

/**
 * Factory function to create player controller
 */
export function createPlayerController(camera, scene, gameState, physicsWorld) {
    const controller = new PlayerController(camera, scene, gameState, physicsWorld);
    // Position player at spawn point
    controller.setPosition(0, 1.6, 100);
    return controller;
}
