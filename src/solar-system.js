export function createSolarSystem(
  cosmosContent,
  compactDevice,
  SOLAR_OBJECTS,
  surface,
) {
  const {
    mapFor,
    textures,
    sphereGeometry,
    overviewSphere,
    surfaceMaterial,
    luminousSurface,
    atmosphere,
    solarLightPosition,
    halo,
    sunHalo,
    ringSystem,
    randomStream,
  } = surface;
  const solarGroup = new THREE.Group();
  cosmosContent.add(solarGroup);
  const clickableMeshes = [];
  const objectRegistry = {};
  const planetNodes = [];
  const orbitLines = [];
  const lean = {
    mercury: 0.03,
    venus: 177.4,
    earth: 23.44,
    mars: 25.2,
    jupiter: 3.13,
    saturn: 26.73,
    uranus: 97.8,
    neptune: 28.3,
  };
  const flattening = {
    jupiter: 0.935,
    saturn: 0.902,
    uranus: 0.977,
    neptune: 0.983,
  };
  const spinRates = {
    mercury: 0.04,
    venus: 0.022,
    earth: 0.12,
    mars: 0.117,
    jupiter: 0.29,
    saturn: 0.27,
    uranus: 0.17,
    neptune: 0.18,
  };
  let moonPivot, sunMesh, moonMesh;
  const moonData = {
    id: "moon",
    name: "Bulan",
    category: "Satelit alami Bumi",
    color: "#aaa9a6",
    radius: 0.31,
    approachDist: 2,
    desc: "Dataran basal gelap dan dataran tinggi yang dipenuhi kawah membentuk pola khas Bulan. Rotasi sinkron membuat belahan yang sama selalu menghadap Bumi.",
    metrics: [
      { label: "Diameter", value: "~3.475 km" },
      { label: "Jarak rata-rata ke Bumi", value: "384.400 km" },
      { label: "Periode orbit", value: "27,3 hari" },
      { label: "Jenis", value: "Satelit berbatu" },
    ],
  };
  function register(data, mesh, type) {
    const world = new THREE.Vector3();
    mesh.userData.id = data.id;
    clickableMeshes.push(mesh);
    objectRegistry[data.id] = {
      data,
      mesh,
      groupType: type,
      getWorldPos: () => mesh.getWorldPosition(world),
    };
  }
  const sunTint = 0xffbd65;
  SOLAR_OBJECTS.forEach((obj, idx) => {
    const sun = obj.id === "sun";
    const mesh = new THREE.Mesh(
      overviewSphere,
      sun ? luminousSurface(sunTint) : surfaceMaterial(obj.id),
    );
    if (sun) {
      mesh.scale.setScalar(obj.radius);
      mesh.add(halo(sunHalo, 0xffe7cf, 4.05));
      solarGroup.add(mesh);
      sunMesh = mesh;
    } else {
      const pivot = new THREE.Group(),
        holder = new THREE.Group(),
        axis = new THREE.Group();
      pivot.rotation.y = idx * 1.15;
      holder.position.x = obj.orbitRadius;
      holder.rotation.y = -pivot.rotation.y;
      axis.rotation.z = THREE.MathUtils.degToRad(lean[obj.id]);
      axis.scale.setScalar(obj.radius);
      mesh.scale.y = flattening[obj.id] || 1;
      if (obj.id === "earth") {
        mesh.rotation.y = 2.82;
        const air = atmosphere(solarLightPosition);
        air.geometry = overviewSphere;
        mesh.add(air);
      }
      axis.add(mesh);
      if (obj.hasRings || obj.hasThinRing) axis.add(ringSystem(obj.id));
      if (obj.hasMoon) {
        moonPivot = new THREE.Group();
        moonPivot.rotation.z = 0.09;
        moonMesh = new THREE.Mesh(overviewSphere, surfaceMaterial("moon"));
        moonMesh.position.x = 4.2;
        moonMesh.scale.setScalar(0.31);
        moonPivot.rotation.y = 1.9;
        moonPivot.add(moonMesh);
        holder.add(moonPivot);
        register(moonData, moonMesh, "solar");
      }
      holder.add(axis);
      pivot.add(holder);
      solarGroup.add(pivot);
      planetNodes.push({
        pivot,
        holder,
        mesh,
        speed: obj.orbitSpeed,
        rotation: spinRates[obj.id],
      });
      const pts = [];
      for (let i = 0; i < 144; i++) {
        const a = (i * Math.PI) / 72;
        pts.push(
          new THREE.Vector3(
            Math.cos(a) * obj.orbitRadius,
            0,
            Math.sin(a) * obj.orbitRadius,
          ),
        );
      }
      const line = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({
          color: obj.id === "earth" ? 0x8eaeb4 : 0x9ca6ac,
          transparent: true,
          opacity: obj.id === "earth" ? 0.28 : 0.14,
          depthWrite: false,
        }),
      );
      solarGroup.add(line);
      orbitLines.push(line);
    }
    register(obj, mesh, "solar");
  });
  // The belt is one instanced draw. Individual rough polyhedra share the same mesh and material.
  const belt = (() => {
    const random = randomStream(53),
      count = compactDevice ? 290 : 510;
    const geo = new THREE.IcosahedronGeometry(1, 0);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      const f = 0.86 + 0.19 * Math.sin(x * 13 + y * 5 + z * 11);
      pos.setXYZ(i, x * f, y * f, z * f);
    }
    geo.computeVertexNormals();
    const rocks = new THREE.InstancedMesh(
      geo,
      new THREE.MeshLambertMaterial({ color: 0x8c8983 }),
      count,
    );
    const sample = new THREE.Object3D(),
      color = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const a = 2 * Math.PI * random(),
        r = 21.2 + (random() + random()) * 1.8;
      sample.position.set(
        Math.cos(a) * r,
        (random() - 0.5) * 0.92,
        Math.sin(a) * r,
      );
      const s = 0.03 + 0.115 * Math.pow(random(), 3.2);
      sample.scale.set(s * (0.72 + random()), s * (0.64 + 0.45 * random()), s);
      sample.rotation.set(random() * 6, random() * 6, random() * 6);
      sample.updateMatrix();
      rocks.setMatrixAt(i, sample.matrix);
      const v = 0.45 + random() * 0.39;
      color.setRGB(v, v * (0.87 + random() * 0.12), v * 0.85);
      rocks.setColorAt(i, color);
    }
    solarGroup.add(rocks);
    return rocks;
  })();
  // Keep small overview maps resident. Only the current target gets its inspection map.
  let inspectedKey = null,
    detailedMesh = null;
  function setInspectionMap(id) {
    const nextMesh = objectRegistry[id]?.mesh || null;
    if (detailedMesh !== nextMesh) {
      if (detailedMesh) {
        detailedMesh.geometry = overviewSphere;
        if (detailedMesh.userData.id === "earth")
          detailedMesh.children[0].geometry = overviewSphere;
      }
      if (nextMesh) {
        nextMesh.geometry = sphereGeometry;
        if (id === "earth") nextMesh.children[0].geometry = sphereGeometry;
      }
      detailedMesh = nextMesh;
    }
    const key =
      id && objectRegistry[id]?.groupType === "solar" && id !== "earth"
        ? id
        : null;
    if (key === inspectedKey) return;
    if (inspectedKey) {
      objectRegistry[inspectedKey].mesh.material.uniforms.surfaceMap.value =
        mapFor(inspectedKey + "_small");
      textures.get(inspectedKey).dispose();
      textures.delete(inspectedKey);
    }
    inspectedKey = key;
    if (key)
      mapFor(key, (texture) => {
        if (inspectedKey === key && textures.get(key) === texture) {
          objectRegistry[key].mesh.material.uniforms.surfaceMap.value = texture;
        }
      });
  }
  return {
    solarGroup,
    objectRegistry,
    clickableMeshes,
    orbitLines,
    planetNodes,
    moonPivot,
    moonData,
    sunMesh,
    belt,
    setInspectionMap,
    register,
  };
}
