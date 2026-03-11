/**
 * Simple Physics System - Basic collision detection
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/**
 * Create physics world with collision objects
 */
export function createPhysicsWorld() {
    return {
        colliders: [],
        dynamicBodies: [],
    };
}

/**
 * Add a collider to the physics world
 */
export function addCollider(world, geometry, position, scale = 1) {
    const collider = {
        geometry,
        position: position.clone(),
        scale: typeof scale === 'number' ? { x: scale, y: scale, z: scale } : scale,
        type: 'static',
    };
    world.colliders.push(collider);
    return collider;
}

/**
 * Check if a point collides with any collider
 */
export function checkCollision(world, point, radius = 0.3) {
    for (let collider of world.colliders) {
        if (isPointInBox(point, collider)) {
            return true;
        }
    }
    return false;
}

/**
 * Check if a point is inside a box collider
 */
function isPointInBox(point, collider) {
    // Handle both geometry-based and simplified colliders
    let width, height, depth;
    
    if (collider.geometry && collider.geometry.parameters) {
        width = (collider.geometry.parameters.width || 1) * (collider.scale?.x || 1);
        height = (collider.geometry.parameters.height || 1) * (collider.scale?.y || 1);
        depth = (collider.geometry.parameters.depth || 1) * (collider.scale?.z || 1);
    } else if (collider.scale) {
        // Use scale values directly for simplified colliders
        width = collider.scale.x || 1;
        height = collider.scale.y || 1;
        depth = collider.scale.z || 1;
    } else {
        // Default fallback
        width = height = depth = 1;
    }
    
    const box = new THREE.Box3().setFromCenterAndSize(
        collider.position,
        new THREE.Vector3(width, height, depth)
    );

    return box.containsPoint(point);
}

/**
 * Get collision-adjusted position (prevents walking through walls)
 */
export function getCollisionAdjustedPosition(world, position, radius = 0.3) {
    const adjustedPos = position.clone();
    let collided = false;

    for (let collider of world.colliders) {
        if (isNear(adjustedPos, collider, radius * 2)) {
            if (isPointInBox(adjustedPos, collider)) {
                // Push the position out of the collider
                const direction = adjustedPos.clone().sub(collider.position).normalize();
                adjustedPos.add(direction.multiplyScalar(radius * 2));
                collided = true;
            }
        }
    }

    return adjustedPos;
}

/**
 * Check if position is near a collider
 */
function isNear(point, collider, distance) {
    // Handle both geometry-based and simplified colliders
    let width, height, depth;
    
    if (collider.geometry && collider.geometry.parameters) {
        width = (collider.geometry.parameters.width || 1) * (collider.scale?.x || 1) + distance * 2;
        height = (collider.geometry.parameters.height || 1) * (collider.scale?.y || 1) + distance * 2;
        depth = (collider.geometry.parameters.depth || 1) * (collider.scale?.z || 1) + distance * 2;
    } else if (collider.scale) {
        // Use scale values directly for simplified colliders
        width = (collider.scale.x || 1) + distance * 2;
        height = (collider.scale.y || 1) + distance * 2;
        depth = (collider.scale.z || 1) + distance * 2;
    } else {
        // Default fallback
        width = height = depth = 1 + distance * 2;
    }
    
    const box = new THREE.Box3().setFromCenterAndSize(
        collider.position,
        new THREE.Vector3(width, height, depth)
    );

    return box.containsPoint(point);
}

/**
 * Update physics world
 */
export function updatePhysics(world, deltaTime) {
    // Update dynamic bodies
    for (let body of world.dynamicBodies) {
        if (body.update) {
            body.update(deltaTime);
        }
    }
}

/**
 * Raycast from camera for interactions
 */
export function raycastFromCamera(camera, scene, maxDistance = 100) {
    const raycaster = new THREE.Raycaster();
    const direction = new THREE.Vector3(0, 0, -1);
    direction.applyQuaternion(camera.quaternion);

    raycaster.ray.origin.copy(camera.position);
    raycaster.ray.direction.copy(direction);

    // Get all objects in scene
    const objects = [];
    scene.traverse((obj) => {
        if (obj.userData && obj.userData.interactive) {
            objects.push(obj);
        }
    });

    const intersects = raycaster.intersectObjects(objects);

    if (intersects.length > 0) {
        const hit = intersects[0];
        if (hit.distance <= maxDistance) {
            return hit.object;
        }
    }

    return null;
}
