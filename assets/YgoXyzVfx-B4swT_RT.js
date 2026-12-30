var k=Object.defineProperty;var G=(n,e,t)=>e in n?k(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var s=(n,e,t)=>G(n,typeof e!="symbol"?e+"":e,t);import{j as P,P as A,d as m,D,ay as g,M as R,aa as _,c as f,aP as U}from"./three-Dt-ddIHR.js";import{c as C,U as T,a as H,s as W,b as L,e as B,f as E}from"./vfxGlslShared-D5Awqc-U.js";import"./index-DUimglN_.js";import"./BgmPlayer-B3KQUpjw.js";const O=92,q=14,I=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uOledBlack;
  uniform float uAspect;
  uniform float uTier;
  uniform float uCollapse;
  varying vec2 vUv;

  ${B}
  ${E}

  void main() {
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35) * 1.18, p.y * 0.90);
    float r = length(pa);
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    // Seamless Cartesian logarithmic swirl (ZERO atan branch cut!)
    float swirlAng = -1.65 / (r + 0.38) - uFlowPhase * 0.34;
    vec2 sp = rot2(swirlAng) * pa;
    float nebula = fbm3(sp * 3.1 + vec2(uFlowPhase * 0.08, -uFlowPhase * 0.06));
    float filament = fbm3(rot2(swirlAng * 1.55) * pa * 5.4);

    // Event-horizon black interior framing the dark Xyz card with authoritative OLED gravity
    float horizonR = mix(0.46, 0.41, uCollapse);
    float diskDist = r - horizonR;
    float photonHair = exp(-sq(diskDist / 0.011));
    float innerRim = exp(-sq((diskDist - 0.03) / 0.055));
    float outerAccretion = exp(-sq((diskDist - 0.14) / 0.22)) * smoothstep(horizonR - 0.03, horizonR + 0.06, r);
    float eclipseVoid = 1.0 - smoothstep(horizonR - 0.06, horizonR + 0.03, r);

    // Relativistic Doppler brightening sweeping smoothly around the accretion rim
    vec2 dir = pa / max(r, 0.001);
    vec2 dopAxis = vec2(cos(uFlowPhase * 0.42), sin(uFlowPhase * 0.42));
    float doppler = 0.56 + 0.44 * dot(dir, dopAxis);
    float counterDop = 0.62 + 0.38 * dot(dir, -dopAxis * 0.9);

    vec3 obsidian = mix(vec3(0.014, 0.011, 0.009), vec3(0.001, 0.001, 0.002), uOledBlack);
    vec3 smokedBronze = vec3(0.32, 0.20, 0.06);
    vec3 antiqueGold = vec3(0.88, 0.62, 0.18);
    vec3 moltenGold = vec3(1.00, 0.80, 0.32);
    vec3 ivoryCore = vec3(1.00, 0.96, 0.86);

    float tierGain = mix(0.68, 1.12, uTier);
    vec3 col = obsidian;
    col += smokedBronze * outerAccretion * (0.34 + 0.72 * nebula) * counterDop * tierGain;
    col += antiqueGold * outerAccretion * smoothstep(0.46, 0.86, filament) * 0.48 * doppler * tierGain;
    col += moltenGold * innerRim * (0.42 + 0.48 * filament) * doppler * (0.78 + 0.35 * uTier);
    col += ivoryCore * photonHair * (0.68 + 0.52 * doppler + uCollapse * 0.42) * tierGain;

    // Subtle secondary tilted shadow-gold halo ring peeking out at top/bottom corners on T3/T4
    vec2 tiltP = rot2(-0.46) * pa * vec2(0.86, 1.72);
    float tiltR = length(tiltP);
    float tiltBand = exp(-sq((tiltR - 0.58) / 0.024)) * smoothstep(horizonR, horizonR + 0.12, r);
    col += mix(antiqueGold, moltenGold, 0.5) * tiltBand * (0.28 + 0.34 * filament) * uTier;

    // Keep the heart behind the card pure abyssal black
    col = mix(col, obsidian, eclipseVoid * 0.94);

    // Sparse crisp cosmic stars embedded in the deep outer black frame (like Xyz card borders)
    vec2 cell = floor(pa * 28.0);
    vec2 loc = fract(pa * 28.0) - 0.5;
    float sSeed = hash21(cell);
    float starMask = step(0.958, sSeed) * smoothstep(horizonR + 0.08, horizonR + 0.42, r);
    vec2 jOff = (vec2(hash21(cell + 13.7), hash21(cell + 29.1)) - 0.5) * 0.64;
    float starPt = exp(-dot(loc - jOff, loc - jOff) * 105.0);
    float twinkle = 0.40 + 0.60 * sin(uFlowPhase * (1.4 + fract(sSeed * 17.0) * 2.1) + sSeed * 51.0);
    col += mix(ivoryCore, moltenGold, fract(sSeed * 5.3) * 0.55) * starPt * starMask * twinkle * 0.58;

    col = softShoulder(col * (0.58 + 0.56 * uEnv), 0.50);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.88, 0.996, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,V=`
  uniform float uRx;
  uniform float uRy;
  uniform float uHeadAngle;
  uniform float uTrailLen;
  uniform float uDir;
  uniform float uWidth;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // s = 1 at the Overlay Unit head, fading backward to s = 0
    float s = uv.x;
    float side = (uv.y - 0.5) * 2.0;
    float theta = uHeadAngle - uDir * (1.0 - s) * uTrailLen;
    vec2 center = vec2(cos(theta) * uRx, sin(theta) * uRy);
    vec2 tang = normalize(vec2(-sin(theta) * uRx, cos(theta) * uRy) + vec2(1e-5, 0.0));
    vec2 norm = vec2(-tang.y, tang.x);
    float w = uWidth * pow(max(0.0001, s), 1.35);
    vec2 pos = center + norm * side * w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 0.0, 1.0);
  }
`,Z=`
  precision highp float;
  uniform float uAlpha;
  uniform float uFlowPhase;
  uniform float uSeed;
  varying vec2 vUv;

  float sq(float x) { return x * x; }

  void main() {
    float s = vUv.x;
    float v = (vUv.y - 0.5) * 2.0;
    float along = pow(max(0.0001, s), 2.15) * (1.0 - smoothstep(0.95, 1.0, s));
    float core = exp(-sq(v * 3.8));
    float halo = exp(-sq(v * 1.55));
    float shimmer = 0.78 + 0.22 * sin(s * 14.0 - uFlowPhase * 3.6 + uSeed * 7.1);

    vec3 bronze = vec3(0.76, 0.46, 0.12);
    vec3 gold = vec3(1.00, 0.78, 0.26);
    vec3 whiteGold = vec3(1.00, 0.96, 0.84);
    vec3 col = mix(bronze, gold, s) * halo * 0.58 + whiteGold * core * (0.45 + 0.55 * s);
    col = col * shimmer;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.55);

    float alpha = (core * 0.66 + halo * 0.34) * along * uAlpha;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,j=`
  precision highp float;
  uniform float uAlpha;
  uniform float uFlowPhase;
  uniform float uSeed;
  varying vec2 vUv;

  float sq(float x) { return x * x; }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float pulse = 0.88 + 0.12 * sin(uFlowPhase * 2.8 + uSeed * 6.3);
    float sphere = 1.0 - smoothstep(0.18, 0.30, r);
    // Fake top-left luminous highlight crest inside the orb
    float crest = exp(-dot(p - vec2(-0.07, 0.08), p - vec2(-0.07, 0.08)) * 52.0);
    float innerRim = exp(-sq((r - 0.25) / 0.055));
    float corona = exp(-r * r * 6.2) * (1.0 - smoothstep(0.72, 1.0, r));
    float flare = (1.0 / (1.0 + sq(p.y * 18.0) + sq(p.x * 2.6))) * exp(-r * r * 3.8) * 0.55;

    vec3 deepGold = vec3(0.92, 0.58, 0.14);
    vec3 molten = vec3(1.00, 0.82, 0.34);
    vec3 ivory = vec3(1.00, 0.97, 0.88);

    vec3 col = deepGold * corona * 0.85;
    col += molten * (innerRim * 0.95 + sphere * 0.82 + flare);
    col += ivory * (sphere * 0.72 + crest * 1.10 + flare * 0.55);
    col = col * pulse;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);

    float alpha = clamp((sphere + innerRim * 0.72 + corona * 0.78 + flare) * uAlpha, 0.0, 0.98);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,X=`
  attribute float aSeed;
  attribute float aSize;
  attribute float aTierRank;
  attribute float aIsFg;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uDensityCap;
  uniform float uAllowFg;
  uniform float uDpr;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float keep = tierKeep * fgKeep;

    float cyc = fract(aSeed * 4.31 + uFlowPhase * (0.055 + fract(aSeed * 6.7) * 0.065));
    float baseAng = aSeed * 6.28318 * 3.7 + uFlowPhase * (0.24 + fract(aSeed * 3.9) * 0.20);
    float radX = aIsFg > 0.5
      ? (0.86 + fract(aSeed * 5.9) * 0.14) * uHalfW
      : mix(1.18, 0.52, cyc) * uHalfW;
    float radY = aIsFg > 0.5
      ? (0.58 + fract(aSeed * 8.7) * 0.40) * uHalfH
      : mix(1.06, 0.44, cyc) * uHalfH;
    float x = cos(baseAng) * radX;
    float y = sin(baseAng) * radY;
    float z = aIsFg > 0.5 ? 0.58 : (-0.81 - fract(aSeed * 4.7) * 0.14);

    float env = sin(cyc * 3.14159265);
    float twinkle = 0.48 + 0.52 * sin(uFlowPhase * (2.0 + fract(aSeed * 11.3) * 2.2) + aSeed * 27.0);
    vAlpha = env * twinkle * uAlpha * keep * (aIsFg > 0.5 ? 0.84 : 0.92);
    vWarm = fract(aSeed * 9.7);

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float px = aSize * (aIsFg > 0.5 ? 160.0 : 132.0) * uDpr;
    gl_PointSize = keep > 0.01 ? clamp(px / max(-mvPos.z, 0.5), 2.0, 22.0) : 0.0;
  }
`,K=`
  precision highp float;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float d2 = dot(p, p);
    if (d2 > 1.0) discard;
    float glow = exp(-d2 * 6.5);
    vec3 tint = mix(vec3(0.92, 0.64, 0.18), vec3(1.00, 0.90, 0.58), vWarm);
    vec3 col = mix(tint, vec3(1.00, 0.97, 0.88), glow * 0.65);
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`,N=[{minTier:2,rxFrac:1.02,ryFrac:.72,trailLen:1.48,dir:1,speed:.52,tiltZ:.48,orbScale:.44,tailWidth:.125,phase0:.6,delay:.04,z:-.9},{minTier:2,rxFrac:1,ryFrac:.74,trailLen:1.42,dir:1,speed:.46,tiltZ:-.52,orbScale:.41,tailWidth:.118,phase0:3.7,delay:.12,z:-.87},{minTier:3,rxFrac:.9,ryFrac:.86,trailLen:1.36,dir:-1,speed:.4,tiltZ:.94,orbScale:.38,tailWidth:.108,phase0:2.1,delay:.21,z:-.84},{minTier:4,rxFrac:1.08,ryFrac:.82,trailLen:1.56,dir:-1,speed:.35,tiltZ:-.96,orbScale:.46,tailWidth:.13,phase0:5.2,delay:.29,z:-.81}];class ae{constructor(){s(this,"root",new P);s(this,"bgMesh");s(this,"bgMat");s(this,"orbs",[]);s(this,"dustMat");s(this,"disposables",[]);s(this,"active",!1);s(this,"level",2);s(this,"flowPhase",0);this.root.visible=!1;const e=C(this.root,this.disposables,I,{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.88},uAspect:{value:.46},uTier:{value:0},uCollapse:{value:0}},-.98,U,T);this.bgMesh=e.mesh,this.bgMat=e.mat;const t=new A(1,1,48,1),c=new A(1,1);this.disposables.push(t,c);for(const o of N){const l=new P;l.rotation.z=o.tiltZ,l.position.z=o.z,l.visible=!1;const i=new m({vertexShader:V,fragmentShader:Z,transparent:!0,blending:g,depthWrite:!1,side:D,uniforms:{uRx:{value:1.2},uRy:{value:.9},uHeadAngle:{value:o.phase0},uTrailLen:{value:o.trailLen},uDir:{value:o.dir},uWidth:{value:o.tailWidth},uAlpha:{value:0},uFlowPhase:{value:0},uSeed:{value:o.phase0}}}),p=new R(t,i),u=new m({vertexShader:T,fragmentShader:j,uniforms:{uAlpha:{value:0},uFlowPhase:{value:0},uSeed:{value:o.phase0}},transparent:!0,blending:g,depthWrite:!1}),r=new R(c,u);r.scale.set(o.orbScale,o.orbScale,1),r.position.z=.005,l.add(p,r),this.root.add(l),this.orbs.push({pivot:l,tailMat:i,orbMesh:r,orbMat:u,spec:o}),this.disposables.push(i,u)}const h=H(O,q,19.1,2.7,7.3,.14,.14,11.7,.065,.12);this.dustMat=new m({vertexShader:X,fragmentShader:K,transparent:!0,blending:g,depthWrite:!1,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uAllowFg:{value:0},uDpr:{value:1}}}),this.root.add(new _(h,this.dustMat)),this.disposables.push(h,this.dustMat)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uCollapse.value=0,this.dustMat.uniforms.uAlpha.value=0;for(const e of this.orbs)e.pivot.visible=!1,e.tailMat.uniforms.uAlpha.value=0,e.orbMat.uniforms.uAlpha.value=0}trigger(e,t,c){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,c=Math.max(e.burstEnvelope,t*1.18);if(c<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const h=Math.min(Math.max(e.dt,0),.05),o=f.lerp(2.45,.85,e.breathBlend);this.flowPhase+=h*o;const l=this.level===4,i=this.level>=3,p=l?1:i?.58:.16,u=l?.996:i?.94:.84,r=f.clamp(e.age/.55,0,1),z=Math.sin(r*Math.PI)*(1-r*.45);W(this.bgMesh,this.bgMat,e),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=c,this.bgMat.uniforms.uOledBlack.value=u,this.bgMat.uniforms.uTier.value=p,this.bgMat.uniforms.uCollapse.value=z;const b=Math.max(1.06,e.visHalfW*1.08);for(const a of this.orbs){if(this.level<a.spec.minTier){a.pivot.visible=!1;continue}const w=f.clamp((e.age-a.spec.delay)/.4,0,1),v=1-Math.pow(1-w,3);a.pivot.visible=w>.005;const x=f.lerp(1.26,1,v),y=b*a.spec.rxFrac*x,F=b*a.spec.ryFrac*(e.visHalfH/Math.max(e.visHalfW*1.68,1.2))*x,d=a.spec.phase0+this.flowPhase*a.spec.speed*a.spec.dir,M=Math.max(e.burstEnvelope,t*1.05)*v*(l?.98:i?.88:.78);a.tailMat.uniforms.uRx.value=y,a.tailMat.uniforms.uRy.value=F,a.tailMat.uniforms.uHeadAngle.value=d,a.tailMat.uniforms.uAlpha.value=M*.86,a.tailMat.uniforms.uFlowPhase.value=this.flowPhase,a.orbMesh.position.set(Math.cos(d)*y,Math.sin(d)*F,.005),a.orbMesh.rotation.z=-a.spec.tiltZ;const S=a.spec.orbScale*(.72+.28*v);a.orbMesh.scale.set(S,S,1),a.orbMat.uniforms.uAlpha.value=M,a.orbMat.uniforms.uFlowPhase.value=this.flowPhase}L(this.dustMat,this.flowPhase,Math.max(e.burstEnvelope*.9,t*.86),e,1.05,l,i,.4)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{ae as YgoXyzVfx};
