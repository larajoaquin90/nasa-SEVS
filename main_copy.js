import * as THREE from 'https://unpkg.com/three@0.164.1/build/three.module.js';

// bkg scene config (geometry, material, gradient, colors, etc.)

const scene = new THREE.Scene();
scene.background = new THREE.Color("#c88770"); // general bkg color

const skyGeometry = new THREE.SphereGeometry(150, 32, 24); // radius, width, height segments of bkg scene
const skyPositions = skyGeometry.attributes.position; 
const skyColors = []; 
const bkgUpperColor = new THREE.Color("#e2ad83"); // upper gradient bkg color
const bkgDownColor = new THREE.Color("#8f514d"); // lower gradient bkg color

for (let index = 0; index < skyPositions.count; index += 1) { 
  const gradient = THREE.MathUtils.smoothstep(skyPositions.getY(index) / 150, -0.5, 1); // x, min, max of the vertex bkg config
  const skyColor = bkgUpperColor.clone().lerp(bkgDownColor, gradient);
  skyColors.push(skyColor.r, skyColor.g, skyColor.b); // rgb skyColors as an array 
}

skyGeometry.setAttribute("color", new THREE.Float32BufferAttribute(skyColors, 3)); // color atrribute for the sky geometry

const skyMaterial = new THREE.MeshBasicMaterial({  // sky material config
  vertexColors: true, 
  side: THREE.BackSide, 
  depthWrite: false 
});

const skyDome = new THREE.Mesh(skyGeometry, skyMaterial);
scene.add(skyDome); // adding gradient (geometry and material) to the scene







// camera & lights config (for new changes inspection)

const camera = new THREE.PerspectiveCamera(
  65, window.innerWidth / window.innerHeight, 0.1, 1000 // ratio of the pov, cofig min, max of possible distance (avoid / 0 and clipping of the scene elements)
);
camera.position.set(20, 30, 20);
camera.lookAt(0, 0, 0);

// const renderer = new THREE.WebGLRenderer({ antialias: true }); // it smooths edges of geometric figures
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement); // renderered applied to the scene

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // light config
scene.add(ambientLight); // adding it to the scene

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8); // adding new light (in parallel)
directionalLight.position.set(5, 10, 12); // setting 'parallel' light config 
scene.add(directionalLight); // adding it to the scene







// larger dome config

const geometryDomo = new THREE.SphereGeometry(2, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2); // geometry config of the dome
const materialDomo = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide }); // material config of the dome
const Domo = new THREE.Mesh(geometryDomo, materialDomo);
scene.add(Domo);
Domo.position.x = 6;
Domo.position.z = -4;

// upper-right dome config

const geometryDomo1 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2); // gemometry config of the dome
const materialDomo1 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide }); // material config of the dome
const Domo1 = new THREE.Mesh(geometryDomo1, materialDomo1);
scene.add(Domo1);
Domo1.position.x = 7.2;
Domo1.position.z = -5.5;

// upper-left dome config

const geometryDomo2 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2); // gemometry config of the dome
const materialDomo2 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide }); // material config of the dome
const Domo2 = new THREE.Mesh(geometryDomo2, materialDomo2);
scene.add(Domo2);
Domo2.position.x = 4.8;
Domo2.position.z = -5.5;

// lower-right dome config

const geometryDomo3 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2); // gemometry config of the dome
const materialDomo3 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide }); // material config of the dome
const Domo3 = new THREE.Mesh(geometryDomo3, materialDomo3);
scene.add(Domo3);
Domo3.position.x = 7.2;
Domo3.position.z = -2.8;

// lower-left dome config

const geometryDomo4 = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI / 2); // gemometry config of the dome
const materialDomo4 = new THREE.MeshStandardMaterial({ color: "white", side: THREE.DoubleSide }); // material config of the dome
const Domo4 = new THREE.Mesh(geometryDomo4, materialDomo4);
scene.add(Domo4);
Domo4.position.x = 4.8;
Domo4.position.z = -2.8;




// prototype structure
// the structure is created from the dome to the other side of the prototype (intuitive?)

// cilinder 1 config (the material & color is for chemicals-explanation purposes?)

const cilinder1Geometry = new THREE.CylinderGeometry(1.4, 1.4, 5, 32, 1, false);
const cilinder1Material = new THREE.MeshStandardMaterial({ color: "#9ae522", metalness: 0.3, roughness: 0.7 });
const cilinder1 = new THREE.Mesh(cilinder1Geometry, cilinder1Material);
cilinder1.rotation.z = Math.PI / 2;
cilinder1.position.set(3.5, 1.3, 5);
scene.add(cilinder1);

// tube 1 config

const tube1Geometry = new THREE.CylinderGeometry(0.3, 0.3, 5.5, 32, 1, false);
const tube1Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube1 = new THREE.Mesh(tube1Geometry, tube1Material);
tube1.rotation.z = Math.PI / 2; 
tube1.position.set(-1.5, 1, 5.5); 
scene.add(tube1);

// tube 2 config

const tube2Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const tube2Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube2 = new THREE.Mesh(tube2Geometry, tube2Material);
tube2.position.set(-4.1, 2.4, 5.6); 
scene.add(tube2);

// tube 3 config

const tube3Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const tube3Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube3 = new THREE.Mesh(tube3Geometry, tube3Material);
tube3.rotation.z = Math.PI / 2; 
tube3.position.set(-4.9, 4, 5.5); 
scene.add(tube3)

// black thing config (catalyst?)

// base of the catalyst? config

const baseCatalystGeometry = new THREE.CylinderGeometry(0.3, .9, 1.2, 32, 1, false);
const baseCatalystMaterial = new THREE.MeshStandardMaterial({ color: "black", metalness: 0.3, roughness: 0.7 });
const baseCatalyst = new THREE.Mesh(baseCatalystGeometry, baseCatalystMaterial);
baseCatalyst.position.set(-6.1, 2.6, 5.7); 
baseCatalyst.rotation.x = -Math.PI ; 
scene.add(baseCatalyst);

// upper side of the catalyst? config

const upperCatalystGeometry = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const upperCatalystMaterial = new THREE.MeshStandardMaterial({ color: "black" });
const upperCatalyst = new THREE.Mesh(upperCatalystGeometry, upperCatalystMaterial);
upperCatalyst.position.set(-6, 3.9, 5.7); 
scene.add(upperCatalyst)

// under the catalyst? config

const underCatalystGeometry = new THREE.BoxGeometry(1, 0.4, 5);
const underCatalystMaterial = new THREE.MeshStandardMaterial({ color: "gris" });
const underCatalyst = new THREE.Mesh(underCatalystGeometry, underCatalystMaterial);
underCatalyst.position.set(-6, 0.7, 6.5); 
scene.add(underCatalyst)

// tube 4 config

const tube4Geometry = new THREE.CylinderGeometry(0.3, 0.3, 2, 32, 1, false);
const tube4Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube4 = new THREE.Mesh(tube4Geometry, tube4Material);
tube4.rotation.x = Math.PI / 2; 
tube4.position.set(-6, 3.9, 4); 
scene.add(tube4);

// synthesizer? config

const synthGeomtery = new THREE.SphereGeometry(1.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
const syntMaterial = new THREE.MeshStandardMaterial({ color: "#83a7eb", side: THREE.DoubleSide });
const synth = new THREE.Mesh(synthGeomtery, syntMaterial);
synth.position.set(-6, 3.2, 1.6); 
scene.add(synth);




// tube 5 config

const conne5Geometry = new THREE.CylinderGeometry(0.3, 0.3, 6, 32, 1, false);
const conne5Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne5 = new THREE.Mesh(conne5Geometry, conne5Material);
conne5.rotation.x = Math.PI / 2; 
conne5.rotation.z = Math.PI / 2; 
conne5.position.set(-3.5, 3.5, 1.75); 
scene.add(conne5);

// tube 6 config

const conne6Geometry = new THREE.CylinderGeometry(0.3, 0.3, 4, 32, 1, false);
const conne6Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne6 = new THREE.Mesh(conne6Geometry, conne6Material);
conne6.rotation.x = Math.PI / 2; 
conne6.position.set(-6, 3.9, -1.3); 
scene.add(conne6);

// cilinder 2 config

const gasGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const gasMaterial = new THREE.MeshStandardMaterial({ color: "#e0ed66", metalness: 0.3, roughness: 0.7 });
const gas = new THREE.Mesh(gasGeometry, gasMaterial);
gas.position.set(1, 1, 1.75);
scene.add(gas);

// tube 7 config

const conne7Geometry = new THREE.CylinderGeometry(0.3, 0.3, 3, 32, 1, false);
const conne7Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const conne7 = new THREE.Mesh(conne7Geometry, conne7Material);
conne7.rotation.x = Math.PI / 2; 
conne7.position.set(-6, 3.9, -1.3); 
scene.add(conne7);

// cilinder 3 config

const pypoGeometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const pypoMaterial = new THREE.MeshStandardMaterial({ color: "#fa61d1", metalness: 0.3, roughness: 0.7 });
const pypo = new THREE.Mesh(pypoGeometry, pypoMaterial);
pypo.position.set(-6, 1, -4.3);
scene.add(pypo);





// unnecesary elements (see what to do?)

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





const marsHouse = new THREE.Group();
const houseWallMaterial = new THREE.MeshStandardMaterial({ color: "#c89a75", roughness: 0.9 });
const houseRoofMaterial = new THREE.MeshStandardMaterial({ color: "#a9573e", roughness: 0.85 });
const houseLockMaterial = new THREE.MeshStandardMaterial({ color: "#83513f", metalness: 0.15, roughness: 0.75 });
const houseWindowMaterial = new THREE.MeshStandardMaterial({ color: "#55a9ba", emissive: "#18343a", metalness: 0.2, roughness: 0.35, side: THREE.DoubleSide });
const houseBody = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.05, 1.8, 12), houseWallMaterial);
houseBody.position.y = 1.1;
marsHouse.add(houseBody);

const houseRoof = new THREE.Mesh(
  new THREE.SphereGeometry(1.8, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  houseRoofMaterial
);
houseRoof.position.y = 2;
marsHouse.add(houseRoof);

const houseRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.09, 6, 16), houseLockMaterial);
houseRing.rotation.x = Math.PI / 2;
houseRing.position.y = 1.9;
marsHouse.add(houseRing);

const houseAirlock = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 1.3, 10), houseLockMaterial);
houseAirlock.rotation.z = Math.PI / 2;
houseAirlock.position.set(2.15, 0.75, 0);
marsHouse.add(houseAirlock);

const houseDoor = new THREE.Mesh(new THREE.CircleGeometry(0.43, 16), houseRoofMaterial);
houseDoor.rotation.y = Math.PI / 2;
houseDoor.position.set(2.82, 0.75, 0);
marsHouse.add(houseDoor);

const houseWindow = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), houseWindowMaterial);
houseWindow.rotation.y = Math.PI / 2;
houseWindow.position.set(1.82, 2.05, 0);
marsHouse.add(houseWindow);

const houseAntenna = new THREE.Mesh(
  new THREE.CylinderGeometry(0.035, 0.05, 1.1, 6),
  houseLockMaterial
);
houseAntenna.position.set(-0.45, 3.35, 0);
marsHouse.add(houseAntenna);

const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), houseWindowMaterial);
antennaTip.position.set(-0.45, 3.95, 0);
marsHouse.add(antennaTip);
marsHouse.position.set(9, 0, -6.5);
scene.add(marsHouse);

const rocket = new THREE.Group();
const rocketBodyMaterial = new THREE.MeshStandardMaterial({ color: "#f1eee5", metalness: 0.12, roughness: 0.5 });
const rocketRedMaterial = new THREE.MeshStandardMaterial({ color: "#c63832", metalness: 0.12, roughness: 0.55 });
const rocketWindowMaterial = new THREE.MeshStandardMaterial({ color: "#244a70", metalness: 0.35, roughness: 0.3 });
const rocketEngineMaterial = new THREE.MeshStandardMaterial({ color: "#555b60", metalness: 0.65, roughness: 0.4 });
const rocketBody = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 4.2, 16), rocketBodyMaterial);
rocketBody.position.y = 2.8;
rocket.add(rocketBody);

const rocketNose = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.7, 16), rocketRedMaterial);
rocketNose.position.y = 5.75;
rocket.add(rocketNose);

const rocketStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.59, 0.42, 16), rocketRedMaterial);
rocketStripe.position.y = 1.55;
rocket.add(rocketStripe);

const rocketEngine = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.48, 0.65, 12), rocketEngineMaterial);
rocketEngine.position.y = 0.6;
rocket.add(rocketEngine);

const rocketFinShape = new THREE.Shape();
rocketFinShape.moveTo(0.48, -0.55);
rocketFinShape.lineTo(1.08, -1.65);
rocketFinShape.lineTo(0.48, -1.65);
rocketFinShape.closePath();
const rocketFinGeometry = new THREE.ExtrudeGeometry(rocketFinShape, { depth: 0.12, bevelEnabled: false });

for (let index = 0; index < 3; index += 1) {
  const rocketFin = new THREE.Mesh(rocketFinGeometry, rocketRedMaterial);
  rocketFin.position.y = 1.45;
  rocketFin.rotation.y = (index * Math.PI * 2) / 3;
  rocket.add(rocketFin);
}

for (const height of [3.25, 4.05]) {
  const rocketWindow = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 10), rocketWindowMaterial);
  rocketWindow.scale.set(0.12, 1, 1);
  rocketWindow.position.set(0.59, height, 0);
  rocket.add(rocketWindow);
}

rocket.position.set(-6.8, 0, 7.8);
scene.add(rocket);

const figures = new THREE.Group();
const figureObjects = scene.children.filter((object) => object !== skyDome && !object.isLight);

for (const figure of figureObjects) {
  scene.remove(figure);
  figures.add(figure);
}

figures.scale.setScalar(3);
scene.add(figures);

figures.updateMatrixWorld(true);
const figureBounds = new THREE.Box3().setFromObject(figures);
const figureCenter = figureBounds.getCenter(new THREE.Vector3());
const figureCorners = [];
const cameraDirection = new THREE.Vector3(4, 2, 4).normalize(); // change of pov on x, y, z

for (const figure of figureObjects) {
  const meshBounds = new THREE.Box3().setFromObject(figure);

  for (let x = 0; x <= 1; x += 1) {
    for (let y = 0; y <= 1; y += 1) {
      for (let z = 0; z <= 1; z += 1) {
        figureCorners.push(new THREE.Vector3(
          x === 0 ? meshBounds.min.x : meshBounds.max.x,
          y === 0 ? meshBounds.min.y : meshBounds.max.y,
          z === 0 ? meshBounds.min.z : meshBounds.max.z
        ));
      }
    }
  }
}

function frameFigures() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  let closestDistance = figureBounds.getBoundingSphere(new THREE.Sphere()).radius + 1;
  let farthestDistance = closestDistance * 20;

  for (let iteration = 0; iteration < 24; iteration += 1) {
    const distance = (closestDistance + farthestDistance) / 2;
    camera.position.copy(figureCenter).addScaledVector(cameraDirection, distance);
    camera.lookAt(figureCenter);
    camera.updateMatrixWorld();

    const projectedExtent = Math.max(
      ...figureCorners.map((corner) => {
        const projectedCorner = corner.clone().project(camera);
        return Math.max(Math.abs(projectedCorner.x), Math.abs(projectedCorner.y));
      })
    );

    if (projectedExtent > 0.5) { // upper distance controller
      closestDistance = distance;
    } else {
      farthestDistance = distance;
    }
  }

  camera.position.copy(figureCenter).addScaledVector(cameraDirection, farthestDistance);
  camera.lookAt(figureCenter);
  camera.updateMatrixWorld();
}

frameFigures();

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

for (let index = 0; index < 84; index += 1) {
  const angle = index * 2.399963229728653;
  const radius = 14 + Math.sqrt(index / 83) * 25;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const size = 0.16 + (index % 4) * 0.06;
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
  frameFigures();
  renderer.setSize(window.innerWidth, window.innerHeight);
});