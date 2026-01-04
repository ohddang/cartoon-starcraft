import * as THREE from 'three';

export class SceneManager {
    public scene: THREE.Scene;
    private directionalLight!: THREE.DirectionalLight;

    constructor() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87ceeb);
        this.setupLights();
    }

    private setupLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        this.directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
        this.directionalLight.position.set(20, 40, 20);
        this.directionalLight.castShadow = true;

        // Shadow configuration
        const shadowSize = 30; // Coverage area from the center
        this.directionalLight.shadow.camera.left = -shadowSize;
        this.directionalLight.shadow.camera.right = shadowSize;
        this.directionalLight.shadow.camera.top = shadowSize;
        this.directionalLight.shadow.camera.bottom = -shadowSize;
        this.directionalLight.shadow.camera.near = 0.5;
        this.directionalLight.shadow.camera.far = 100;

        // Increase shadow resolution
        this.directionalLight.shadow.mapSize.width = 2048;
        this.directionalLight.shadow.mapSize.height = 2048;

        this.scene.add(this.directionalLight);
    }

    public update(targetPosition: THREE.Vector3) {
        // Light follows the target to keep shadows visible everywhere
        const lightOffset = new THREE.Vector3(20, 40, 20);
        this.directionalLight.position.copy(targetPosition).add(lightOffset);
        this.directionalLight.target.position.copy(targetPosition);
        this.directionalLight.target.updateMatrixWorld();
    }

    public add(object: THREE.Object3D) {
        this.scene.add(object);
    }
}
