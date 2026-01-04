import * as THREE from 'three';
import { GAME_CONFIG } from '../constants';

export class Ground {
    public mesh: THREE.Mesh;

    constructor() {
        const geometry = new THREE.PlaneGeometry(GAME_CONFIG.GROUND.SIZE, GAME_CONFIG.GROUND.SIZE);
        const material = new THREE.MeshStandardMaterial({ color: GAME_CONFIG.GROUND.COLOR });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.rotation.x = -Math.PI / 2;
        this.mesh.receiveShadow = true;
    }
}
