import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { GAME_CONFIG } from '../constants';

export class Player {
    public mesh: THREE.Group;
    public targetPosition: THREE.Vector3;
    private moveDirection: THREE.Vector3 = new THREE.Vector3();

    // Indicator
    private indicator: THREE.Mesh;
    private indicatorMaterial: THREE.MeshBasicMaterial;
    private indicatorTimer: number = 0;

    constructor() {
        // Player Container (Group)
        this.mesh = new THREE.Group();
        this.mesh.position.y = GAME_CONFIG.PLAYER.HEIGHT;

        // Load OBJ Model and Textures
        const loader = new OBJLoader();
        const textureLoader = new THREE.TextureLoader();

        const textures = {
            map: textureLoader.load('/assets/models/zergling/texture_diffuse.png'),
            normalMap: textureLoader.load('/assets/models/zergling/texture_normal.png'),
            metalnessMap: textureLoader.load('/assets/models/zergling/texture_metallic.png'),
            roughnessMap: textureLoader.load('/assets/models/zergling/texture_roughness.png'),
            aoMap: textureLoader.load('/assets/models/zergling/texture_pbr.png'),
        };

        loader.load(
            '/assets/models/zergling/base.obj',
            (obj) => {
                obj.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;

                        // Apply full PBR texture maps
                        child.material = new THREE.MeshStandardMaterial({
                            map: textures.map,
                            normalMap: textures.normalMap,
                            metalnessMap: textures.metalnessMap,
                            roughnessMap: textures.roughnessMap,
                            aoMap: textures.aoMap,
                            metalness: 1.0,
                            roughness: 1.0,
                            color: 0xffffff,
                        });
                    }
                });
                // 모델 크기 조정 (필요에 따라)
                obj.scale.set(0.5, 0.5, 0.5);
                this.mesh.add(obj);
            },
            (xhr) => {
                console.log(`${(xhr.loaded / xhr.total) * 100}% loaded`);
            },
            (error) => {
                console.error('An error happened while loading the model', error);
                // 에러 발생 시 대체 구체 생성
                const geometry = new THREE.SphereGeometry(GAME_CONFIG.PLAYER.RADIUS, 32, 32);
                const material = new THREE.MeshStandardMaterial({ color: GAME_CONFIG.PLAYER.COLOR });
                const sphere = new THREE.Mesh(geometry, material);
                sphere.castShadow = true;
                this.mesh.add(sphere);
            }
        );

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

            // Rotate player to face movement direction
            const lookTarget = new THREE.Vector3().copy(this.mesh.position).add(this.moveDirection);
            this.mesh.lookAt(lookTarget);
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
