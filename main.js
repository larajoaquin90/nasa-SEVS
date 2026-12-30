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





// leaving all this on commet for now (taking out the original dome?)

/*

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

*/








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

const tube5Geometry = new THREE.CylinderGeometry(0.3, 0.3, 6, 32, 1, false);
const tube5Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube5 = new THREE.Mesh(tube5Geometry, tube5Material);
tube5.rotation.x = Math.PI / 2; 
tube5.rotation.z = Math.PI / 2; // to build the connectiong between the synthesizer? and cilinder 2
tube5.position.set(-3.5, 3.5, 1.75); 
scene.add(tube5);

// cilinder 2 config

const cilinder2Geometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const cilinder2Material = new THREE.MeshStandardMaterial({ color: "#e0ed66", metalness: 0.3, roughness: 0.7 });
const cilinder2 = new THREE.Mesh(cilinder2Geometry, cilinder2Material);
cilinder2.position.set(1, 1, 1.75);
scene.add(cilinder2);

// tube 6 config

const tube6Geometry = new THREE.CylinderGeometry(0.3, 0.3, 4, 32, 1, false);
const tube6Material = new THREE.MeshStandardMaterial({ color: "grey", metalness: 0.3, roughness: 0.7 });
const tube6 = new THREE.Mesh(tube6Geometry, tube6Material);
tube6.rotation.x = Math.PI / 2; 
tube6.position.set(-6, 3.9, -1.3); 
scene.add(tube6);

// cilinder 3 config

const cilinder3Geometry = new THREE.CylinderGeometry(1.5, 1.5, 6.5, 32, 1, false);
const cilinder3Material = new THREE.MeshStandardMaterial({ color: "#fa61d1", metalness: 0.3, roughness: 0.7 });
const cilinder3 = new THREE.Mesh(cilinder3Geometry, cilinder3Material);
cilinder3.position.set(-6, 1, -4.3);
scene.add(cilinder3);











// mars house config

// elements material config

const marsHouse = new THREE.Group();
const hwallMaterial = new THREE.MeshStandardMaterial({ color: "#c89a75" });
const hroofMaterial = new THREE.MeshStandardMaterial({ color: "#a9573e" });
const hlockMaterial = new THREE.MeshStandardMaterial({ color: "#83513f", metalness: 0.2 });
const hwindowMaterial = new THREE.MeshStandardMaterial({ color: "#55a9ba", emissive: "#18343a", metalness: 0.2, roughness: 0.35, side: THREE.DoubleSide });

// houseBody config

const houseBody = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.05, 1.8, 12), hwallMaterial);
houseBody.position.y = 1.1;
marsHouse.add(houseBody);

// houseRoof config
const roof = new THREE.Mesh(
  new THREE.SphereGeometry(1.8, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2),
  hroofMaterial
);
roof.position.y = 2;
marsHouse.add(roof);

// houseRing config

const ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.09, 6, 16), hlockMaterial);
ring.rotation.x = Math.PI / 2;
ring.position.y = 1.9;
marsHouse.add(ring);

// houseAirLock config

const airLock = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 1.3, 10), hlockMaterial);
airLock.rotation.z = Math.PI / 2;
airLock.position.set(2.15, 0.75, 0);
marsHouse.add(airLock);

// houseDoor config

const door = new THREE.Mesh(new THREE.CircleGeometry(0.43, 16), hroofMaterial);
door.rotation.y = Math.PI / 2;
door.position.set(2.82, 0.75, 0);
marsHouse.add(door);

// houseWindow config

const houseWindow = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), hwindowMaterial);
houseWindow.rotation.y = Math.PI / 2;
houseWindow.position.set(1.82, 2.05, 0);
marsHouse.add(houseWindow);

// houseAntenna config

const antenna = new THREE.Mesh(
  new THREE.CylinderGeometry(0.035, 0.05, 1.1, 6),
  hlockMaterial
);
antenna.position.set(-0.45, 3.35, 0);
marsHouse.add(antenna);

// houseAntennaCircle config

const antennaCircle = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), hwindowMaterial);
antennaCircle.position.set(-0.45, 3.95, 0);
marsHouse.add(antennaCircle);

// marsHouse position config
marsHouse.position.set(9, 0, -9);
marsHouse.rotation.y = -Math.PI / 1.35;
scene.add(marsHouse);

// creation of marsHouse2

const marsHouse2 = marsHouse.clone();
marsHouse2.position.set(10.5, 0.01, -6);
marsHouse2.rotation.y = -Math.PI / 2.75;
marsHouse2.scale.setScalar(0.5);
scene.add(marsHouse2);

// creation of marsHouse3

const marsHouse3 = marsHouse.clone();
marsHouse3.position.set(6.25, 0.01, -11);
marsHouse3.rotation.y = -Math.PI / 7.75;
marsHouse3.scale.setScalar(0.5);
scene.add(marsHouse3);











// rocket config

// elements material config

const rocket = new THREE.Group();
const rbodyMaterial = new THREE.MeshStandardMaterial({ color: "#f1eee5", metalness: 0.1, roughness: 0.5 });
const RedMaterial = new THREE.MeshStandardMaterial({ color: "#c63832", metalness: 0.1, roughness: 0.5 });
const rwindowMaterial = new THREE.MeshStandardMaterial({ color: "#244a70", metalness: 0.5, roughness: 0.5 });
const rengineMaterial = new THREE.MeshStandardMaterial({ color: "#555b60", metalness: 0.75, roughness: 0.5 });

// rockeyBody config

const rocketBody = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 4.5, 16), rbodyMaterial);
rocketBody.position.y = 2.8;
rocket.add(rocketBody);

// rocketNose config

const nose = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.8, 16), RedMaterial);
nose.position.y = 5.90;
rocket.add(nose);

// rocketStripe config

const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.4, 16), RedMaterial);
stripe.position.y = 1.5;
rocket.add(stripe);

// rokcketEngine config

const engine = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.65, 12), rengineMaterial);
engine.position.y = 0.6;
rocket.add(engine);

// rocketUnderShape config

const underShape = new THREE.Shape();
underShape.moveTo(0.5, -0.5);
underShape.lineTo(1, -1.75);
underShape.lineTo(0.5, -1.75);
underShape.closePath();
const underGeometry = new THREE.ExtrudeGeometry(underShape, { depth: 0.15, bevelEnabled: false });

// rocketUnderShape material config

for (let index = 0; index < 3; index += 1) {
  const under = new THREE.Mesh(underGeometry, RedMaterial);
  under.position.y = 1.5;
  under.rotation.y = (index * Math.PI * 2) / 3;
  rocket.add(under);
}

// rocketWindow config

for (const height of [3.25, 4]) {
  const rwindow = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), rwindowMaterial);
  rwindow.scale.set(0.12, 1, 1);
  rwindow.position.set(0.63, height, 0);
  rocket.add(rwindow);
}
 // rocket positiong config
 
rocket.position.set(3.25, 0, -11.25);
rocket.rotation.y = -Math.PI / 2;
scene.add(rocket);











// figures config (figures grouped together, figures scaled to fit the scene, new position of the camera in order to frame them)

const figures = new THREE.Group();
const figureObjects = scene.children.filter((object) => object !== skyDome && !object.isLight); // all the figures except skyDome and lights

for (const figure of figureObjects) {
  scene.remove(figure);
  figures.add(figure);
} // removes from scene, add it to the new figures group

figures.scale.setScalar(3.25); // setting the scale of the objects
scene.add(figures); // adding the new figures group to the scene


figures.updateMatrixWorld(true);
const figureBounds = new THREE.Box3().setFromObject(figures); // Box3 -> box that enclose all the figures (scaled elements in the scene)
const figureCenter = figureBounds.getCenter(new THREE.Vector3()); // center of Box3
const figureCorners = []; 
const cameraDirection = new THREE.Vector3(2, 2.5, 2).normalize(); // change of pov on x, y, z (it's basically a vector, so it needs to be normalized to have the unit length)

for (const figure of figureObjects) {
  const meshBounds = new THREE.Box3().setFromObject(figure); //  for every figure in Box3, it computes the min and max of the figure-corners
  // next for loop -> generates the 8 cornes of the 3D box that encloses the figure (min and max of x, y, z)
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
  camera.updateProjectionMatrix(); // updates the camera's projection with the new aspect ratio 

  let closestDistance = figureBounds.getBoundingSphere(new THREE.Sphere()).radius + 1; // +1 for margin to avoid clipping
  let farthestDistance = closestDistance * 20; // +20 for margin to avoid clipping

  for (let iteration = 0; iteration < 5; iteration += 1) { // the iteration largest-numbers controls the zoom (it can be updated or changed in another way though)
    const distance = (closestDistance + farthestDistance) / 2;
    camera.position.copy(figureCenter).addScaledVector(cameraDirection, distance);
    camera.lookAt(figureCenter);
    camera.updateMatrixWorld();

    // 
    const projectedExtent = Math.max( 
      ...figureCorners.map((corner) => {
        const projectedCorner = corner.clone().project(camera);
        return Math.max(Math.abs(projectedCorner.x), Math.abs(projectedCorner.y));
      })
    );

    if (projectedExtent > 1) { // upper distance controller
      closestDistance = distance;
    } else {
      farthestDistance = distance; // closer pov
    }
  }

  camera.position.copy(figureCenter).addScaledVector(cameraDirection, farthestDistance);
  camera.lookAt(figureCenter);
  camera.updateMatrixWorld();
}

frameFigures(); // runs new framing









// terrain config

// craters config

const craters = Array.from({ length: 20 }, (_, index) => {
  const angle = index * 2.539963229728653; // idk why this number lol
  const radius = 10 + Math.sqrt(index / 19) * 20;
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius, radius: 2 + (index % 5) * 0.25 };
});

function getTerrainHeight(x, z) {
  let height = Math.sin(x * 0.12 + Math.sin(z * 0.7)) * 0.28 + Math.cos(z * 0.16 - x * 0.08) * 0.18;
  height += Math.sin((x + z) * 0.5) * 0.275; // variations to the terrain

  for (const crater of craters) {
    const distance = Math.hypot(x - crater.x, z - crater.z);
    const bowl = Math.max(0, 1 - distance / crater.radius);
    const rim = Math.max(0, 1 - Math.abs(distance - crater.radius * 0.82) / (crater.radius * 0.18));
    height -= bowl * 2.5; // depth of each crater
    height += rim * 0.75; // height of rim 
  }

  return height;
}

// terrain geometry config

const terrainGeometry = new THREE.PlaneGeometry(80, 80, 120, 120); // changes on the width, length of the terrain in general and each segment (80x80 with 120x120 segments)
const terrainPositions = terrainGeometry.attributes.position;
const terrainColors = [];
const baseTerrainColor = new THREE.Color("#c8734e");

for (let index = 0; index < terrainPositions.count; index += 1) {
  const x = terrainPositions.getX(index);
  const z = -terrainPositions.getY(index); // in order for Y and Z to map after rotating them
  terrainPositions.setZ(index, getTerrainHeight(x, z));
  const grain = Math.sin(x * 3.75 + z * 2.5) * Math.cos(z * 5 - x * 1);
  const colorVariation = 0.9 + grain * 0.1 + Math.sin(x * 0.1 + z * 0.1) * 0.05;
  terrainColors.push(baseTerrainColor.r * colorVariation, baseTerrainColor.g * colorVariation, baseTerrainColor.b * colorVariation); // appending the three new float-colors to the array
}

terrainGeometry.setAttribute("color", new THREE.Float32BufferAttribute(terrainColors, 3));
terrainGeometry.computeVertexNormals();
const terrainMaterial = new THREE.MeshStandardMaterial({ 
  vertexColors: true,
  roughness: 1.2 
});
const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
terrain.rotation.x = -Math.PI / 2; // laying the vertical plane (y) onto the flat (x, z) ground
scene.add(terrain);











// rocks config

const rockGeometry = new THREE.IcosahedronGeometry(1.75, 0); // size, roughnes? of the rocks
const rockMaterials = ["#6f3a2b", "#82432f", "#965038"].map((color) => new THREE.MeshStandardMaterial({color}));

for (let index = 0; index < 85; index += 1) { // with the "index <" value, change the amount of rocks created in the scene
  const angle = index * 2.3;
  const radius = 14 + Math.sqrt(index / 83) * 25; // do not change, special? formula for the rock positioning in the scene
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const size = 0.15 + (index % 4) * 0.07; // change size of the rocks
  const rock = new THREE.Mesh(rockGeometry, rockMaterials[index % rockMaterials.length]);
  // do not change the following config ! (scale config)
  rock.scale.set(size, size * (0.7 + (index % 3) * 0.1), size * (0.75 + (index % 2) * 0.2));
  rock.position.set(x, getTerrainHeight(x, z) + size * 0.35, z);
  rock.rotation.set(index * 0.3, angle, index * 0.15);

  scene.add(rock); // adding the rocks to the scene
}










// rendering the scene

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera); // runs the scene through the camera into the web page
}
animate();

// dimensions change config

window.addEventListener('resize', () => {
  frameFigures();
  renderer.setSize(window.innerWidth, window.innerHeight);
});