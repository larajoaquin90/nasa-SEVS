import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color("#c88770"); 

const skyGeometry = new THREE.SphereGeometry(150, 32, 24);
const skyPositions = skyGeometry.attributes.position;
const skyColors = [];
const horizonColor = new THREE.Color("#e2ad83");
const zenithColor = new THREE.Color("#8f514d");

for (let index = 0; index < skyPositions.count; index += 1) {
  const gradient = THREE.MathUtils.smoothstep(skyPositions.getY(index) / 150, -0.15, 0.9);
  const skyColor = horizonColor.clone().lerp(zenithColor, gradient);
  skyColors.push(skyColor.r, skyColor.g, skyColor.b);
}

skyGeometry.setAttribute("color", new THREE.Float32BufferAttribute(skyColors, 3));
const skyMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false });
const skyDome = new THREE.Mesh(skyGeometry, skyMaterial);
scene.add(skyDome);

const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.set(20, 30, 20);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7.5);
scene.add(directionalLight);

const geometryDomo = new THREE.SphereGeometry(2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide });
const Domo = new THREE.Mesh(geometryDomo, materialDomo);
scene.add(Domo);
Domo.position.x = 6;
Domo.position.z = -4;
Domo.rotation.x = 0;

const geometryDomo1 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo1 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide });
const Domo1 = new THREE.Mesh(geometryDomo1, materialDomo1);
scene.add(Domo1);
Domo1.position.x = 7.2;
Domo1.position.z = -5.5;

const geometryDomo2 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo2 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide });
const Domo2 = new THREE.Mesh(geometryDomo2, materialDomo2);
scene.add(Domo2);
Domo2.position.x = 4.8;
Domo2.position.z = -5.5;

const geometryDomo3 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo3 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide });
const Domo3 = new THREE.Mesh(geometryDomo3, materialDomo3);
scene.add(Domo3);
Domo3.position.x = 7.2;
Domo3.position.z = -2.8;

const geometryDomo4 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2);
const materialDomo4 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide });
const Domo4 = new THREE.Mesh(geometryDomo4, materialDomo4);
scene.add(Domo4);
Domo4.position.x = 4.8;
Domo4.position.z = -2.8;

const sevsbarrGeometry = new THREE.CylinderGeometry(1.4, 1.4, 5, 32, 1, false);
const sevsbarrMaterial = new THREE.MeshStandardMaterial({ color: "#9ae522", metalness: 0.3, roughness: 0.7 });
const sevsbarr = new THREE.Mesh(sevsbarrGeometry, sevsbarrMaterial);
sevsbarr.rotation.z = Math.PI / 2;
sevsbarr.position.set(3.5, 1.3, 5);
scene.add(sevsbarr);

const conne1Geometry = new THREE.CylinderGeometry(0.3, 0.3, 5.5, 32, 1, false);
const conne1Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne1 = new THREE.Mesh(conne1Geometry, conne1Material);
conne1.rotation.z = Math.PI / 2; 
conne1.position.set(-1.5, 1, 5.5); 
scene.add(conne1);

const conne2Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne2Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne2 = new THREE.Mesh(conne2Geometry, conne2Material);
conne2.position.set(-4.1, 2.4, 5.6); 
scene.add(conne2);

const conne4Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne4Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne4 = new THREE.Mesh(conne4Geometry, conne4Material);
conne4.rotation.z = Math.PI / 2; 
conne4.position.set(-4.9, 4, 5.5); 
scene.add(conne4)

const macharGeometry = new THREE.CylinderGeometry(0.3, .9, 1.2, 32, 1, false);
const macharMaterial = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const machar = new THREE.Mesh(macharGeometry, macharMaterial);
machar.position.set(-6.1, 2.6, 5.7); 
machar.rotation.x = -Math.PI ; 
scene.add(machar);

const geometryCubo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const materialCubo = new THREE.MeshStandardMaterial({ color: "black" });
const cubo = new THREE.Mesh(geometryCubo, materialCubo);
cubo.position.set(-6, 3.9, 5.7); 
scene.add(cubo)

const geometryPlatChat = new THREE.BoxGeometry(1, 0.4, 5);
const materialPlatChat = new THREE.MeshStandardMaterial({ color: "gris" });
const PlatChat = new THREE.Mesh(geometryPlatChat, materialPlatChat);
PlatChat.position.set(-6, 0.7, 6.5); 
scene.add(PlatChat)

const conne3Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne3Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne3 = new THREE.Mesh(conne3Geometry, conne3Material);
conne3.rotation.x = Math.PI / 2; 
conne3.position.set(-6, 3.9, 4); 
scene.add(conne3);

const geometrydiv = new THREE.SphereGeometry(1.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
const materialdiv = new THREE.MeshStandardMaterial({ color: "#83a7eb", side: THREE.DoubleSide });
const div = new THREE.Mesh(geometrydiv, materialdiv);
div.position.set(-6, 3.2, 1.6); 
scene.add(div);

const conne5Geometry = new THREE.CylinderGeometry(0.3, 0.3, 6, 32, 1, false);
const conne5Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne5 = new THREE.Mesh(conne5Geometry, conne5Material);
conne5.rotation.x = Math.PI / 2; 
conne5.rotation.z = Math.PI / 2; 
conne5.position.set(-3.5, 3.5, 1.75); 
scene.add(conne5);

const conne6Geometry = new THREE.CylinderGeometry(0.3, 0.3, 4, 32, 1, false);
const conne6Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne6 = new THREE.Mesh(conne6Geometry, conne6Material);
conne6.rotation.x = Math.PI / 2; 
conne6.position.set(-6, 3.9, -1.3); 
scene.add(conne6);

const gasGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const gasMaterial = new THREE.MeshStandardMaterial({ color: "#e0ed66", metalness: 0.3, roughness: 0.7 });
const gas = new THREE.Mesh(gasGeometry, gasMaterial);
gas.position.set(1, 1, 1.75);
scene.add(gas);

const conne7Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne7Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne7 = new THREE.Mesh(conne7Geometry, conne7Material);
conne7.rotation.x = Math.PI / 2; 
conne7.position.set(-6, 3.9, -1.3); 
scene.add(conne7);

const pypoGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const pypoMaterial = new THREE.MeshStandardMaterial({ color: "#fa61d1", metalness: 0.3, roughness: 0.7 });
const pypo = new THREE.Mesh(pypoGeometry, pypoMaterial);
pypo.position.set(-6, 1, -4.3);
scene.add(pypo);

const conne8Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne8Material = new THREE.MeshStandardMaterial({ color: "#fa61d1", metalness: 0.3, roughness: 0.7 });
const conne8 = new THREE.Mesh(conne8Geometry, conne8Material);
conne8.rotation.x = Math.PI / 2; 
conne8.position.set(-6, 0.7, -5.5); 
scene.add(conne8);

const conne9Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const conne9Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne9 = new THREE.Mesh(conne9Geometry, conne9Material);
conne9.rotation.x = Math.PI / 2; 
conne9.position.set(1.5, 1, 3.75); 
scene.add(conne9);

const craters = Array.from({ length: 24 }, (_, index) => {
  const angle = index * 2.399963229728653;
  const radius = 9.5 + Math.sqrt(index / 23) * 24;
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius, radius: 1.8 + (index % 4) * 0.38 };
});

function getTerrainHeight(x, z) {
  let height = Math.sin(x * 0.12 + Math.sin(z * 0.07)) * 0.28 + Math.cos(z * 0.16 - x * 0.08) * 0.18;
  height += Math.sin((x + z) * 0.65) * 0.035;

  for (const crater of craters) {
    const distance = Math.hypot(x - crater.x, z - crater.z);
    const bowl = Math.max(0, 1 - distance / crater.radius);
    const rim = Math.max(0, 1 - Math.abs(distance - crater.radius * 0.82) / (crater.radius * 0.18));
    height -= bowl * 0.2;
    height += rim * 0.08;
  }

  return height;
}

const geometrySuelo = new THREE.PlaneGeometry(80, 80, 120, 120);
const terrainPositions = geometrySuelo.attributes.position;
const terrainColors = [];
const baseTerrainColor = new THREE.Color("#c8734e");

for (let index = 0; index < terrainPositions.count; index += 1) {
  const x = terrainPositions.getX(index);
  const z = -terrainPositions.getY(index);
  terrainPositions.setZ(index, getTerrainHeight(x, z));
  const grain = Math.sin(x * 3.71 + z * 2.31) * Math.cos(z * 4.93 - x * 1.17);
  const colorVariation = 0.9 + grain * 0.08 + Math.sin(x * 0.17 + z * 0.11) * 0.06;
  terrainColors.push(baseTerrainColor.r * colorVariation, baseTerrainColor.g * colorVariation, baseTerrainColor.b * colorVariation);
}

geometrySuelo.setAttribute("color", new THREE.Float32BufferAttribute(terrainColors, 3));
geometrySuelo.computeVertexNormals();
const materialSuelo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
const suelo = new THREE.Mesh(geometrySuelo, materialSuelo);
suelo.rotation.x = -Math.PI / 2;
scene.add(suelo);

const rockGeometry = new THREE.IcosahedronGeometry(1, 0);
const rockMaterials = ["#6f3a2b", "#82432f", "#965038"].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 1 }));

for (let index = 0; index < 28; index += 1) {
  const angle = index * 2.399963229728653;
  const radius = 13 + (index % 9) * 2.7;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const size = 0.35 + (index % 4) * 0.12;
  const rock = new THREE.Mesh(rockGeometry, rockMaterials[index % rockMaterials.length]);
  rock.scale.set(size, size * (0.65 + (index % 3) * 0.12), size * (0.8 + (index % 2) * 0.2));
  rock.position.set(x, getTerrainHeight(x, z) + size * 0.35, z);
  rock.rotation.set(index * 0.31, angle, index * 0.17);
  scene.add(rock);
}

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});