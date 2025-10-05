import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

// CREACIÓN DE ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color("white");

// CREACIÓN DE CAMARA
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(0, 10, 0);
camera.lookAt(0, 0, 0);

// CREACIÓN DE RENDERIZADOR
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//CREACIÓN LUCES AMBIENTAL (DIRECCIONES)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7.5);
scene.add(directionalLight);

// CREACION DE DOMO (BASICO)
const geometryDomo = new THREE.SphereGeometry(2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo = new THREE.Mesh(geometryDomo, materialDomo);
scene.add(Domo);
Domo.position.x = 4;
Domo.position.z = -2;
Domo.rotation.x = 0;

// CREACION DE DOMO (BASICO)pt.2
const geometryDomo1 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo1 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo1 = new THREE.Mesh(geometryDomo1, materialDomo1);
scene.add(Domo1);
Domo1.position.x = 5.2;
Domo1.position.z = -3.5;

// CREACION DE DOMO (BASICO)pt.3
const geometryDomo2 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo2 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo2 = new THREE.Mesh(geometryDomo2, materialDomo2);
scene.add(Domo2);
Domo2.position.x = 2.8;
Domo2.position.z = -3.5;

// CREACION DE DOMO (BASICO)pt.4
const geometryDomo3 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo3 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo3 = new THREE.Mesh(geometryDomo3, materialDomo3);
scene.add(Domo3);
Domo3.position.x = 5.2;
Domo3.position.z = -0.8;

// CREACION DE DOMO (BASICO)pt.5
const geometryDomo4 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo4 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo4 = new THREE.Mesh(geometryDomo4, materialDomo4);
scene.add(Domo4);
Domo4.position.x = 2.8;
Domo4.position.z = -0.8;

// CREACIÓN DE ROCAS
//const rockGeometry = new THREE.SphereGeometry(0.1, 8, 8);
//const rockMaterial = new THREE.MeshStandardMaterial({ color: "#8b0000" });

// CREACIÓN DE MONTAÑAS
//const mountainGeometry = new THREE.ConeGeometry(2, 1, 4);
//const mountainMaterial = new THREE.MeshStandardMaterial({ color: "#8b0000" });
//CREACION ZONA MONTAÑOSA CERCA DEL DOMO

//BARRIL SEVS
const sevsbarrGeometry = new THREE.CylinderGeometry(1, 1, 5, 32, 1, false);
const sevsbarrMaterial = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const sevsbarr = new THREE.Mesh(sevsbarrGeometry, sevsbarrMaterial);
sevsbarr.rotation.z = Math.PI / 2;
sevsbarr.position.set(3.5, 1, 5);
scene.add(sevsbarr);

//CONNE1
const conne1Geometry = new THREE.CylinderGeometry(0.3, 0.3, 5.5, 32, 1, false);
const conne1Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne1 = new THREE.Mesh(conne1Geometry, conne1Material);
conne1.rotation.z = Math.PI / 2;
conne1.position.set(-1.5, 1, 5.5);
scene.add(conne1);

//JOINT1
const jointGeometry = new THREE.SphereGeometry(0.3, 32, 32);
const jointMaterial = new THREE.MeshStandardMaterial({ color: "black" });
jointGeometry.scale(3.5, 1, 1)
const joint = new THREE.Mesh(jointGeometry, jointMaterial);
joint.position.set(-4.3, 1, 5.5); // Posición entre los dos cilindros
scene.add(joint);

//CONNE2
const conne2Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne2Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne2 = new THREE.Mesh(conne2Geometry, conne2Material);
conne2.rotation.x = Math.PI / 2;
conne2.position.set(-5, 1, 4);
scene.add(conne2);

//MAQUINA CHAR
const macharGeometry = new THREE.CylinderGeometry(0.5, 1, 1.5, 32, 1, false);
const macharMaterial = new THREE.MeshStandardMaterial({ color: "blue", metalness: 0.3, roughness: 0.7 });
const machar = new THREE.Mesh(macharGeometry, macharMaterial);
machar.rotation.x = -Math.PI / 2;
machar.position.set(-5, 1, 0.5);
scene.add(machar);

const geometryCubo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const materialCubo = new THREE.MeshStandardMaterial({ color: "blue" });
const cubo = new THREE.Mesh(geometryCubo, materialCubo);
cubo.position.set(-5, 1, 2); 
scene.add(cubo);

//







// Crear el suelo
const geometrySuelo = new THREE.PlaneGeometry(15, 15);
const materialSuelo = new THREE.MeshStandardMaterial({ color: "#8b0000" });
const suelo = new THREE.Mesh(geometrySuelo, materialSuelo);
suelo.rotation.x = -Math.PI / 2;
scene.add(suelo);

// Animación/render loop
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

// Ajustar el tamaño al cambiar la ventana
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});