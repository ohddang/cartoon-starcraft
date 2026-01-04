import * as THREE from 'three';
import { GAME_CONFIG } from '../constants';

export class CameraManager {
    public camera: THREE.PerspectiveCamera;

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
    }

    public update(targetPosition: THREE.Vector3) {
        this.camera.position.copy(targetPosition).add(GAME_CONFIG.CAMERA.OFFSET);
        this.camera.lookAt(targetPosition);
    }
}
