export function createDeepSky(
  renderer,
  scene,
  cosmosContent,
  compactDevice,
  GALAXY_OBJECTS,
  STAR_OBJECTS,
  register,
  orbitLines,
  surface,
) {
  const {
    mapFor,
    sphereGeometry,
    overviewSphere,
    surfaceMaterial,
    luminousSurface,
    atmosphere,
    previewLightPosition,
    randomStream,
    halo,
    starHalo,
  } = surface;
  const milkyWayGroup = new THREE.Group(),
    starsGroup = new THREE.Group(),
    universeGroup = new THREE.Group();
  cosmosContent.add(milkyWayGroup, starsGroup, universeGroup);
  const externalGalaxyNodes = [];
  const pointScale = { value: 1 };
  // A single draw per star population. Size and brightness come from a stable seeded distribution.
  function pointField(positions, colors, sizes, distant = false) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );
    geo.setAttribute("tint", new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute("diameter", new THREE.Float32BufferAttribute(sizes, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { pointScale, pixelRatio: { value: renderer.getPixelRatio() } },
      defines: distant ? { SKY: 1 } : {},
      vertexShader: `
        attribute vec3 tint; attribute float diameter; uniform float pointScale,pixelRatio;
        varying vec3 hue; varying float coverage;
        void main(){vec4 mv=modelViewMatrix*vec4(position,1.);
          #ifdef SKY
            float px=diameter*pixelRatio;
          #else
            float px=diameter*length(modelMatrix[0].xyz)*pointScale/max(1.,-mv.z);
          #endif
          gl_PointSize=clamp(px,1.,12.*pixelRatio); coverage=clamp(px,.13,1.);hue=tint;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `
        varying vec3 hue; varying float coverage;
        void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d); if(r>1.)discard;
          float a=(exp(-r*3.5)-.027)*coverage;gl_FragColor=vec4(hue,a);}`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return new THREE.Points(geo, mat);
  }
  const profiles = {
    milkyway: [4, 2.7, 0.27],
    andromeda: [2, 3.0, 0.2],
    triangulum: [3, 2.4, 0.12],
    pinwheel: [4, 2.7, 0.13],
    whirlpool: [2, 2.8, 0.15],
    sombrero: [0, 0, 0.32],
    m87: [0, 0, 0.46],
    lmc: [1, 2, 0.13],
  };
  function galaxyParticles(id, radius, seed) {
    const rand = randomStream(seed),
      [arms, spin, bulge] = profiles[id];
    const count =
      id === "milkyway"
        ? compactDevice
          ? 3200
          : 5600
        : compactDevice
          ? 600
          : 1050;
    const pos = [],
      col = [],
      sizes = [];
    const warm = [1, 0.86, 0.69],
      cool = [0.67, 0.79, 1],
      pale = [0.93, 0.94, 1];
    const bell = () => rand() + rand() + rand() - 1.5;
    for (let i = 0; i < count; i++) {
      const r = Math.pow(rand(), 0.83),
        a = rand() * Math.PI * 2;
      let x, y, z;
      const core = rand() < 0.2 || id === "m87";
      if (core) {
        const h = Math.pow(rand(), 1.8) * (id === "m87" ? 1 : bulge),
          cy = 2 * rand() - 1,
          side = Math.sqrt(1 - cy * cy);
        x = h * side * Math.cos(a);
        z = h * side * Math.sin(a);
        y = h * cy * (id === "m87" ? 0.78 : 0.49);
      } else if (id === "lmc") {
        x = bell() * 0.61;
        z = bell() * 0.29 + x * 0.17;
        y = bell() * 0.1;
      } else {
        let phase = a;
        if (arms && rand() < 0.78)
          phase =
            (2 * Math.PI * (i % arms)) / arms +
            spin * Math.log1p(3.2 * r) +
            bell() * 0.32;
        const radial =
          id === "sombrero" && rand() < 0.45 ? 0.62 + bell() * 0.11 : r;
        x = radial * Math.cos(phase);
        z = radial * Math.sin(phase);
        y = bell() * (0.019 + 0.064 * (1 - r));
      }
      pos.push(radius * x, radius * y, radius * z);
      const c = core ? warm : rand() < 0.59 ? cool : pale,
        bright = 0.45 + 0.55 * rand();
      col.push(c[0] * bright, c[1] * bright, c[2] * bright);
      sizes.push(radius * (0.005 + 0.014 * Math.pow(rand(), 4)));
    }
    return pointField(pos, col, sizes);
  }
  function assembleGalaxy(data, rad, seed) {
    const node = new THREE.Group();
    const disk = new THREE.Mesh(
      new THREE.CircleGeometry(rad, 64),
      new THREE.ShaderMaterial({
        uniforms: { lightMap: { value: mapFor("gal_" + data.id) } },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          uniform sampler2D lightMap;
          varying vec2 vUv;
          void main() {
            vec3 light = texture2D(lightMap, vUv).rgb;
            float peak = max(max(light.r, light.g), light.b);
            float radius = length(2.0 * vUv - 1.0);
            float coverage = peak * (1.0 - smoothstep(0.90, 1.0, radius));
            if (coverage <= 0.0039) discard;
            // Source-over compositing reconstructs the original light over black
            // and leaves the camera video visible through the dust and gaps.
            gl_FragColor = vec4(light / peak, coverage);
          }`,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending,
      }),
    );
    disk.rotation.x = -Math.PI / 2;
    node.add(disk, galaxyParticles(data.id, rad, seed));
    const glow = halo(
      starHalo,
      0xffdec2,
      rad * (data.type === "elliptical" ? 1.45 : 0.84),
    );
    node.add(glow);
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(rad * 0.3, 12, 8),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    node.add(hit);
    register(data, hit, "galaxy");
    return node;
  }
  const milkyWayDisk = assembleGalaxy(GALAXY_OBJECTS[0], 112, 645);
  milkyWayDisk.position.y = 10;
  milkyWayGroup.add(milkyWayDisk);
  const guidePoints = [];
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60;
    guidePoints.push(
      new THREE.Vector3(Math.cos(a) * 59, -0.5, Math.sin(a) * 59),
    );
  }
  const mwGuide = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(guidePoints),
    new THREE.LineBasicMaterial({
      color: 0x839db5,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    }),
  );
  milkyWayDisk.add(mwGuide);
  orbitLines.push(mwGuide);
  GALAXY_OBJECTS.slice(1).forEach((data, i) => {
    const node = assembleGalaxy(data, 40 * data.scale, 876 + i);
    node.position.fromArray(data.pos);
    node.rotation.fromArray(data.tilt);
    universeGroup.add(node);
    externalGalaxyNodes.push(node);
  });
  const tints = [0xffb89a, 0xe3ebff, 0xeaf0ff, 0xffedce, 0xffac79, 0xb4d0ff];
  STAR_OBJECTS.forEach((star, i) => {
    const mesh = new THREE.Mesh(overviewSphere, luminousSurface(tints[i]));
    mesh.scale.setScalar(star.size * 0.55);
    mesh.position.fromArray(star.pos);
    mesh.add(halo(starHalo, tints[i], 7.0));
    starsGroup.add(mesh);
    register(star, mesh, "star");
  });
  // Uniform solid-angle samples avoid an artificial star cluster above the observer.
  const skyField = (() => {
    const rand = randomStream(88241),
      pos = [],
      color = [],
      sizes = [];
    for (let i = 0; i < (compactDevice ? 970 : 1700); i++) {
      const cy = 2 * rand() - 1,
        ang = 2 * Math.PI * rand(),
        s = Math.sqrt(1 - cy * cy);
      pos.push(740 * s * Math.cos(ang), 740 * cy, 740 * s * Math.sin(ang));
      const t = rand(),
        v = 0.52 + rand() * 0.42;
      color.push(
        v * (t > 0.8 ? 0.88 : 1),
        v * (t < 0.15 ? 0.85 : 0.94),
        v * (t < 0.15 ? 0.7 : 1),
      );
      sizes.push(0.9 + 2.8 * Math.pow(rand(), 5));
    }
    return pointField(pos, color, sizes, true);
  })();
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(800, 32, 20),
    new THREE.MeshBasicMaterial({
      map: mapFor("sky"),
      color: 0x949cab,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  skyDome.renderOrder = -20;
  skyDome.rotation.set(0.41, 0.7, -0.77);
  scene.add(skyDome, skyField);
  // The landing preview reuses the same maps, shaders and geometry as the explorer.
  const previewScene = new THREE.Scene(),
    previewCamera = new THREE.PerspectiveCamera(37, 1, 0.05, 2000);
  const previewEarth = new THREE.Mesh(
    sphereGeometry,
    surfaceMaterial("earth", previewLightPosition),
  );
  previewEarth.rotation.order = "ZXY";
  previewEarth.rotation.set(0.12, 3.0, -0.17, "ZXY");
  previewEarth.add(atmosphere(previewLightPosition));
  previewScene.add(previewEarth);
  const previewMoon = new THREE.Mesh(
    sphereGeometry,
    surfaceMaterial("moon", previewLightPosition),
  );
  previewMoon.scale.setScalar(0.125);
  previewMoon.rotation.y = 1.65;
  previewScene.add(previewMoon);
  previewScene.add(skyDome.clone(), skyField.clone());
  previewCamera.position.z = 3.72;
  return {
    milkyWayGroup,
    starsGroup,
    universeGroup,
    milkyWayDisk,
    skyDome,
    skyField,
    pointScale,
    previewScene,
    previewCamera,
    previewEarth,
    previewMoon,
  };
}
