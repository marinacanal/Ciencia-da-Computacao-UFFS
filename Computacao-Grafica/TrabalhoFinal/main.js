
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// MAIN

var container, scene, camera, renderer, controls;

// Objetos
var conjunto;

init();
animate();


// FUNCTIONS

function init()
{
    // SCENE
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xc65b1b);


    // CAMERA
    var SCREEN_WIDTH = window.innerWidth;
    var SCREEN_HEIGHT = window.innerHeight;

    camera = new THREE.PerspectiveCamera(
        45,
        SCREEN_WIDTH / SCREEN_HEIGHT,
        0.1,
        1000
    );

    camera.position.set(3, 2.8, 6);
    camera.lookAt(0, 0.8, 0);


    // RENDERER
    renderer = new THREE.WebGLRenderer({
        antialias: true
    });

    renderer.setSize(SCREEN_WIDTH, SCREEN_HEIGHT);
    renderer.setPixelRatio(window.devicePixelRatio);

    container = document.getElementById('ThreeJS');
    container.appendChild(renderer.domElement);


    // CONTROLS
    controls = new OrbitControls(
        camera,
        renderer.domElement
    );

    controls.target.set(0, 0.8, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;

    controls.update();


    // LIGHT
    var ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    var light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(-3, 5, 5);
    scene.add(light);

    var light2 = new THREE.PointLight(0xffc078, 30);
    light2.position.set(3, 3, -3);
    scene.add(light2);


    // CUSTOM OBJECTS

    conjunto = new THREE.Group();
    scene.add(conjunto);


    // MATERIALS

    var vidro = new THREE.MeshPhongMaterial({
        color: 0xb87919,
        transparent: true,
        opacity: 0.45,
        shininess: 120,
        specular: 0xffffff,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    var vidroEscuro = new THREE.MeshPhongMaterial({
        color: 0x241208,
        transparent: true,
        opacity: 0.85,
        shininess: 120,
        specular: 0x9b7950,
        side: THREE.DoubleSide
    });

    var cafeMaterial = new THREE.MeshPhongMaterial({
        color: 0x160b07,
        shininess: 80,
        specular: 0x382016
    });


    // PIRES

    criarPires(vidro, vidroEscuro);


    // XICARA

    criarXicara(vidro, vidroEscuro, cafeMaterial);


    // EVENTS
    window.addEventListener('resize', onWindowResize);

}


// CRIAR PIRES

function criarPires(material, materialBorda)
{
    var pontos = [
        new THREE.Vector2(0, 0.08),
        new THREE.Vector2(1.0, 0.08),
        new THREE.Vector2(1.25, 0.10),
        new THREE.Vector2(1.42, 0.16),
        new THREE.Vector2(1.48, 0.21),
        new THREE.Vector2(1.46, 0.24),
        new THREE.Vector2(1.40, 0.22),
        new THREE.Vector2(1.28, 0.16),
        new THREE.Vector2(1.05, 0.13),
        new THREE.Vector2(0, 0.13)
    ];

    var geometria = new THREE.LatheGeometry(
        pontos,
        64
    );

    var pires = new THREE.Mesh(geometria, material);

    conjunto.add(pires);


    // BORDA DO PIRES

    var geometriaBorda = new THREE.TorusGeometry(
        1.44, 0.025, 12, 64
    );

    var borda = new THREE.Mesh(
        geometriaBorda,
        materialBorda
    );

    borda.rotation.x = Math.PI / 2;
    borda.position.y = 0.22;

    conjunto.add(borda);
}


// CRIAR XICARA

function criarXicara(material, materialBorda, materialCafe)
{
    // PERFIL LATERAL DA XICARA

    var pontos = [
        new THREE.Vector2(0, 0.18),
        new THREE.Vector2(0.55, 0.18),
        new THREE.Vector2(0.65, 0.22),
        new THREE.Vector2(0.72, 0.35),
        new THREE.Vector2(0.82, 1.22),
        new THREE.Vector2(0.84, 1.28),
        new THREE.Vector2(0.88, 1.28),
        new THREE.Vector2(0.88, 1.22),
        new THREE.Vector2(0.80, 0.35),
        new THREE.Vector2(0.68, 0.22),
        new THREE.Vector2(0.55, 0.15),
        new THREE.Vector2(0, 0.15)
    ];

    var geometria = new THREE.LatheGeometry(
        pontos,
        64
    );

    var corpo = new THREE.Mesh(
        geometria,
        material
    );

    conjunto.add(corpo);


    // BORDA SUPERIOR

    var geometriaBorda = new THREE.TorusGeometry(
        0.86, 0.035, 12, 64
    );

    var borda = new THREE.Mesh(
        geometriaBorda,
        materialBorda
    );

    borda.rotation.x = Math.PI / 2;
    borda.position.y = 1.28;

    conjunto.add(borda);


    // ALCA

    var geometriaAlca = new THREE.TorusGeometry(
        0.34, 0.065, 16, 64
    );

    var alca = new THREE.Mesh(
        geometriaAlca,
        material
    );

    alca.position.set(1.04, 0.78, 0);

    conjunto.add(alca);


    // VOLUME DE CAFE

    var pontosCafe = [
        new THREE.Vector2(0, 0.22),
        new THREE.Vector2(0.61, 0.22),
        new THREE.Vector2(0.66, 0.25),
        new THREE.Vector2(0.73, 0.35),
        new THREE.Vector2(0.81, 1.08),
        new THREE.Vector2(0, 1.08)
    ];

    var geometriaCafe = new THREE.LatheGeometry(
        pontosCafe,
        64
    );

    var cafe = new THREE.Mesh(
        geometriaCafe,
        materialCafe
    );

    conjunto.add(cafe);
}


// ANIMATION

function animate()
{
    requestAnimationFrame(animate);

    update();
    render();
}


function update()
{
    controls.update();
}


// RENDER

function render()
{
    renderer.render(scene, camera);
}


// WINDOW RESIZE

function onWindowResize()
{
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
}
