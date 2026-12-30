var y=Object.defineProperty;var P=(h,e,a)=>e in h?y(h,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):h[e]=a;var t=(h,e,a)=>P(h,typeof e!="symbol"?e+"":e,a);import{j as B,P as d,d as v,aP as T,M as c,D as R,ay as m}from"./three-Dt-ddIHR.js";import{Y as F}from"./ygoBokehShared-DJZBat09.js";import{g as k}from"./engravedSigilAtlas-BwowlfeH.js";import"./index-BZtfIRdb.js";import"./BgmPlayer-B3KQUpjw.js";const W=4,b=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,O=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uBurst, uAlpha, uTier, uAspect, uOledBlack, uWaveRad, uWaveStr;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = ROT * p * 2.03 + vec2(1.4, 2.9); a *= 0.5; }
    return v;
  }
  vec3 softShoulder(vec3 c, float k) { float m = max(c.r, max(c.g, c.b)); return c / (1.0 + m * k); }

  void main() {
    vec2 uv = vUv;
    float edgeFade = smoothstep(0.0, 0.08, uv.x) * (1.0 - smoothstep(0.92, 1.0, uv.x))
                   * smoothstep(0.0, 0.07, uv.y) * (1.0 - smoothstep(0.93, 1.0, uv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = vec2((uv.x - 0.5) * 2.0 * uAspect, (uv.y - 0.5) * 2.0);
    float bottomQuiet = smoothstep(0.08, 0.30, uv.y);
    float t3On = smoothstep(0.32, 0.66, uTier);
    float t4On = smoothstep(0.74, 0.98, uTier);
    float t = uPhase * 0.22;

    vec3 bgDark = mix(vec3(0.006, 0.024, 0.018), vec3(0.002, 0.008, 0.006), uOledBlack);

    vec2 q = vec2(p.x * 2.35, p.y * 1.45 - t * 0.95);
    float warp = fbm(q + vec2(0.0, t * 0.35));
    float mist = fbm(q + vec2(warp * 0.95, -t * 0.72));
    float flankBand = smoothstep(0.14 * uAspect, 0.78 * uAspect, abs(p.x)) * (1.0 - smoothstep(0.85 * uAspect, 1.15 * uAspect, abs(p.x)));
    float asyncFlow = 0.65 + 0.35 * sin(p.y * 3.8 - uPhase * 1.45 + (p.x < 0.0 ? 0.0 : 2.1) + warp * 1.8);
    float sanctuaryMist = pow(max(0.0001, mist), 1.55) * flankBand * bottomQuiet * asyncFlow;

    vec2 fromCrown = p - vec2(0.0, 1.24);
    float cDist = length(fromCrown) + 0.001;
    vec2 cDir = fromCrown / cDist;
    float downAlign = smoothstep(0.28, 0.96, dot(cDir, vec2(0.0, -1.0)));
    float r1 = pow(max(0.0001, 0.5 + 0.5 * sin(cDir.x * 16.0 + t * 1.4 + mist * 1.2)), 3.8);
    float r2 = pow(max(0.0001, 0.5 + 0.5 * sin(cDir.x * 28.0 - t * 1.05 + 1.7)), 5.8);
    float r3 = pow(max(0.0001, 0.5 + 0.5 * sin(cDir.x * 9.5 + t * 0.65 - 0.9)), 2.8);
    float rayEnv = downAlign * (1.0 - smoothstep(0.18, 2.35, cDist)) * bottomQuiet;
    float tyndallRays = (r1 * 0.52 + r2 * 0.40 + r3 * 0.34) * rayEnv * (0.28 + 0.34 * t3On + 0.24 * t4On + uBurst * 0.72);

    float rCard = length(vec2(p.x / max(0.32, uAspect * 0.92), p.y * 0.88));
    float dWave = abs(rCard + (mist - 0.5) * 0.14 - uWaveRad);
    float waveRing = exp(-ppSq(dWave / 0.068)) * (0.62 + 0.38 * mist) * uWaveStr;
    float waveInner = exp(-ppSq(abs(rCard - uWaveRad * 0.72) / 0.045)) * uWaveStr * 0.52 * t4On;

    vec2 stCell = floor(uv * vec2(22.0, 44.0));
    vec2 stUv = fract(uv * vec2(22.0, 44.0)) - 0.5;
    float stSeed = hash21(stCell);
    float stTwinkle = 0.40 + 0.60 * sin(uPhase * (1.9 + stSeed * 3.4) + stSeed * 37.0);
    float stars = exp(-dot(stUv, stUv) * 62.0) * step(0.952, stSeed) * stTwinkle * bottomQuiet * (0.50 + 0.50 * t3On);

    float cardAura = exp(-dot(p * vec2(1.35, 0.88), p * vec2(1.35, 0.88)) * 1.15) * (0.42 + 0.58 * mist) * (0.26 + 0.18 * t3On + 0.22 * uBurst);

    vec3 deepJade = vec3(0.04, 0.44, 0.32), emerald = vec3(0.14, 0.92, 0.64), warmGold = vec3(1.00, 0.88, 0.48);
    vec3 col = bgDark;
    col += mix(deepJade, emerald, 0.45 + 0.35 * warp) * (sanctuaryMist * (0.62 + 0.36 * uBurst + 0.24 * t4On) + cardAura * 0.55);
    col += mix(emerald, warmGold, clamp(r2 * 0.68 + 0.16, 0.0, 1.0)) * tyndallRays * 0.74;
    col += mix(emerald, warmGold, 0.58) * (waveRing * 0.86 + waveInner * 0.72);
    col += mix(emerald, warmGold, step(0.974, stSeed)) * stars * 0.92;
    col = softShoulder(col, 0.34);
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 17.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float alpha = edgeFade * visRamp * (0.96 * uOledBlack + 0.04);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.98));
  }
`,D=`
  uniform float uPhase, uRadiusX, uHeight, uTwist, uSeed, uWidth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float s = uv.x;
    float ang = s * uTwist + uSeed + uPhase * 0.58;
    float x = sin(ang) * uRadiusX * (0.86 + 0.18 * sin(s * 3.14159));
    float y = (s - 0.5) * uHeight;
    float z = cos(ang) * 0.16;
    float w = (uv.y - 0.5) * uWidth * (0.35 + 0.65 * sin(s * 3.14159));
    vec3 pos = vec3(x + cos(ang) * w * 0.85, y + w * 0.25, z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,G=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uGoldMix, uSeed;
  varying vec2 vUv;
  void main() {
    float u = vUv.x, v = abs((vUv.y - 0.5) * 2.0);
    float endFade = smoothstep(0.0, 0.16, u) * (1.0 - smoothstep(0.84, 1.0, u));
    float crossFade = 1.0 - smoothstep(0.55, 1.0, v);
    if (endFade * crossFade < 0.005 || uAlpha < 0.006) discard;

    float climb = 0.58 + 0.42 * sin(u * 12.0 - uPhase * 2.6 + uSeed * 5.0);
    float shimmer = 0.72 + 0.28 * cos(u * 22.0 + uPhase * 1.4 - uSeed * 3.0);
    float coreLine = 1.0 / (1.0 + ppSq(v / 0.12) * 5.5);
    float silkHalo = 1.0 / (1.0 + ppSq(v / 0.42) * 2.2);

    vec3 emerald = vec3(0.14, 0.94, 0.66), gold = vec3(1.00, 0.88, 0.48), hotCore = vec3(0.94, 1.00, 0.96);
    vec3 baseCol = mix(emerald, gold, uGoldMix * (0.55 + 0.45 * climb));
    vec3 col = baseCol * silkHalo * 0.78 + mix(baseCol, hotCore, 0.68) * coreLine * 1.25;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.28);

    float alpha = clamp((silkHalo * 0.46 + coreLine * 0.96) * climb * shimmer * endFade * crossFade * uAlpha, 0.0, 0.90);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,C=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform sampler2D uSigil;
  uniform float uPhase, uBurst, uAlpha, uTier, uDir, uIsBase;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = uPhase * 0.16 * uDir, ca = cos(ang), sa = sin(ang);
    vec2 rp = mat2(ca, -sa, sa, ca) * p;
    vec4 sig = texture2D(uSigil, rp * 0.5 + 0.5);
    if (sig.a < 0.01) discard;

    float core = sig.r, bevelGlow = sig.g, runes = sig.b;
    vec2 rn = rp / max(r, 1e-4);
    float waveA = 0.5 + 0.5 * sin(rn.x * 2.6 + rn.y * 2.6 - uPhase * 2.1 * uDir);
    float waveB = 0.5 + 0.5 * sin(rn.x * 4.2 - rn.y * 3.8 + uPhase * 1.4 * uDir);
    float runeIgnite = 0.64 + 0.56 * ppSq(waveA);
    float lineShimmer = 0.78 + 0.22 * waveB;
    float t3On = smoothstep(0.32, 0.66, uTier);
    float uiClear = uIsBase > 0.5 ? smoothstep(-0.92, -0.20, p.y) : 1.0;

    vec3 emerald = vec3(0.12, 0.92, 0.64), gold = vec3(1.00, 0.88, 0.48), hotCore = vec3(0.94, 1.00, 0.96);
    vec3 col = emerald * bevelGlow * 0.54;
    col += mix(emerald, hotCore, 0.36 + 0.24 * uBurst) * core * lineShimmer * 1.18;
    col += mix(gold, hotCore, 0.42 * ppSq(waveA)) * runes * runeIgnite * (1.06 + 0.36 * t3On);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.34);

    float mask = clamp(core * 1.16 + runes * 1.26 + bevelGlow * 0.52, 0.0, 1.25);
    float a = clamp(mask * uiClear * uAlpha * (0.78 + 0.26 * t3On), 0.0, 0.96);
    if (a < 0.006) discard;
    gl_FragColor = vec4(col * a, a);
  }
`,_=[{minTier:3,radiusFrac:.74,twist:2.35,width:.26,goldMix:.28,seed:.4,z:-.88},{minTier:3,radiusFrac:.78,twist:-2.2,width:.24,goldMix:.42,seed:3.54,z:-.87},{minTier:4,radiusFrac:.92,twist:2.85,width:.2,goldMix:.78,seed:1.92,z:-.85},{minTier:4,radiusFrac:.64,twist:-2.65,width:.17,goldMix:.86,seed:5.08,z:-.84}];class N{constructor(){t(this,"root",new B);t(this,"bgMesh");t(this,"bgMat");t(this,"topCircle");t(this,"topCircleMat");t(this,"baseCircle");t(this,"baseCircleMat");t(this,"ribbons",[]);t(this,"bokeh");t(this,"disposables",[]);t(this,"active",!1);t(this,"level",2);t(this,"flowPhase",0);this.root.visible=!1;const e=new d(1,1);this.bgMat=new v({vertexShader:b,fragmentShader:O,transparent:!0,depthWrite:!1,blending:T,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uAspect:{value:.46},uOledBlack:{value:.9},uWaveRad:{value:0},uWaveStr:{value:0}}}),this.bgMesh=new c(e,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const a=new d(1,1,32,1);this.disposables.push(a);for(let n=0;n<W;n++){const s=_[n],u=new v({vertexShader:D,fragmentShader:G,transparent:!0,depthWrite:!1,blending:m,side:R,uniforms:{uPhase:{value:0},uAlpha:{value:0},uRadiusX:{value:1},uHeight:{value:3.1},uTwist:{value:s.twist},uSeed:{value:s.seed},uWidth:{value:s.width},uGoldMix:{value:s.goldMix}}}),r=new c(a,u);r.position.set(0,.08,s.z),r.frustumCulled=!1,r.visible=!1,this.root.add(r),this.ribbons.push({mesh:r,mat:u,minTier:s.minTier,radiusFrac:s.radiusFrac}),this.disposables.push(u)}const i=k("ygo_spell"),o=new d(3.25,3.25);this.disposables.push(o),this.topCircleMat=new v({vertexShader:b,fragmentShader:C,transparent:!0,depthWrite:!1,blending:m,uniforms:{uSigil:{value:i},uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uDir:{value:1},uIsBase:{value:0}}}),this.topCircle=new c(o,this.topCircleMat),this.topCircle.position.set(0,1.54,-.94),this.topCircle.rotation.x=Math.PI*.27,this.topCircle.frustumCulled=!1,this.root.add(this.topCircle),this.disposables.push(this.topCircleMat),this.baseCircleMat=new v({vertexShader:b,fragmentShader:C,transparent:!0,depthWrite:!1,blending:m,uniforms:{uSigil:{value:i},uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uDir:{value:-.75},uIsBase:{value:1}}}),this.baseCircle=new c(o,this.baseCircleMat),this.baseCircle.position.set(0,-1.34,-.92),this.baseCircle.rotation.x=-Math.PI*.41,this.baseCircle.frustumCulled=!1,this.root.add(this.baseCircle),this.disposables.push(this.baseCircleMat),this.bokeh=new F({count:76,fgCount:16,motion:"rise",style:"celestial",primaryColor:[.16,.94,.68],secondaryColor:[1,.88,.48],coreColor:[.95,1,.96],baseSize:.112,speedScale:.88,seedOffset:43.9}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uWaveStr.value=0,this.topCircleMat.uniforms.uAlpha.value=0,this.baseCircleMat.uniforms.uAlpha.value=0,this.baseCircle.visible=!1;for(const e of this.ribbons)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.bokeh.reset()}trigger(e,a,i){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;const o=e===4?1:e===3?.56:.12;this.bgMat.uniforms.uTier.value=o,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.9:.72,this.topCircleMat.uniforms.uTier.value=o,this.baseCircleMat.uniforms.uTier.value=o,this.bokeh.setTier(e===4?1:e===3?.75:.4,e===4?1:0)}update(e){if(!this.active)return;const a=this.level>=3,i=this.level===4,o=Math.max(2.4,e.visHalfW*2.48),n=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(o,n,1),this.flowPhase+=Math.min(e.dt,.05)*(.56+1.1*Math.exp(-e.age*1.45));const s=a?Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(s<=.002&&e.age>.35){this.clear(!0);return}const u=Math.max(0,e.age-.08),r=a&&e.age>3.2?(e.age-3.2)%4.4/1.85:9;let p=0,f=0;if(u>0&&u<1.35){const l=u/1.35;p=.12+(1-Math.pow(1-l,2.3))*1.85,f=Math.sin(l*Math.PI)*(i?1.05:a?.82:.55)}else r<1&&(p=.16+r*1.75,f=Math.sin(r*Math.PI)*e.breathFloor*e.breathBlend*(i?.55:.36));this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=s,this.bgMat.uniforms.uAspect.value=o/n,this.bgMat.uniforms.uWaveRad.value=p,this.bgMat.uniforms.uWaveStr.value=f;const x=.76+.24*(1-Math.pow(1-Math.min(1,e.age/.36),3)),g=Math.min(1,e.visHalfW*1.9/3.25)*x;this.topCircle.scale.setScalar(g),this.topCircleMat.uniforms.uPhase.value=this.flowPhase,this.topCircleMat.uniforms.uBurst.value=e.burstEnvelope,this.topCircleMat.uniforms.uAlpha.value=Math.min(1,s*(i?2.35:a?2.1:1.55)),this.baseCircle.visible=a,a&&(this.baseCircle.scale.setScalar(g*1.02),this.baseCircleMat.uniforms.uPhase.value=this.flowPhase,this.baseCircleMat.uniforms.uBurst.value=e.burstEnvelope,this.baseCircleMat.uniforms.uAlpha.value=Math.min(.94,s*(i?1.8:1.5)));const S=Math.max(2.9,e.visHalfH*1.52),M=Math.min(1,Math.max(0,(e.age-.1)/.38));for(const l of this.ribbons){const w=this.level>=l.minTier&&M>.01;l.mesh.visible=w,w&&(l.mat.uniforms.uPhase.value=this.flowPhase,l.mat.uniforms.uRadiusX.value=Math.min(1.85,e.visHalfW*l.radiusFrac),l.mat.uniforms.uHeight.value=S,l.mat.uniforms.uAlpha.value=Math.min(.92,s*(i?1.55:1.25))*M)}const A=Math.min(1,s*(i?1.48:a?1.26:1.05));this.bokeh.update(this.flowPhase,A,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{N as SpellEmeraldVfx};
