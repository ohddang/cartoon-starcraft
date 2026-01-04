import * as THREE from 'three';
import { GAME_CONFIG } from '../constants';

export class Player {
    public mesh: THREE.Mesh;
    public targetPosition: THREE.Vector3;
    private moveDirection: THREE.Vector3 = new THREE.Vector3();

    // Indicator
    private indicator: THREE.Mesh;
    private indicatorMaterial: THREE.MeshBasicMaterial;
    private indicatorTimer: number = 0;

    constructor() {
        // Player Mesh
        const geometry = new THREE.SphereGeometry(GAME_CONFIG.PLAYER.RADIUS, 32, 32);
        const material = new THREE.MeshStandardMaterial({ color: GAME_CONFIG.PLAYER.COLOR });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.y = GAME_CONFIG.PLAYER.HEIGHT;
        this.mesh.castShadow = true;

        this.targetPosition = this.mesh.position.clone();

        // Indicator Mesh
        const iGeo = new THREE.RingGeometry(0.2, 0.3, 32);
        this.indicatorMaterial = new THREE.MeshBasicMaterial({
            color: GAME_CONFIG.INDICATOR.COLOR,
            transparent: true,
            opacity: 0,
        });
        this.indicator = new THREE.Mesh(iGeo, this.indicatorMaterial);
        this.indicator.rotation.x = -Math.PI / 2;
        this.indicator.position.y = 0.05;
    }

    public addToScene(scene: THREE.Scene) {
        scene.add(this.mesh);
        scene.add(this.indicator);
    }

    public setTarget(point: THREE.Vector3, showIndicator: boolean) {
        this.targetPosition.set(point.x, GAME_CONFIG.PLAYER.HEIGHT, point.z);

        if (showIndicator) {
            this.indicator.position.set(point.x, 0.05, point.z);
            this.indicator.scale.set(1, 1, 1);
            this.indicatorMaterial.opacity = 1;
            this.indicatorTimer = GAME_CONFIG.INDICATOR.DURATION;
        }
    }

    public update() {
        // Movement
        const distance = this.mesh.position.distanceTo(this.targetPosition);
        if (distance > GAME_CONFIG.PLAYER.SPEED) {
            this.moveDirection.subVectors(this.targetPosition, this.mesh.position).normalize();
            this.mesh.position.addScaledVector(this.moveDirection, GAME_CONFIG.PLAYER.SPEED);
        } else {
            this.mesh.position.copy(this.targetPosition);
        }

        // Indicator Animation
        if (this.indicatorTimer > 0) {
            this.indicatorTimer--;
            this.indicatorMaterial.opacity = this.indicatorTimer / GAME_CONFIG.INDICATOR.DURATION;
            this.indicator.scale.multiplyScalar(1.02);
        } else {
            this.indicatorMaterial.opacity = 0;
        }
    }
}
