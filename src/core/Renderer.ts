import * as THREE from 'three';

export class Renderer {
    public webGLRenderer: THREE.WebGLRenderer;

    constructor() {
        this.webGLRenderer = new THREE.WebGLRenderer({ antialias: true });
        this.webGLRenderer.setSize(window.innerWidth, window.innerHeight);
        this.webGLRenderer.shadowMap.enabled = true;
        this.webGLRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.getElementById('app')?.appendChild(this.webGLRenderer.domElement);

        window.addEventListener('resize', () => this.onResize());
    }

    private onResize() {
        this.webGLRenderer.setSize(window.innerWidth, window.innerHeight);
    }

    public render(scene: THREE.Scene, camera: THREE.Camera) {
        this.webGLRenderer.render(scene, camera);
    }
}
