import * as THREE from 'three';
import { GAME_CONFIG } from '../constants';

export class CameraManager {
    public camera: THREE.PerspectiveCamera;
    private zoomLevel: number = 1.0;

    constructor() {
        this.camera = new THREE.PerspectiveCamera(
            GAME_CONFIG.CAMERA.FOV,
            window.innerWidth / window.innerHeight,
            GAME_CONFIG.CAMERA.NEAR,
            GAME_CONFIG.CAMERA.FAR
        );

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
        });

        window.addEventListener('wheel', (event) => {
            const delta = event.deltaY > 0 ? 1 : -1;
            this.zoomLevel += delta * GAME_CONFIG.CAMERA.ZOOM_SPEED;

            // Limit zoom scale based on OFFSET distance
            const minScale = GAME_CONFIG.CAMERA.MIN_ZOOM / 15;
            const maxScale = GAME_CONFIG.CAMERA.MAX_ZOOM / 15;
            this.zoomLevel = THREE.MathUtils.clamp(this.zoomLevel, minScale, maxScale);
        });
    }

    public update(targetPosition: THREE.Vector3) {
        const offset = new THREE.Vector3().copy(GAME_CONFIG.CAMERA.OFFSET).multiplyScalar(this.zoomLevel);

        this.camera.position.copy(targetPosition).add(offset);
        this.camera.lookAt(targetPosition);
    }
}
