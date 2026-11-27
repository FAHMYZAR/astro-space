import { imageUrl } from "./texture-url.js";

export function createSurfaces(renderer) {
  const loader = new THREE.TextureLoader();
  const textures = new Map();
  function mapFor(key, onReady) {
    if (!textures.has(key)) {
      const map = loader.load(imageUrl(key), (texture) =>
        texture.dispatchEvent({ type: "decoded" }),
      );
      map.wrapS = THREE.RepeatWrapping;
      map.anisotropy = Math.min(2, renderer.capabilities.getMaxAnisotropy());
      textures.set(key, map);
    }
    const texture = textures.get(key);
    if (onReady) {
      if (texture.image) onReady(texture);
      else {
        const ready = () => {
          texture.removeEventListener("decoded", ready);
          onReady(texture);
        };
        texture.addEventListener("decoded", ready);
      }
    }
    return texture;
  }
  const solarLightPosition = { value: new THREE.Vector3() };
  const previewLightPosition = { value: new THREE.Vector3(-7, 5, 6) };
  const cloudOffset = { value: 0 };
  const sphereGeometry = new THREE.SphereGeometry(1, 64, 40);
  const overviewSphere = new THREE.SphereGeometry(1, 28, 18);
  const worldVertex = `
    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vViewPos;
    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 p = modelViewMatrix * vec4(position, 1.0);
      vViewPos = p.xyz;
      gl_Position = projectionMatrix * p;
    }`;
  function surfaceMaterial(id, light = solarLightPosition) {
    const earth = id === "earth";
    return new THREE.ShaderMaterial({
      defines: earth ? { EARTH: 1 } : {},
      uniforms: {
        surfaceMap: { value: mapFor(id === "earth" ? "earth" : id + "_small") },
        lightAt: light,
        layers: { value: earth ? mapFor("earth_layers") : null },
        cloudShift: cloudOffset,
      },
      vertexShader: worldVertex,
      fragmentShader: `
        uniform sampler2D surfaceMap;
        uniform vec3 lightAt;
        uniform sampler2D layers;
        uniform float cloudShift;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 n = normalize(vNormal), eye = normalize(-vViewPos);
          vec3 lightDir = normalize((viewMatrix * vec4(lightAt, 1.)).xyz - vViewPos);
          float daylight = dot(n, lightDir);
          float mu = clamp(dot(n,eye),0.,1.);
          float diffuse = pow(max(0., daylight),.62);
          vec3 base = texture2D(surfaceMap, vUv).rgb;
          vec3 color = base * (.10 + .94 * diffuse);
          #ifdef EARTH
            vec3 layersAt = texture2D(layers, vUv).rgb;
            vec2 cuv = vUv + vec2(cloudShift, 0.);
            float clouds = smoothstep(.055,.89,texture2D(layers,cuv).r) * .87;
            float shadow = texture2D(layers,cuv + vec2(.0018,.001)).r;
            color *= 1. - shadow * .23;
            color += vec3(1.,.75,.44) * pow(layersAt.g,1.07) * (1.-smoothstep(-.16,.14,daylight));
            float glint = pow(max(dot(reflect(-lightDir,n),eye),0.),30.);
            color += vec3(.17,.20,.22) * glint * layersAt.b * smoothstep(0.,.23,daylight);
            color = mix(color,vec3(.93,.955,.99) * (.055+.95*diffuse),clouds);
            color += vec3(.14,.36,.62)*pow(1.-mu,3.3)*smoothstep(-.25,.65,daylight);
          #endif
          gl_FragColor = vec4(color,1.);
        }`,
    });
  }
  function luminousSurface(tint) {
    return new THREE.ShaderMaterial({
      uniforms: {
        surfaceMap: { value: mapFor("sun_small") },
        tint: { value: new THREE.Color(tint) },
      },
      vertexShader: worldVertex,
      fragmentShader: `
        uniform sampler2D surfaceMap;
        uniform vec3 tint;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main(){
          float f=texture2D(surfaceMap,vUv).r;
          float mu=max(dot(normalize(vNormal),normalize(-vViewPos)),0.);
          float limb=.60+.40*pow(mu,.58);
          vec3 photosphere=mix(tint*.43, mix(tint,vec3(1.),.64),smoothstep(.26,.92,f));
          gl_FragColor=vec4(photosphere*limb*(.78+.28*f),1.);
        }`,
    });
  }
  function atmosphere(light) {
    const mat = new THREE.ShaderMaterial({
      uniforms: { lightAt: light },
      vertexShader: worldVertex,
      fragmentShader: `
        uniform vec3 lightAt; varying vec3 vNormal; varying vec3 vViewPos;
        void main(){
          vec3 n=normalize(vNormal),eye=normalize(-vViewPos);
          float rim=pow(max(0.,1.-abs(dot(n,eye))),10.);
          float day=smoothstep(-.20,.58,dot(n,normalize((viewMatrix*vec4(lightAt,1.)).xyz-vViewPos)));
          gl_FragColor=vec4(.24,.60,.95,rim*day*.54);
        }`,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shell = new THREE.Mesh(sphereGeometry, mat);
    shell.scale.setScalar(1.023);
    return shell;
  }
  function randomStream(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function makeHalo(solar) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = solar ? 256 : 64;
    const ctx = canvas.getContext("2d"),
      side = canvas.width,
      data = ctx.createImageData(side, side);
    for (let y = 0; y < side; y++)
      for (let x = 0; x < side; x++) {
        const dx = ((x + 0.5) / side) * 2 - 1,
          dy = ((y + 0.5) / side) * 2 - 1,
          r = Math.hypot(dx, dy),
          a = Math.atan2(dy, dx);
        const streamer =
          1 +
          0.14 * Math.cos(6 * a + 0.5) +
          0.08 * Math.sin(13 * a + 4 * r) +
          0.035 * Math.cos(31 * a);
        const fade = solar
          ? 0.52 * Math.exp((-Math.max(0, r - 0.49) * 13) / streamer) +
            0.095 * Math.exp((-Math.max(0, r - 0.48) * 5) / streamer)
          : 0.85 * Math.exp(-r * 7);
        const k = 4 * (y * side + x);
        data.data[k] = 255;
        data.data[k + 1] = solar ? 216 : 255;
        data.data[k + 2] = solar ? 163 : 255;
        data.data[k + 3] = Math.round(
          255 * fade * Math.min(1, Math.max(0, 1 - r) * 6),
        );
      }
    ctx.putImageData(data, 0, 0);
    return new THREE.CanvasTexture(canvas);
  }
  const sunHalo = makeHalo(true),
    starHalo = makeHalo(false);
  function halo(map, color, diameter) {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map,
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    sprite.scale.set(diameter, diameter, 1);
    return sprite;
  }
  function ringSystem(id) {
    const saturn = id === "saturn",
      inner = saturn ? 1.13 : 1.53,
      outer = saturn ? 2.3 : 2.04;
    const geo = new THREE.RingGeometry(inner, outer, 128);
    const mat = new THREE.ShaderMaterial({
      defines: saturn ? { SATURN: 1 } : {},
      uniforms: {
        ringMap: { value: saturn ? mapFor("ring") : null },
        lightAt: solarLightPosition,
        innerR: { value: inner },
        outerR: { value: outer },
        center: { value: new THREE.Vector3() },
        bodyRadius: { value: 1 },
      },
      vertexShader: `varying vec2 disk; varying vec3 world;
        void main(){disk=position.xy; vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `
        uniform sampler2D ringMap;uniform float innerR,outerR,bodyRadius;uniform vec3 lightAt,center;
        varying vec2 disk; varying vec3 world;
        void main(){
          float t=clamp((length(disk)-innerR)/(outerR-innerR),.001,.999);
          #ifdef SATURN
            vec4 c=texture2D(ringMap,vec2(t,.5)); c.rgb=min(c.rgb*1.45,vec3(.95));
          #else
            float a=max(.12*exp(-pow((t-.33)*55.,2.)),.42*exp(-pow((t-.92)*42.,2.)));
            a+=.16*exp(-pow((t-.59)*65.,2.));vec4 c=vec4(.58,.64,.66,a);
          #endif
          vec3 ray=normalize(lightAt-world),delta=center-world;
          float shadow=step(0.,dot(delta,ray))*(1.-smoothstep(.89,1.02,length(cross(delta,ray))/bodyRadius));
          c.rgb*=1.-shadow*.76; if(c.a<.018)discard;gl_FragColor=c;
        }`,
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = -Math.PI / 2;
    ring.onBeforeRender = () => {
      ring.getWorldPosition(mat.uniforms.center.value);
      mat.uniforms.bodyRadius.value = ring.matrixWorld.getMaxScaleOnAxis();
    };
    return ring;
  }
  return {
    mapFor,
    textures,
    solarLightPosition,
    previewLightPosition,
    cloudOffset,
    sphereGeometry,
    overviewSphere,
    surfaceMaterial,
    luminousSurface,
    atmosphere,
    ringSystem,
    randomStream,
    halo,
    sunHalo,
    starHalo,
  };
}
