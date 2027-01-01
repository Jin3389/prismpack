var A=Object.defineProperty;var P=(h,e,a)=>e in h?A(h,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):h[e]=a;var s=(h,e,a)=>P(h,typeof e!="symbol"?e+"":e,a);import{j as y,P as n,d as v,aP as T,M as p,D as B,ay as g}from"./three-BEmFrNu2.js";import{Y as k}from"./ygoBokehShared-D15BYnhM.js";import{g as F}from"./engravedSigilAtlas-D0xD16_c.js";import"./index-CFIlgG70.js";import"./BgmPlayer-B3KQUpjw.js";const R=4,b=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,C=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uBurst, uAlpha, uTier, uAspect, uOledBlack, uPulseRad, uPulseStr;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = ROT * p * 2.03 + vec2(1.5, 2.7); a *= 0.5; }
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

    vec3 bgDark = mix(vec3(0.007, 0.016, 0.044), vec3(0.002, 0.005, 0.016), uOledBlack);

    // Ascending sapphire ritual incense mist along portrait flanks
    vec2 q = vec2(p.x * 2.6, p.y * 1.5 - t * 0.92);
    float warp = fbm(q + vec2(0.0, t * 0.32));
    float mist = fbm(q + vec2(warp * 0.95, -t * 0.68));
    float flankBand = smoothstep(0.14 * uAspect, 0.78 * uAspect, abs(p.x)) * bottomQuiet;
    float asyncBreath = 0.68 + 0.32 * sin(p.y * 3.6 - uPhase * 1.38 + (p.x < 0.0 ? 0.0 : 2.3));
    float sacredMist = pow(max(0.0001, mist), 1.50) * flankBand * smoothstep(0.12, 0.88, uv.y) * asyncBreath;

    // Descending silver-sapphire moonlit sanctuary beams from upper zenith
    vec2 fromTop = p - vec2(0.0, 1.26);
    float dTop = length(fromTop) + 0.001;
    vec2 tDir = fromTop / dTop;
    float alignDown = smoothstep(0.30, 0.96, dot(tDir, vec2(0.0, -1.0)));
    float b1 = pow(max(0.0001, 0.5 + 0.5 * sin(tDir.x * 14.0 + t * 1.2 + mist * 1.1)), 3.6);
    float b2 = pow(max(0.0001, 0.5 + 0.5 * sin(tDir.x * 25.0 - t * 0.9 + 1.5)), 5.4);
    float moonBeams = (b1 * 0.56 + b2 * 0.44) * alignDown * (1.0 - smoothstep(0.16, 2.30, dTop)) * bottomQuiet
                    * (0.30 + 0.36 * t3On + 0.24 * t4On + uBurst * 0.68);

    // Rising ceremonial altar shockwave ring
    float rCard = length(vec2(p.x / max(0.32, uAspect * 0.92), (p.y + 0.24) * 0.92));
    float dPulse = abs(rCard + (mist - 0.5) * 0.12 - uPulseRad);
    float pulseRing = exp(-ppSq(dPulse / 0.065)) * (0.65 + 0.35 * mist) * uPulseStr;

    // Deep-sky astral starfield
    vec2 stCell = floor(uv * vec2(22.0, 44.0));
    vec2 stUv = fract(uv * vec2(22.0, 44.0)) - 0.5;
    float stSeed = hash21(stCell);
    float stTwinkle = 0.42 + 0.58 * sin(uPhase * (1.8 + stSeed * 3.3) + stSeed * 43.0);
    float stars = exp(-dot(stUv, stUv) * 62.0) * step(0.948, stSeed) * stTwinkle * bottomQuiet * (0.55 + 0.45 * t3On);

    vec3 royalCobalt = vec3(0.12, 0.44, 0.98);
    vec3 astralBlue = vec3(0.42, 0.80, 1.00);
    vec3 moonSilver = vec3(0.92, 0.97, 1.00);

    vec3 col = bgDark;
    col += mix(royalCobalt, astralBlue, 0.44 + 0.28 * warp) * sacredMist * (0.68 + 0.38 * uBurst + 0.24 * t4On);
    col += mix(astralBlue, moonSilver, clamp(b2 * 0.65 + 0.18, 0.0, 1.0)) * moonBeams * 0.78;
    col += mix(astralBlue, moonSilver, 0.55) * pulseRing * 0.88;
    col += moonSilver * stars * 0.92;
    col = softShoulder(col, 0.34);
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 19.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float alpha = edgeFade * visRamp * (0.96 * uOledBlack + 0.04);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.98));
  }
`,_=`
  uniform float uPhase, uBaseX, uHeight, uWaveAmp, uSeed, uWidth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float s = uv.x; // 0 = bottom altar, 1 = upper sky
    float sway = sin(s * 5.2 - uPhase * 1.45 + uSeed) * uWaveAmp * (0.35 + 0.65 * s);
    float x = uBaseX + sway;
    float y = -1.35 + s * uHeight;
    float z = sin(s * 3.14159 + uSeed) * 0.10;
    float taper = sin(s * 3.14159) * (1.0 - 0.35 * s);
    float w = (uv.y - 0.5) * uWidth * (0.30 + 0.70 * taper);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x + w, y, z, 1.0);
  }
`,O=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uSilverMix, uSeed;
  varying vec2 vUv;
  void main() {
    float u = vUv.x, v = abs((vUv.y - 0.5) * 2.0);
    float endFade = smoothstep(0.0, 0.16, u) * (1.0 - smoothstep(0.80, 1.0, u));
    float crossFade = 1.0 - smoothstep(0.55, 1.0, v);
    if (endFade * crossFade < 0.005 || uAlpha < 0.006) discard;

    float rise = 0.56 + 0.44 * sin(u * 13.0 - uPhase * 2.8 + uSeed * 4.0);
    float core = 1.0 / (1.0 + ppSq(v / 0.13) * 5.2);
    float silk = 1.0 / (1.0 + ppSq(v / 0.44) * 2.1);

    vec3 sapphire = vec3(0.18, 0.58, 1.00), ice = vec3(0.56, 0.88, 1.00), silver = vec3(0.95, 0.98, 1.00);
    vec3 baseCol = mix(sapphire, ice, 0.42 + 0.45 * uSilverMix);
    vec3 col = baseCol * silk * 0.76 + mix(baseCol, silver, 0.72) * core * 1.28;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.28);

    float alpha = clamp((silk * 0.48 + core * 0.96) * rise * endFade * crossFade * uAlpha, 0.0, 0.90);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,U=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform sampler2D uSigil;
  uniform float uPhase, uBurst, uAlpha, uTier;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = uPhase * 0.15, ca = cos(ang), sa = sin(ang);
    vec2 rp = mat2(ca, -sa, sa, ca) * p;
    vec4 sig = texture2D(uSigil, rp * 0.5 + 0.5);
    if (sig.a < 0.01) discard;

    float core = sig.r, bevelGlow = sig.g, runes = sig.b;
    vec2 rn = rp / max(r, 1e-4);
    float wave = 0.5 + 0.5 * sin(rn.x * 2.8 - rn.y * 2.4 - uPhase * 2.0);
    float t3On = smoothstep(0.32, 0.66, uTier);
    float uiClear = smoothstep(-0.92, -0.20, p.y);

    vec3 sapphire = vec3(0.20, 0.62, 1.00), moonSilver = vec3(0.90, 0.96, 1.00), hotWhite = vec3(0.97, 0.99, 1.00);
    vec3 col = sapphire * bevelGlow * 0.56;
    col += mix(sapphire, hotWhite, 0.40 + 0.22 * uBurst) * core * 1.18;
    col += mix(moonSilver, hotWhite, 0.42 * ppSq(wave)) * runes * (0.72 + 0.52 * ppSq(wave)) * (1.05 + 0.34 * t3On);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.34);

    float mask = clamp(core * 1.16 + runes * 1.24 + bevelGlow * 0.54, 0.0, 1.25);
    float a = clamp(mask * uiClear * uAlpha * (0.80 + 0.24 * t3On), 0.0, 0.96);
    if (a < 0.006) discard;
    gl_FragColor = vec4(col * a, a);
  }
`,W=[{minTier:3,xFrac:-.76,waveAmp:.14,width:.26,silverMix:.3,seed:.6,z:-.88},{minTier:3,xFrac:.76,waveAmp:.14,width:.26,silverMix:.45,seed:3.7,z:-.87},{minTier:4,xFrac:-.94,waveAmp:.18,width:.2,silverMix:.78,seed:2.1,z:-.85},{minTier:4,xFrac:.94,waveAmp:.18,width:.2,silverMix:.85,seed:5.2,z:-.84}];class z{constructor(){s(this,"root",new y);s(this,"bgMesh");s(this,"bgMat");s(this,"altarMesh");s(this,"altarMat");s(this,"flames",[]);s(this,"bokeh");s(this,"disposables",[]);s(this,"active",!1);s(this,"level",2);s(this,"flowPhase",0);this.root.visible=!1;const e=new n(1,1);this.bgMat=new v({vertexShader:b,fragmentShader:C,transparent:!0,depthWrite:!1,blending:T,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uAspect:{value:.46},uOledBlack:{value:.9},uPulseRad:{value:0},uPulseStr:{value:0}}}),this.bgMesh=new p(e,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const a=new n(1,1,28,1);this.disposables.push(a);for(let o=0;o<R;o++){const t=W[o],l=new v({vertexShader:_,fragmentShader:O,transparent:!0,depthWrite:!1,blending:g,side:B,uniforms:{uPhase:{value:0},uAlpha:{value:0},uBaseX:{value:.8},uHeight:{value:3.1},uWaveAmp:{value:t.waveAmp},uSeed:{value:t.seed},uWidth:{value:t.width},uSilverMix:{value:t.silverMix}}}),r=new p(a,l);r.position.set(0,0,t.z),r.frustumCulled=!1,r.visible=!1,this.root.add(r),this.flames.push({mesh:r,mat:l,minTier:t.minTier,xFrac:t.xFrac}),this.disposables.push(l)}const u=new n(3.35,3.35);this.altarMat=new v({vertexShader:b,fragmentShader:U,transparent:!0,depthWrite:!1,blending:g,uniforms:{uSigil:{value:F("ygo_spell")},uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5}}}),this.altarMesh=new p(u,this.altarMat),this.altarMesh.position.set(0,-1.28,-.92),this.altarMesh.rotation.x=-Math.PI*.39,this.altarMesh.frustumCulled=!1,this.root.add(this.altarMesh),this.disposables.push(u,this.altarMat),this.bokeh=new k({count:74,fgCount:14,motion:"rise",style:"celestial",primaryColor:[.22,.64,1],secondaryColor:[.68,.88,1],coreColor:[.96,.99,1],baseSize:.112,speedScale:.86,seedOffset:61.3}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uPulseStr.value=0,this.altarMat.uniforms.uAlpha.value=0;for(const e of this.flames)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.bokeh.reset()}trigger(e,a,u){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;const o=e===4?1:e===3?.58:.14;this.bgMat.uniforms.uTier.value=o,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.9:.72,this.altarMat.uniforms.uTier.value=o,this.bokeh.setTier(e===4?1:e===3?.76:.4,e===4?1:0)}update(e){if(!this.active)return;const a=this.level>=3,u=this.level===4,o=Math.max(2.4,e.visHalfW*2.48),t=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(o,t,1),this.flowPhase+=Math.min(e.dt,.05)*(.54+1.12*Math.exp(-e.age*1.45));const l=a?Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(l<=.002&&e.age>.35){this.clear(!0);return}const r=Math.max(0,e.age-.06);let c=0,f=0;if(r>0&&r<1.35){const i=r/1.35;c=.14+(1-Math.pow(1-i,2.2))*1.85,f=Math.sin(i*Math.PI)*(u?1.05:a?.85:.55)}this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=l,this.bgMat.uniforms.uAspect.value=o/t,this.bgMat.uniforms.uPulseRad.value=c,this.bgMat.uniforms.uPulseStr.value=f;const M=.78+.22*(1-Math.pow(1-Math.min(1,e.age/.36),3)),x=Math.min(1.04,e.visHalfW*1.96/3.35)*M;this.altarMesh.scale.setScalar(x),this.altarMat.uniforms.uPhase.value=this.flowPhase,this.altarMat.uniforms.uBurst.value=e.burstEnvelope,this.altarMat.uniforms.uAlpha.value=Math.min(.96,l*(u?2.15:a?1.88:1.45));const S=Math.max(2.9,e.visHalfH*1.5),m=Math.min(1,Math.max(0,(e.age-.08)/.36));for(const i of this.flames){const d=this.level>=i.minTier&&m>.01;i.mesh.visible=d,d&&(i.mat.uniforms.uPhase.value=this.flowPhase,i.mat.uniforms.uBaseX.value=Math.min(1.85,e.visHalfW)*i.xFrac,i.mat.uniforms.uHeight.value=S,i.mat.uniforms.uAlpha.value=Math.min(.92,l*(u?1.58:1.32))*m)}const w=Math.min(1,l*(u?1.46:a?1.24:1.02));this.bokeh.update(this.flowPhase,w,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{z as RitualSapphireVfx};
