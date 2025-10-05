import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

// CREACIÓN DE ESCENA
const scene = new THREE.Scene();
scene.background = new THREE.Color("white");

// CREACIÓN DE CAMARA
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(12, 10, 0);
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
Domo.position.x = 5
Domo.position.z = -2
Domo.rotation.x = 0;

// CREACION DE DOMO (BASICO)pt.2
const geometryDomo1 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo1 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo1 = new THREE.Mesh(geometryDomo1, materialDomo1);
scene.add(Domo1);
Domo1.position.x = 6.2;
Domo1.position.z = -3.5;

// CREACION DE DOMO (BASICO)pt.3
const geometryDomo2 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo2 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo2 = new THREE.Mesh(geometryDomo2, materialDomo2);
scene.add(Domo2);
Domo2.position.x = 3.8;
Domo2.position.z = -3.5;

// CREACION DE DOMO (BASICO)pt.4
const geometryDomo3 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo3 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo3 = new THREE.Mesh(geometryDomo3, materialDomo3);
scene.add(Domo3);
Domo3.position.x = 6.2;
Domo3.position.z = -0.8;

// CREACION DE DOMO (BASICO)pt.5
const geometryDomo4 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo4 = new THREE.MeshStandardMaterial({ color: "#c0c0c0", side: THREE.DoubleSide });
const Domo4 = new THREE.Mesh(geometryDomo4, materialDomo4);
scene.add(Domo4);
Domo4.position.x = 3.8;
Domo4.position.z = -0.8;

// CREACIÓN DE MONTAÑAS
//const mountainGeometry = new THREE.ConeGeometry(2, 1, 4);
//const mountainMaterial = new THREE.MeshStandardMaterial({ color: "#8b0000" });
//CREACION ZONA MONTAÑOSA CERCA DEL DOMO

// BARRIL SEVS
const sevsbarrGeometry = new THREE.CylinderGeometry(1.4, 1.4, 5, 32, 1, false);
const sevsbarrMaterial = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const sevsbarr = new THREE.Mesh(sevsbarrGeometry, sevsbarrMaterial);
sevsbarr.rotation.z = Math.PI / 2;
sevsbarr.position.set(3.5, 1.3, 5);
scene.add(sevsbarr);

// CONNE1
const conne1Geometry = new THREE.CylinderGeometry(0.3, 0.3, 5.5, 32, 1, false);
const conne1Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne1 = new THREE.Mesh(conne1Geometry, conne1Material);
conne1.rotation.z = Math.PI / 2; 
conne1.position.set(-1.5, 1, 5.5); 
scene.add(conne1);

// CONNE2
const conne2Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne2Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne2 = new THREE.Mesh(conne2Geometry, conne2Material);
conne2.position.set(-4.1, 2.4, 5.6); 
scene.add(conne2);

// CONNE4
const conne4Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne4Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne4 = new THREE.Mesh(conne4Geometry, conne4Material);
conne4.rotation.z = Math.PI / 2; 
conne4.position.set(-4.9, 4, 5.5); 
scene.add(conne4)

//MAQUINA CHAR
const macharGeometry = new THREE.CylinderGeometry(0.3, .9, 1.2, 32, 1, false);
const macharMaterial = new THREE.MeshStandardMaterial({ color: "blue", metalness: 0.3, roughness: 0.7 });
const machar = new THREE.Mesh(macharGeometry, macharMaterial);
machar.position.set(-6.1, 2.6, 5.7); 
machar.rotation.x = -Math.PI ; 
scene.add(machar);

const geometryCubo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const materialCubo = new THREE.MeshStandardMaterial({ color: "blue" });
const cubo = new THREE.Mesh(geometryCubo, materialCubo);
cubo.position.set(-6, 3.9, 5.7); 
scene.add(cubo)

const geometryPlatChat = new THREE.BoxGeometry(1, 0.4, 5);
const materialPlatChat = new THREE.MeshStandardMaterial({ color: "gris" });
const PlatChat = new THREE.Mesh(geometryPlatChat, materialPlatChat);
PlatChat.position.set(-6, 0.7, 6.5); 
scene.add(PlatChat)

// CREACIÓN DE ROCAS

// CONNE3
const conne3Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne3Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne3 = new THREE.Mesh(conne3Geometry, conne3Material);
conne3.rotation.x = Math.PI / 2; // Elimina esta línea para que quede parado
conne3.position.set(-6, 3.9, 4); // Ajusta la altura (y)
scene.add(conne3);

//DIVISION OF THE CHAR - ACEITE PIROLITICO
const geometrydiv = new THREE.SphereGeometry(1.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
const materialdiv = new THREE.MeshStandardMaterial({ color: "blue", side: THREE.DoubleSide });
const div = new THREE.Mesh(geometrydiv, materialdiv);
div.position.set(-6, 3.2, 1.6); 
scene.add(div);

// CONNE5
const conne5Geometry = new THREE.CylinderGeometry(0.3, 0.3, 6, 32, 1, false);
const conne5Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne5 = new THREE.Mesh(conne5Geometry, conne5Material);
conne5.rotation.x = Math.PI / 2; 
conne5.rotation.z = Math.PI / 2; 
conne5.position.set(-3.5, 3.5, 1.75); 
scene.add(conne5);

// CONNE6
const conne6Geometry = new THREE.CylinderGeometry(0.3, 0.3, 4, 32, 1, false);
const conne6Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne6 = new THREE.Mesh(conne6Geometry, conne6Material);
conne6.rotation.x = Math.PI / 2; 
conne6.position.set(-6, 3.9, -1.3); 
scene.add(conne6);

// GAS BARREL
const gasGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const gasMaterial = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const gas = new THREE.Mesh(gasGeometry, gasMaterial);
gas.position.set(1, 1, 1.75);
scene.add(gas);

// CONNE7
const conne7Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne7Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne7 = new THREE.Mesh(conne7Geometry, conne7Material);
conne7.rotation.x = Math.PI / 2; 
conne7.position.set(-6, 3.9, -1.3); 
scene.add(conne7);

// PYPO OIL BARREL
const pypoGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const pypoMaterial = new THREE.MeshStandardMaterial({ color: "#ffff00", metalness: 0.3, roughness: 0.7 });
const pypo = new THREE.Mesh(pypoGeometry, pypoMaterial);
pypo.position.set(-6, 1, -4.3);
scene.add(pypo);

// CONNE8
const conne8Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne8Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne8 = new THREE.Mesh(conne8Geometry, conne8Material);
conne8.rotation.x = Math.PI / 2; 
conne8.position.set(-6, 0.7, -5.5); 
scene.add(conne8);

// CONNE9
const conne9Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne9Material = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const conne9 = new THREE.Mesh(conne9Geometry, conne9Material);
conne9.rotation.x = Math.PI / 2; 
conne9.position.set(1.5, 1, 3.75); 
scene.add(conne9);

// Crear el suelo
const geometrySuelo = new THREE.PlaneGeometry(20, 20);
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