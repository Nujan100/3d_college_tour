/**
 * Scene Setup - Core Three.js scene initialization
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

window.THREE = THREE;

/**
 * Create and configure the Three.js scene with realistic lighting
 */
export function createScene() {
    const scene = new THREE.Scene();

    // Set realistic background color (sky)
    scene.background = new THREE.Color(0x87CEEB);
    scene.fog = new THREE.Fog(0x87CEEB, 400, 2000);

    // Add realistic lighting setup
    // Ambient light for general illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    ambientLight.name = 'ambientLight';
    scene.add(ambientLight);

    // High-quality directional light (sun) with realistic shadows
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.name = 'directionalLight';
    directionalLight.position.set(100, 250, 50);
    directionalLight.castShadow = true;
    
    // High-resolution shadow maps for realistic shadows
    directionalLight.shadow.mapSize.width = 4096;
    directionalLight.shadow.mapSize.height = 4096;
    directionalLight.shadow.camera.left = -600;
    directionalLight.shadow.camera.right = 600;
    directionalLight.shadow.camera.top = 600;
    directionalLight.shadow.camera.bottom = -600;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 1500;
    directionalLight.shadow.bias = -0.0005;
    directionalLight.shadow.blurSamples = 8;
    
    scene.add(directionalLight);

    // Hemisphere light for realistic sky colors
    const hemisphereLight = new THREE.HemisphereLight(0x87CEEB, 0x2d5016, 0.5);
    scene.add(hemisphereLight);

    return scene;
}

/**
 * Create and configure the camera
 */
export function createCamera(canvasElement) {
    const width = canvasElement.clientWidth;
    const height = canvasElement.clientHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 3000);

    // Position camera at player height
    camera.position.set(0, 1.6, 0);

    return camera;
}

/**
 * Create and configure the renderer
 */
export function createRenderer(canvasElement) {
    const renderer = new THREE.WebGLRenderer({
        canvas: canvasElement,
        antialias: true,
        alpha: true,
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;

    return renderer;
}

/**
 * Create a skybox
 */
export function createSkybox(scene) {
    // Create a simple gradient sky using a canvas texture
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 64);
    gradient.addColorStop(0, '#87CEEB'); // Sky blue
    gradient.addColorStop(1, '#E0F6FF'); // Light blue

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    const skyGeometry = new THREE.SphereGeometry(1000, 32, 32);
    const skyMaterial = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
    });

    const skybox = new THREE.Mesh(skyGeometry, skyMaterial);
    scene.add(skybox);

    return skybox;
}
