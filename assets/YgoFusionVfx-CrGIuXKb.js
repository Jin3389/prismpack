var H=Object.defineProperty;var _=(v,e,t)=>e in v?H(v,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):v[e]=t;var i=(v,e,t)=>_(v,typeof e!="symbol"?e+"":e,t);import{j as E,P as M,d,D as F,aP as O,M as y,ay as x,C as A,B as I,K as h,aa as k,c as P}from"./three-CmCihHPk.js";import{dH as g}from"./index-Bp0oGCnW.js";import"./BgmPlayer-B3KQUpjw.js";const n=96,S=14,B=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,U=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uOledBlack;
  uniform float uAspect;
  uniform float uTier;
  uniform float uMergeFlash;
  varying vec2 vUv;

  float sq(float x) { return x * x; }
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(4.3, 7.1);
      a *= 0.5;
    }
    return v;
  }
  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }
  vec3 softShoulder(vec3 c, float k) {
    float m = max(c.r, max(c.g, c.b));
    return c / (1.0 + m * k);
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35) * 1.18, p.y * 0.90);
    float r = length(pa);
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    // Dual-arm marbled Polymerization swirl warping amber & cryo-cyan eddies into royal violet
    float twist = 2.45 / (r + 0.36) + uFlowPhase * 0.62;
    vec2 sp = rot2(twist) * pa;
    float wA = fbm3(sp * 3.0 + vec2(uFlowPhase * 0.14, -uFlowPhase * 0.10));
    float wB = fbm3(rot2(twist * 1.38) * pa * 4.4 + wA * 1.15);

    // Two opposing spiral phase arms via pure normalized Cartesian coordinates
    vec2 sDir = sp / max(length(sp), 0.001);
    float armMix = smoothstep(-0.62, 0.62, sDir.x + (wA - 0.5) * 0.72);
    float spiralRibbon = pow(max(0.0001, 1.0 - abs(sDir.y + (wB - 0.5) * 0.44)), 2.8);

    float ringMask = smoothstep(0.24, 0.56, r) * (1.0 - smoothstep(0.98, 1.48, r));
    float mergeRim = exp(-sq((r - mix(0.64, 0.44, uMergeFlash)) / 0.048)) * (0.36 + uMergeFlash * 0.85);
    float centerCalm = 1.0 - smoothstep(0.16, 0.54, r);

    vec3 deepIndigo = mix(vec3(0.018, 0.007, 0.036), vec3(0.003, 0.001, 0.008), uOledBlack);
    vec3 royalViolet = vec3(0.56, 0.22, 0.98);
    vec3 magenta = vec3(0.92, 0.30, 0.84);
    vec3 fusionAmber = vec3(1.00, 0.64, 0.24);
    vec3 fusionCyan = vec3(0.28, 0.88, 1.00);
    vec3 ivory = vec3(1.00, 0.94, 1.00);

    vec3 eddyTint = mix(fusionAmber, fusionCyan, armMix);
    float tierGain = mix(0.70, 1.14, uTier);
    vec3 col = deepIndigo;
    col += royalViolet * ringMask * (0.28 + 0.52 * wA) * tierGain;
    col += mix(royalViolet, magenta, wB) * spiralRibbon * ringMask * 0.56 * tierGain;
    // Opposing amber/cyan strands brightest on outer periphery before braiding into violet near the card
    float polarityFade = smoothstep(0.38, 0.84, r);
    col += eddyTint * spiralRibbon * ringMask * polarityFade * (0.38 + 0.34 * wB) * tierGain;
    col += mix(magenta, ivory, 0.48) * mergeRim * (0.65 + 0.35 * wB) * tierGain;

    col = mix(col, deepIndigo, centerCalm * 0.78);
    col = softShoulder(col * (0.58 + 0.54 * uEnv), 0.52);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.86, 0.992, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,G=`
  uniform float uAngle0;
  uniform float uOuterR;
  uniform float uInnerR;
  uniform float uSweep;
  uniform float uWidth;
  uniform float uAspectX;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    float s = uv.x;
    float side = (uv.y - 0.5) * 2.0;
    float theta = uAngle0 + s * uSweep;
    float rad = mix(uOuterR, uInnerR, pow(max(0.0001, s), 0.82));
    float taper = sin(s * 3.14159265);
    float w = uWidth * (0.22 + 0.78 * taper);
    vec3 pos = vec3(cos(theta) * (rad + side * w) * uAspectX, sin(theta) * (rad + side * w), 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,z=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uOuterCol;
  uniform vec3 uInnerCol;
  varying vec2 vUv;

  float sq(float x) { return x * x; }

  void main() {
    float s = vUv.x;
    float v = (vUv.y - 0.5) * 2.0;
    float ends = smoothstep(0.0, 0.22, s) * (1.0 - smoothstep(0.78, 1.0, s));
    if (ends < 0.005) discard;
    float spine = exp(-sq(v * 5.2));
    float veil = exp(-sq(v * 1.9));
    float pulse = 0.62 + 0.38 * sin(s * 10.5 - uFlowPhase * 3.8);

    vec3 grad = mix(uOuterCol, uInnerCol, smoothstep(0.18, 0.86, s));
    vec3 col = grad * (veil * 0.48 + spine * 0.88) * pulse;
    col += vec3(1.00, 0.94, 1.00) * spine * smoothstep(0.45, 0.88, s) * 0.55;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.55);

    float alpha = (spine * 0.78 + veil * 0.34) * ends * uAlpha;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,D=`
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
  varying float vSide;
  varying float vProgress;

  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float keep = tierKeep * fgKeep;

    float cyc = fract(aSeed * 3.9 + uFlowPhase * (0.095 + fract(aSeed * 6.3) * 0.085));
    float polarity = step(0.5, fract(aSeed * 7.7));
    float baseAng = polarity * 3.14159265 + (fract(aSeed * 5.1) - 0.5) * 1.35 + cyc * 2.55 + uFlowPhase * 0.36;
    float rFrac = aIsFg > 0.5 ? (0.87 + fract(aSeed * 8.9) * 0.13) : mix(1.22, 0.46, cyc);
    float x = cos(baseAng) * rFrac * uHalfW;
    float y = sin(baseAng) * rFrac * uHalfH * 0.88;
    float z = aIsFg > 0.5 ? 0.58 : (-0.80 - fract(aSeed * 4.7) * 0.14);

    vAlpha = sin(cyc * 3.14159265) * uAlpha * keep * (aIsFg > 0.5 ? 0.86 : 0.92);
    vSide = polarity;
    vProgress = cyc;

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float px = aSize * (aIsFg > 0.5 ? 162.0 : 134.0) * uDpr;
    gl_PointSize = keep > 0.01 ? clamp(px / max(-mvPos.z, 0.5), 2.0, 22.0) : 0.0;
  }
`,W=`
  precision highp float;
  varying float vAlpha;
  varying float vSide;
  varying float vProgress;

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float d2 = dot(p, p);
    if (d2 > 1.0) discard;
    float glow = exp(-d2 * 6.2);
    vec3 outer = mix(vec3(1.00, 0.66, 0.26), vec3(0.30, 0.90, 1.00), vSide);
    vec3 merged = vec3(0.84, 0.44, 1.00);
    vec3 col = mix(outer, merged, smoothstep(0.25, 0.85, vProgress));
    col = mix(col, vec3(1.00, 0.95, 1.00), glow * 0.62);
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`,V=[{minTier:2,angle0:.2,outerFrac:1.46,innerFrac:.72,sweep:2.35,speed:.56,width:.16,outerCol:[1,.64,.24],innerCol:[.78,.34,1],z:-.91},{minTier:2,angle0:3.34,outerFrac:1.46,innerFrac:.72,sweep:2.35,speed:.56,width:.16,outerCol:[.28,.88,1],innerCol:[.68,.32,1],z:-.89},{minTier:3,angle0:1.75,outerFrac:1.54,innerFrac:.8,sweep:2.6,speed:.42,width:.12,outerCol:[.96,.38,.84],innerCol:[1,.78,.46],z:-.86},{minTier:4,angle0:4.89,outerFrac:1.54,innerFrac:.8,sweep:2.6,speed:.42,width:.12,outerCol:[.46,.92,1],innerCol:[.96,.42,.9],z:-.83}];class j{constructor(){i(this,"root",new E);i(this,"bgMesh");i(this,"bgMat");i(this,"streams",[]);i(this,"moteMat");i(this,"disposables",[]);i(this,"active",!1);i(this,"level",2);i(this,"flowPhase",0);this.root.visible=!1;const e=new M(1,1);this.bgMat=new d({vertexShader:B,fragmentShader:U,uniforms:{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.86},uAspect:{value:.46},uTier:{value:0},uMergeFlash:{value:0}},transparent:!0,blending:O,depthWrite:!1,side:F}),this.bgMesh=new y(e,this.bgMat),this.bgMesh.position.set(0,0,-.98),this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const t=new M(1,1,52,1);this.disposables.push(t);for(const a of V){const s=new d({vertexShader:G,fragmentShader:z,uniforms:{uAngle0:{value:a.angle0},uOuterR:{value:1.8},uInnerR:{value:.9},uSweep:{value:a.sweep},uWidth:{value:a.width},uAspectX:{value:.86},uFlowPhase:{value:0},uAlpha:{value:0},uOuterCol:{value:new A(...a.outerCol)},uInnerCol:{value:new A(...a.innerCol)}},transparent:!0,blending:x,depthWrite:!1,side:F}),f=new y(t,s);f.position.z=a.z,f.visible=!1,this.root.add(f),this.streams.push({mesh:f,mat:s,spec:a}),this.disposables.push(s)}const c=new Float32Array(n*3),p=new Float32Array(n),r=new Float32Array(n),u=new Float32Array(n),m=new Float32Array(n);for(let a=0;a<n;a++){p[a]=g(a*15.9+4.3);const s=a>=n-S;m[a]=s?1:0,u[a]=s?.5:a/Math.max(1,n-S-1),r[a]=s?.14+g(a*6.1)*.13:.07+g(a*9.3)*.12}const l=new I;l.setAttribute("position",new h(c,3)),l.setAttribute("aSeed",new h(p,1)),l.setAttribute("aSize",new h(r,1)),l.setAttribute("aTierRank",new h(u,1)),l.setAttribute("aIsFg",new h(m,1)),this.moteMat=new d({vertexShader:D,fragmentShader:W,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uAllowFg:{value:0},uDpr:{value:1}},transparent:!0,blending:x,depthWrite:!1}),this.root.add(new k(l,this.moteMat)),this.disposables.push(l,this.moteMat)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uMergeFlash.value=0,this.moteMat.uniforms.uAlpha.value=0;for(const e of this.streams)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0}trigger(e,t,c){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,c=Math.max(e.burstEnvelope,t*1.16);if(c<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const p=Math.min(Math.max(e.dt,0),.05);this.flowPhase+=p*P.lerp(2.35,.88,e.breathBlend);const r=this.level===4,u=this.level>=3,m=r?1:u?.56:.16,l=P.clamp(e.age/.68,0,1),a=Math.sin(l*Math.PI),s=Math.max(2.4,e.visHalfW*2.48),f=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(s,f,1),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=c,this.bgMat.uniforms.uOledBlack.value=r?.985:u?.91:.82,this.bgMat.uniforms.uAspect.value=s/f,this.bgMat.uniforms.uTier.value=m,this.bgMat.uniforms.uMergeFlash.value=a;const w=Math.max(1.25,e.visHalfH*.58),C=e.visHalfW/Math.max(e.visHalfH*.62,.9),T=Math.max(e.burstEnvelope,t*.96);for(const o of this.streams){const b=this.level>=o.spec.minTier;o.mesh.visible=b,b&&(o.mat.uniforms.uAngle0.value=o.spec.angle0+this.flowPhase*o.spec.speed,o.mat.uniforms.uOuterR.value=w*o.spec.outerFrac,o.mat.uniforms.uInnerR.value=w*o.spec.innerFrac,o.mat.uniforms.uAspectX.value=C,o.mat.uniforms.uFlowPhase.value=this.flowPhase,o.mat.uniforms.uAlpha.value=T*(r?.92:u?.8:.7))}const R=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat.uniforms.uFlowPhase.value=this.flowPhase,this.moteMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.94,t*.9),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.06,this.moteMat.uniforms.uDensityCap.value=r?1:u?.72:.42,this.moteMat.uniforms.uAllowFg.value=r?1:0,this.moteMat.uniforms.uDpr.value=R}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{j as YgoFusionVfx};
