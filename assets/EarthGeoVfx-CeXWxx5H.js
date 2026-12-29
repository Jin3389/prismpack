var m=Object.defineProperty;var b=(s,e,a)=>e in s?m(s,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):s[e]=a;var t=(s,e,a)=>b(s,typeof e!="symbol"?e+"":e,a);import{j as g,P as u,d as n,aP as w,M as l,ay as f}from"./three-CmCihHPk.js";import{c as x,Y as y}from"./ygoBokehShared-xzVh67xu.js";import"./index-CVPHAVF5.js";import"./BgmPlayer-B3KQUpjw.js";const h=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,M=`
precision highp float; float ppSq(float x){return x*x;}
uniform float uPhase;
uniform float uBurst;
uniform float uAlpha;
uniform float uTier, uLedge;
uniform float uAspect;
uniform float uOledBlack;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.02 + vec2(4.3, 6.1);
    a *= 0.5;
  }
  return v;
}
vec3 softShoulder(vec3 c) {
  float m = max(c.r, max(c.g, c.b));
  return c / (1.0 + m * 0.45);
}

// Asymmetric wind-sheared matte golden sand-ridge veil (pure dry sand + mineral mica, ZERO wet specular)
vec3 sandStratum(vec2 p, float nx, float baseY, float amp, float decay, float speed, float shift, float gain) {
  float drift = uPhase * speed;
  float warp = fbm(vec2(nx * 1.5 - drift * 0.35 + shift, uPhase * 0.08 + shift)) - 0.5;
  float ridgeY = baseY + sin(nx * 1.85 - drift * 0.24 + shift) * amp + warp * 0.14;
  float dy = p.y - ridgeY;

  float upperCut = 1.0 - smoothstep(-0.016, 0.052, dy);
  float lowerTail = exp(-max(0.0, -dy) * decay);
  float bodyEnv = upperCut * lowerTail;

  float fine = fbm(vec2(nx * 6.5 - drift * 1.35 + warp * 1.6 + shift, dy * 10.5));
  float gust = 0.52 + 0.48 * sin(nx * 3.1 - uPhase * 1.25 + shift * 2.0 + warp * 2.2);
  float silk = pow(max(0.0001, fine), 1.35) * 1.55 * gust;

  float crest = exp(-ppSq(dy / 0.020)) * (0.45 + 0.75 * fine) * gust;
  float mica = pow(max(0.0001, vnoise(vec2(nx * 28.0 - drift * 3.4 + shift * 8.0, p.y * 44.0))), 6.8) * crest;

  vec3 deepBronze = vec3(0.28, 0.14, 0.03);
  vec3 antiqueAmber = vec3(0.86, 0.56, 0.16);
  vec3 champagneSand = vec3(1.00, 0.90, 0.60);
  float hMix = clamp(1.0 + dy * 3.0, 0.0, 1.0);
  vec3 bodyCol = mix(deepBronze, antiqueAmber, smoothstep(0.06, 0.92, hMix));
  return (bodyCol * (bodyEnv * silk * 0.72) + mix(antiqueAmber, champagneSand, 0.68) * (crest * 0.62 + mica * 1.85)) * gain;
}

void main() {
  vec2 uv = vUv;
  vec2 centered = uv - vec2(0.5, 0.5);
  vec2 p = vec2(centered.x * uAspect, centered.y);
  float nx = centered.x * 2.0;

  float edgeFade = smoothstep(0.0, 0.07, uv.x) * (1.0 - smoothstep(0.93, 1.0, uv.x))
                 * smoothstep(0.0, 0.07, uv.y) * (1.0 - smoothstep(0.93, 1.0, uv.y));
  float bottomQuiet = smoothstep(0.08, 0.28, uv.y);
  float t3On = smoothstep(0.35, 0.68, uTier);
  float t4On = smoothstep(0.74, 0.98, uTier);

  // 1. Deep espresso-obsidian OLED desert night sky
  vec3 zenith = mix(vec3(0.014, 0.009, 0.005), vec3(0.002, 0.0015, 0.001), uOledBlack);
  vec3 horizon = mix(vec3(0.045, 0.024, 0.009), vec3(0.020, 0.010, 0.004), uOledBlack);
  vec3 col = mix(horizon, zenith, smoothstep(-0.55, 0.65, centered.y));

  // 2. Elevated golden sand-ridge strata (framed around mid/lower card, never buried behind bottom UI!)
  vec3 strata = sandStratum(centered, nx, -0.22 - uLedge, 0.048, 4.8, 0.42, 0.4, (0.66 + 0.34 * uTier)) * bottomQuiet;
  if (t3On > 0.01) {
    strata += sandStratum(centered, nx, 0.06, 0.056, 5.4, 0.54, 2.7, 0.58 * t3On) * bottomQuiet;
  }
  if (t4On > 0.01) {
    strata += sandStratum(centered, nx, 0.30, 0.042, 6.2, 0.36, 5.1, 0.46 * t4On) * bottomQuiet;
  }

  // 3. Sweeping diagonal golden desert-wind backlit dust shafts rising across the upper/mid flanks
  float windAxis = nx * 0.58 - centered.y * 0.82;
  float dustNoise = fbm(vec2(nx * 2.8 - uPhase * 0.42, centered.y * 3.2 - uPhase * 0.14));
  float gustWave = 0.54 + 0.46 * sin(nx * 2.8 - uPhase * 1.15);
  float shaftA = exp(-ppSq((windAxis + 0.18) / 0.26));
  float shaftB = exp(-ppSq((windAxis - 0.34) / 0.22)) * (0.45 + 0.55 * t3On);
  float shafts = (shaftA + shaftB) * (0.48 + 0.52 * dustNoise) * gustWave * smoothstep(0.14, 0.82, uv.y) * bottomQuiet;

  // 4. Twinkling warm golden desert night stars in calm upper velvet sky
  vec2 starGrid = floor(uv * vec2(24.0, 48.0));
  vec2 starUv = fract(uv * vec2(24.0, 48.0)) - 0.5;
  float starSeed = hash21(starGrid);
  float starMask = smoothstep(0.946, 0.995, starSeed);
  float starTwinkle = 0.28 + 0.72 * pow(0.5 + 0.5 * sin(uPhase * (2.0 + starSeed * 3.6) + starSeed * 37.0), 2.0);
  float stars = exp(-dot(starUv, starUv) * 64.0) * starMask * starTwinkle * smoothstep(0.42, 0.86, uv.y) * (0.45 + 0.55 * t3On);

  vec3 warmGold = vec3(0.95, 0.68, 0.24);
  vec3 champagne = vec3(1.00, 0.92, 0.68);
  col += strata * (0.85 + 0.45 * uBurst);
  col += mix(warmGold, champagne, 0.35) * shafts * (0.30 + 0.34 * uBurst + 0.16 * t4On);
  col += mix(warmGold, champagne, step(0.972, starSeed)) * stars * (0.85 + 0.35 * uBurst);

  col = softShoulder(col);
  col += (hash21(gl_FragCoord.xy + fract(uPhase)) - 0.5) / 255.0;

  float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
  float alpha = edgeFade * visRamp * (0.96 * uOledBlack + 0.04);
  gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 1.0));
}
`,v=`
precision highp float;
uniform float uPhase;
uniform float uBurst;
uniform float uAlpha;
uniform float uTier;
uniform float uBand;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
void main() {
  vec2 uv = vUv;
  float xEdge = smoothstep(0.0, 0.14, uv.x) * (1.0 - smoothstep(0.86, 1.0, uv.x));
  float yEdge = smoothstep(0.0, 0.18, uv.y) * (1.0 - smoothstep(0.82, 1.0, uv.y));

  float drift = uPhase * (0.72 + uBand * 0.25);
  float n1 = vnoise(vec2(uv.x * 5.2 - drift, uv.y * 3.8 + uBand * 3.1));
  float n2 = vnoise(vec2(uv.x * 11.5 - drift * 1.6 + n1 * 1.2, uv.y * 7.4));
  float arch = sin(uv.x * 3.14159) * 0.14 * (uBand > 0.5 ? -1.0 : 1.0) + (n1 - 0.5) * 0.14;
  float d = abs((uv.y - 0.5) - arch);

  float silkBody = exp(-pow(d / 0.17, 2.0)) * (0.45 + 0.55 * n2);
  float windLip = exp(-pow(d / 0.026, 2.0)) * (0.50 + 0.50 * n1);
  float mica = pow(max(0.0001, vnoise(vec2(uv.x * 36.0 - drift * 3.2, uv.y * 22.0))), 7.2) * silkBody * 2.2;
  float gustWave = 0.54 + 0.46 * sin(uv.x * 7.5 - uPhase * 2.0 + uBand * 2.4);

  vec3 ochreGold = vec3(0.88, 0.58, 0.18);
  vec3 champagne = vec3(1.00, 0.92, 0.64);
  vec3 col = ochreGold * silkBody * 0.72 + mix(ochreGold, champagne, 0.72) * (windLip * 0.85 + mica);
  float m = max(col.r, max(col.g, col.b));
  col = col / (1.0 + m * 0.42);

  float t4On = smoothstep(0.74, 0.98, uTier);
  float a = clamp((silkBody * 0.58 + windLip * 0.75 + mica * 0.6) * xEdge * yEdge * gustWave * uAlpha * (0.68 + 0.48 * uBurst + 0.24 * t4On), 0.0, 0.88);
  if (a < 0.006) discard;
  gl_FragColor = vec4(col * a, a);
}
`;class P{constructor(){t(this,"element","earth");t(this,"root",new g);t(this,"bgGeo");t(this,"bgMat");t(this,"bgMesh");t(this,"ribbonGeo");t(this,"ribbonLow");t(this,"ribbonLowMat");t(this,"ribbonHigh");t(this,"ribbonHighMat");t(this,"bokeh");t(this,"active",!1);t(this,"level",2);t(this,"flowPhase",0);this.root.name="EarthGeoVfx",this.root.visible=!1,this.bgGeo=new u(1,1),this.bgMat=new n({vertexShader:h,fragmentShader:M,transparent:!0,depthWrite:!1,blending:w,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uLedge:{value:0},uTier:{value:.5},uAspect:{value:.46},uOledBlack:{value:.92}}}),this.bgMesh=new l(this.bgGeo,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.ribbonGeo=new u(3.8,1.35),this.ribbonLowMat=new n({vertexShader:h,fragmentShader:v,transparent:!0,depthWrite:!1,blending:f,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uBand:{value:0}}}),this.ribbonLow=new l(this.ribbonGeo,this.ribbonLowMat),this.ribbonLow.position.set(0,-.58,-.82),this.ribbonLow.rotation.set(.16,.14,.22),this.ribbonLow.frustumCulled=!1,this.root.add(this.ribbonLow),this.ribbonHighMat=new n({vertexShader:h,fragmentShader:v,transparent:!0,depthWrite:!1,blending:f,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uBand:{value:1}}}),this.ribbonHigh=new l(this.ribbonGeo,this.ribbonHighMat),this.ribbonHigh.position.set(0,.78,-.74),this.ribbonHigh.rotation.set(-.14,-.18,.28),this.ribbonHigh.frustumCulled=!1,this.root.add(this.ribbonHigh);const e=x("rgba(255,248,220,0.98)","rgba(236,166,54,0.70)","rgba(140,74,14,0)",.32);this.bokeh=new y({count:76,fgCount:18,motion:"diagonal",style:"desert",primaryColor:[.92,.62,.18],secondaryColor:[1,.9,.6],coreColor:[1,.97,.88],baseSize:.2,speedScale:.95,seedOffset:53.7,atlas:e}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.ribbonLowMat.uniforms.uAlpha.value=0,this.ribbonHighMat.uniforms.uAlpha.value=0,this.bokeh.reset()}trigger(e,a,r){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;const o=e===4?1:e===3?.56:.16;this.bgMat.uniforms.uTier.value=o,this.bgMat.uniforms.uOledBlack.value=e===4?.98:e===3?.9:.7,this.ribbonLowMat.uniforms.uTier.value=o,this.ribbonHighMat.uniforms.uTier.value=o,this.bokeh.setTier(e===4?1:e===3?.74:.4,e===4?1:0)}update(e){if(!this.active)return;const a=Math.max(2.4,e.visHalfW*2.48),r=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(a,r,1),this.bgMat.uniforms.uLedge.value=e.profile?.078:0;const o=Math.min(1.1,e.visHalfW*2.28/3.8);this.ribbonLow.scale.setScalar(o),this.ribbonHigh.scale.setScalar(o*(this.level===4?1.06:.92));const d=.54+e.burstEnvelope*1.15;this.flowPhase+=Math.min(e.dt,.05)*d;const i=this.level>=3?Math.max(e.burstEnvelope,e.breathFloor)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(i<=.002&&e.age>.35){this.clear(!0);return}this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=i,this.bgMat.uniforms.uAspect.value=a/r;const c=Math.min(1,i*(this.level===4?2.05:1.65));this.ribbonLowMat.uniforms.uPhase.value=this.flowPhase,this.ribbonLowMat.uniforms.uBurst.value=e.burstEnvelope,this.ribbonLowMat.uniforms.uAlpha.value=c,this.ribbonHighMat.uniforms.uPhase.value=this.flowPhase+1.2,this.ribbonHighMat.uniforms.uBurst.value=e.burstEnvelope,this.ribbonHighMat.uniforms.uAlpha.value=this.level>=3?Math.min(1,i*(this.level===4?1.95:1.38)):0;const p=Math.min(1,i*(this.level===4?1.75:1.35));this.bokeh.update(this.flowPhase,p,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bgGeo.dispose(),this.bgMat.dispose(),this.ribbonGeo.dispose(),this.ribbonLowMat.dispose(),this.ribbonHighMat.dispose(),this.bokeh.dispose()}}export{P as EarthGeoVfx};
