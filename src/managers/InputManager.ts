import * as THREE from 'three';

export class InputManager {
    private raycaster = new THREE.Raycaster();
    private mouse = new THREE.Vector2();
    private isRightMouseDown = false;

    constructor(
        private camera: THREE.Camera,
        private groundMesh: THREE.Object3D,
        private onMove: (point: THREE.Vector3, isFirstClick: boolean) => void
    ) {
        window.addEventListener('contextmenu', (e) => e.preventDefault());
        window.addEventListener('mousedown', (e) => this.onMouseDown(e));
        window.addEventListener('mousemove', (e) => this.onMouseMove(e));
        window.addEventListener('mouseup', (e) => this.onMouseUp(e));
    }

    private updateTarget(clientX: number, clientY: number, isFirstClick: boolean) {
        this.mouse.x = (clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.groundMesh);

        if (intersects.length > 0) {
            this.onMove(intersects[0].point, isFirstClick);
        }
    }

    private onMouseDown(event: MouseEvent) {
        if (event.button === 2) {
            this.isRightMouseDown = true;
            this.updateTarget(event.clientX, event.clientY, true);
        }
    }

    private onMouseMove(event: MouseEvent) {
        if (this.isRightMouseDown) {
            this.updateTarget(event.clientX, event.clientY, false);
        }
    }

    private onMouseUp(event: MouseEvent) {
        if (event.button === 2) {
            this.isRightMouseDown = false;
        }
    }
}
