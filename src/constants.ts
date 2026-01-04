import * as THREE from 'three';

export const GAME_CONFIG = {
    CAMERA: {
        FOV: 45,
        NEAR: 0.1,
        FAR: 1000,
        OFFSET: new THREE.Vector3(15, 15, 15),
        MIN_ZOOM: 5,
        MAX_ZOOM: 40,
        ZOOM_SPEED: 0.05,
    },
    PLAYER: {
        SPEED: 0.15,
        RADIUS: 0.5,
        COLOR: 0xff0000,
        HEIGHT: 0.5,
    },
    GROUND: {
        SIZE: 50,
        COLOR: 0x348c31,
    },
    INDICATOR: {
        COLOR: 0x00ff00,
        DURATION: 30,
    },
};
