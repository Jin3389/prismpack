var b=Object.defineProperty;var M=(l,e,s)=>e in l?b(l,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):l[e]=s;var o=(l,e,s)=>M(l,typeof e!="symbol"?e+"":e,s);import{j as x,P as p,d as f,aP as y,M as v,D as S,ay as A}from"./three-CmCihHPk.js";import{Y as w}from"./ygoBokehShared-Cy0uKd9m.js";import"./index-CNfaRRBS.js";import"./BgmPlayer-B3KQUpjw.js";const T=4,B=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,P=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uBurst, uAlpha, uTier, uAspect, uOledBlack, uSnap;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = ROT * p * 2.04 + vec2(2.1, 1.7); a *= 0.5; }
    return v;
  }
  vec3 softShoulder(vec3 c, float k) { float m = max(c.r, max(c.g, c.b)); return c / (1.0 + m * k); }

  void main() {
    vec2 uv = vUv;
    float edgeFade = smoothstep(0.0, 0.08, uv.x) * (1.0 - smoothstep(0.92, 1.0, uv.x))
                   * smoothstep(0.0, 0.07, uv.y) * (1.0 - smoothstep(0.93, 1.0, uv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = vec2((uv.x - 0.5) * 2.0 * uAspect, (uv.y - 0.5) * 2.0);
    float bottomQuiet = smoothstep(0.10, 0.32, uv.y);
    float t3On = smoothstep(0.32, 0.66, uTier);
    float t4On = smoothstep(0.74, 0.98, uTier);
    float t = uPhase * 0.25;

    vec3 bgDark = mix(vec3(0.028, 0.005, 0.018), vec3(0.005, 0.001, 0.004), uOledBlack);

    // Turbulent magenta-crimson ambush mist hugging outer portrait flanks
    vec2 q = vec2(p.x * 2.8, p.y * 2.0 - t * 0.90);
    float warp = fbm(q + vec2(t * 0.30, 0.0));
    float mist = fbm(q + vec2(warp * 1.05, -t * 0.68));
    float flankMask = smoothstep(0.16 * uAspect, 0.80 * uAspect, abs(p.x)) * bottomQuiet;
    float asyncPulse = 0.64 + 0.36 * sin(p.y * 4.2 - uPhase * 1.65 + (p.x < 0.0 ? 0.0 : 2.2));
    float ambushMist = pow(max(0.0001, mist), 1.50) * smoothstep(0.12, 0.88, uv.y) * flankMask * asyncPulse;

    // Snappy Lorentzian crossing ambush shear blades above the card (T2 single blade, T3/T4 dual crossing!)
    vec2 tp = p - vec2(0.0, 0.54);
    vec2 rotA = mat2(0.91, 0.41, -0.41, 0.91) * tp;
    vec2 rotB = mat2(0.91, -0.41, 0.41, 0.91) * tp;
    float taperA = exp(-rotA.x * rotA.x * 2.8);
    float taperB = exp(-rotB.x * rotB.x * 2.8);
    float shimmerA = 0.72 + 0.28 * vnoise(vec2(rotA.x * 11.0 - uPhase * 1.7, 2.3));
    float shimmerB = 0.72 + 0.28 * vnoise(vec2(rotB.x * 11.0 + uPhase * 1.6, 5.1));
    float bladeA = (1.0 / (1.0 + ppSq(rotA.y / 0.014) * 3.8) + 0.34 / (1.0 + ppSq(rotA.y / 0.062) * 1.8)) * taperA * shimmerA;
    float bladeB = (1.0 / (1.0 + ppSq(rotB.y / 0.014) * 3.8) + 0.34 / (1.0 + ppSq(rotB.y / 0.062) * 1.8)) * taperB * shimmerB * t3On;
    float upperBlades = (bladeA + bladeB) * smoothstep(0.42, 0.66, uv.y) * (0.58 + 0.36 * t3On + 0.65 * uSnap);

    // Mirror-shatter crimson-rose fracture veins along outer flanks (T3/T4)
    float ridge = 1.0 - abs(fbm(vec2(p.x * 4.8 + warp * 0.95, p.y * 3.6 - t * 1.35)) * 2.0 - 1.0);
    float fractures = pow(max(0.0001, ridge), 8.2) * flankMask * (0.38 * t3On + 0.74 * t4On);

    vec3 deepCrimson = vec3(0.68, 0.06, 0.32);
    vec3 hotMagenta = vec3(1.00, 0.20, 0.56);
    vec3 roseCore = vec3(1.00, 0.82, 0.90);
    vec3 roseGold = vec3(1.00, 0.70, 0.54);

    vec3 col = bgDark;
    col += mix(deepCrimson, hotMagenta, 0.42 + 0.34 * warp) * ambushMist * (0.74 + 0.42 * uBurst + 0.26 * t4On);
    col += mix(hotMagenta, roseCore, 0.58) * upperBlades * (0.74 + 0.46 * uBurst);
    col += mix(hotMagenta, roseGold, 0.50 * t4On) * fractures * (0.64 + 0.44 * uBurst);
    col = softShoulder(col, 0.36);
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 29.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float alpha = edgeFade * visRamp * (0.96 * uOledBlack + 0.04);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.98));
  }
`,k=`
  uniform float uPhase, uSpanX, uSpanY, uDir, uArch, uSeed, uWidth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float s = uv.x;
    float along = (s - 0.5) * 2.0;
    float x = along * uSpanX * uDir;
    float y = along * uSpanY * 0.48 + sin(s * 3.14159) * uArch + sin(uPhase * 0.85 + uSeed) * 0.08;
    float z = sin(s * 3.14159) * 0.14;
    float w = (uv.y - 0.5) * uWidth * (0.28 + 0.72 * sin(s * 3.14159));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x - w * 0.35 * uDir, y + w, z, 1.0);
  }
`,O=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uGoldMix, uSeed;
  varying vec2 vUv;
  void main() {
    float u = vUv.x, v = abs((vUv.y - 0.5) * 2.0);
    float endFade = smoothstep(0.0, 0.14, u) * (1.0 - smoothstep(0.86, 1.0, u));
    float crossFade = 1.0 - smoothstep(0.55, 1.0, v);
    if (endFade * crossFade < 0.005 || uAlpha < 0.006) discard;

    // Fast glint pulse racing along the mirror-force deflection edge
    float sweep = 0.52 + 0.48 * sin(u * 11.0 - uPhase * 3.4 + uSeed * 4.7);
    float razor = 1.0 / (1.0 + ppSq(v / 0.10) * 6.0);
    float halo = 1.0 / (1.0 + ppSq(v / 0.40) * 2.2);

    vec3 magenta = vec3(1.00, 0.18, 0.54), roseGold = vec3(1.00, 0.72, 0.52), white = vec3(1.00, 0.94, 0.97);
    vec3 baseCol = mix(magenta, roseGold, uGoldMix * (0.45 + 0.55 * sweep));
    vec3 col = baseCol * halo * 0.74 + mix(baseCol, white, 0.74) * razor * 1.32;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.28);

    float alpha = clamp((halo * 0.44 + razor * 0.98) * sweep * endFade * crossFade * uAlpha, 0.0, 0.92);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,C=[{minTier:3,dir:1,arch:.48,yOff:.64,width:.22,goldMix:.22,seed:.7,z:-.88},{minTier:3,dir:-1,arch:.44,yOff:.52,width:.2,goldMix:.38,seed:3.4,z:-.87},{minTier:4,dir:1,arch:-.34,yOff:-.18,width:.18,goldMix:.76,seed:1.9,z:-.85},{minTier:4,dir:-1,arch:-.32,yOff:-.26,width:.17,goldMix:.84,seed:5.1,z:-.84}];class E{constructor(){o(this,"root",new x);o(this,"bgMesh");o(this,"bgMat");o(this,"arcs",[]);o(this,"bokeh");o(this,"disposables",[]);o(this,"active",!1);o(this,"level",2);o(this,"flowPhase",0);this.root.visible=!1;const e=new p(1,1);this.bgMat=new f({vertexShader:B,fragmentShader:P,transparent:!0,depthWrite:!1,blending:y,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uAspect:{value:.46},uOledBlack:{value:.9},uSnap:{value:0}}}),this.bgMesh=new v(e,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const s=new p(1,1,28,1);this.disposables.push(s);for(let r=0;r<T;r++){const a=C[r],u=new f({vertexShader:k,fragmentShader:O,transparent:!0,depthWrite:!1,blending:A,side:S,uniforms:{uPhase:{value:0},uAlpha:{value:0},uSpanX:{value:1.5},uSpanY:{value:1.4},uDir:{value:a.dir},uArch:{value:a.arch},uSeed:{value:a.seed},uWidth:{value:a.width},uGoldMix:{value:a.goldMix}}}),t=new v(s,u);t.position.set(0,a.yOff,a.z),t.frustumCulled=!1,t.visible=!1,this.root.add(t),this.arcs.push({mesh:t,mat:u,minTier:a.minTier,yOff:a.yOff}),this.disposables.push(u)}this.bokeh=new w({count:76,fgCount:14,motion:"rise",style:"ember",primaryColor:[1,.2,.56],secondaryColor:[1,.7,.52],coreColor:[1,.92,.96],baseSize:.11,speedScale:.96,seedOffset:51.7}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uSnap.value=0;for(const e of this.arcs)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.bokeh.reset()}trigger(e,s,r){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;const a=e===4?1:e===3?.58:.14;this.bgMat.uniforms.uTier.value=a,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.9:.72,this.bokeh.setTier(e===4?1:e===3?.76:.4,e===4?1:0)}update(e){if(!this.active)return;const s=this.level>=3,r=this.level===4,a=Math.max(2.4,e.visHalfW*2.48),u=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(a,u,1),this.flowPhase+=Math.min(e.dt,.05)*(.6+1.3*Math.exp(-e.age*1.65));const t=s?Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(t<=.002&&e.age>.35){this.clear(!0);return}const c=Math.exp(-e.age*5.2);this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=t,this.bgMat.uniforms.uAspect.value=a/u,this.bgMat.uniforms.uSnap.value=c;const m=Math.min(2.05,e.visHalfW*1.08),d=Math.min(2.4,e.visHalfH*.78),h=Math.min(1,Math.max(0,(e.age-.06)/.28));for(const i of this.arcs){const n=this.level>=i.minTier&&h>.01;i.mesh.visible=n,n&&(i.mesh.position.y=i.yOff*Math.min(1.15,e.visHalfH*.42),i.mat.uniforms.uPhase.value=this.flowPhase,i.mat.uniforms.uSpanX.value=m,i.mat.uniforms.uSpanY.value=d,i.mat.uniforms.uAlpha.value=Math.min(.92,t*(r?1.56:1.28))*h)}const g=Math.min(1,t*(r?1.5:s?1.26:1.04));this.bokeh.update(this.flowPhase,g,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{E as TrapCrimsonVfx};
