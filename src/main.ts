import * as THREE from 'three';
import { CameraManager } from './core/Camera.ts';
import { Renderer } from './core/Renderer.ts';
import { SceneManager } from './core/Scene.ts';
import { Player } from './entities/Player.ts';
import { InputManager } from './managers/InputManager.ts';
import { Ground } from './world/Ground.ts';

class Game {
    private sceneManager: SceneManager;
    private cameraManager: CameraManager;
    private renderer: Renderer;
    private player: Player;
    private ground: Ground;

    constructor() {
        // Core Setup
        this.sceneManager = new SceneManager();
        this.cameraManager = new CameraManager();
        this.renderer = new Renderer();

        // World Objects
        this.ground = new Ground();
        this.sceneManager.add(this.ground.mesh);

        // Grid Helper (Visual aid)
        const gridHelper = new THREE.GridHelper(50, 50);
        this.sceneManager.add(gridHelper);

        // Entities
        this.player = new Player();
        this.player.addToScene(this.sceneManager.scene);

        // Input Handling
        new InputManager(this.cameraManager.camera, this.ground.mesh, (point, isFirstClick) =>
            this.player.setTarget(point, isFirstClick)
        );

        this.animate();
    }

    private animate = () => {
        requestAnimationFrame(this.animate);

        // Update Logic
        this.player.update();
        this.cameraManager.update(this.player.mesh.position);
        this.sceneManager.update(this.player.mesh.position);

        // Render
        this.renderer.render(this.sceneManager.scene, this.cameraManager.camera);
    };
}

// Start Game
new Game();
