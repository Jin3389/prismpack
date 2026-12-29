var w=Object.defineProperty;var M=(n,e,a)=>e in n?w(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a;var r=(n,e,a)=>M(n,typeof e!="symbol"?e+"":e,a);import{j as y,P as f,d as m,C as h,aP as x,M as p,D as A,ay as d}from"./three-CmCihHPk.js";import{Y as P}from"./ygoBokehShared-BKmS-_v4.js";import{g as F}from"./engravedSigilAtlas-BxGsULNF.js";import"./index-21zLXUkw.js";import"./BgmPlayer-B3KQUpjw.js";const G=4,g=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,S=`
  precision highp float;
  uniform float uPhase, uBurst, uAlpha, uTier, uAspect, uOledBlack;
  uniform vec3 uGodPrimary, uGodAccent;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, -0.60, 0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * vnoise(p); p = ROT * p * 2.04 + vec2(1.7, 3.1); a *= 0.5; }
    return v;
  }
  vec3 softShoulder(vec3 c, float k) { float m = max(c.r, max(c.g, c.b)); return c / (1.0 + m * k); }

  void main() {
    vec2 uv = vUv;
    float edgeFade = smoothstep(0.0, 0.08, uv.x) * (1.0 - smoothstep(0.92, 1.0, uv.x))
                   * smoothstep(0.0, 0.07, uv.y) * (1.0 - smoothstep(0.93, 1.0, uv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = vec2((uv.x - 0.5) * 2.0 * uAspect, (uv.y - 0.5) * 2.0);
    float bottomQuiet = smoothstep(0.06, 0.28, uv.y);
    float t3On = smoothstep(0.32, 0.66, uTier);
    float t4On = smoothstep(0.74, 0.98, uTier);
    float t = uPhase * 0.24;

    vec3 bgDark = mix(vec3(0.018, 0.013, 0.008), vec3(0.003, 0.002, 0.002), uOledBlack);

    // Towering fanned cathedral god-light shafts descending from upper heavens
    vec2 fromSky = p - vec2(0.0, 1.28);
    float sDist = length(fromSky) + 0.001;
    vec2 sDir = fromSky / sDist;
    float downEnv = smoothstep(0.24, 0.96, dot(sDir, vec2(0.0, -1.0))) * (1.0 - smoothstep(0.14, 2.45, sDist)) * bottomQuiet;
    float mist = fbm(vec2(p.x * 2.8, p.y * 2.0 - t * 0.85));
    float r1 = pow(max(0.0001, 0.5 + 0.5 * sin(sDir.x * 15.0 + t * 1.15 + mist * 1.2)), 3.6);
    float r2 = pow(max(0.0001, 0.5 + 0.5 * sin(sDir.x * 26.0 - t * 0.90 + 1.8)), 5.8);
    float r3 = pow(max(0.0001, 0.5 + 0.5 * sin(sDir.x * 8.5 + t * 0.55 - 0.7)), 2.6);
    float shafts = (r1 * 0.54 + r2 * 0.42 + r3 * 0.36) * downEnv * (0.42 + 0.32 * t3On + 0.28 * t4On + uBurst * 0.85);

    // Billowing storm-cloud curtains along outer flanks
    float flankMask = smoothstep(0.16 * uAspect, 0.80 * uAspect, abs(p.x)) * bottomQuiet;
    float stormA = fbm(vec2(p.x * 2.6, p.y * 1.8 - t * 0.75));
    float stormB = fbm(vec2(p.x * 4.4 + stormA * 0.95, p.y * 2.8 - t * 1.05));
    float asyncStorm = 0.66 + 0.34 * sin(p.y * 3.4 - uPhase * 1.5 + (p.x < 0.0 ? 0.0 : 2.0));
    float stormClouds = pow(max(0.0001, stormB), 1.55) * flankMask * smoothstep(0.14, 0.86, uv.y) * asyncStorm;

    // T4 sky-cleaving electric storm filaments in the outer flanks
    float ridge = 1.0 - abs(fbm(vec2(p.x * 5.6 + stormA * 1.15, p.y * 3.8 - t * 1.45)) * 2.0 - 1.0);
    float filaments = pow(max(0.0001, ridge), 8.6) * flankMask * (0.22 * t3On + 0.88 * t4On);

    // Warm sovereign zenith bloom behind card crown
    vec2 topP = vec2(p.x * 1.05, p.y - 0.56);
    float zenithAura = exp(-dot(topP, topP) * 3.6) * (0.56 + 0.44 * stormA) * (0.48 + 0.48 * t3On);

    vec3 col = bgDark;
    col += mix(uGodPrimary, uGodAccent, clamp(r2 * 0.65 + 0.20, 0.0, 1.0)) * shafts * 0.84;
    col += mix(uGodAccent, vec3(1.0, 0.98, 0.92), 0.44) * zenithAura * (0.58 + 0.36 * uBurst);
    col += uGodPrimary * stormClouds * (0.56 + 0.34 * uBurst + 0.26 * t4On);
    col += mix(uGodAccent, vec3(1.0), 0.55) * filaments * (0.68 + 0.42 * uBurst);
    col = softShoulder(col, 0.36);
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 23.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float alpha = edgeFade * visRamp * (0.96 * uOledBlack + 0.04);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.98));
  }
`,k=`
  uniform float uPhase, uBaseX, uHeight, uSway, uSeed, uWidth;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float s = uv.x;
    float x = uBaseX + sin(s * 4.4 - uPhase * 1.35 + uSeed) * uSway;
    float y = (s - 0.48) * uHeight;
    float z = cos(s * 3.14159 + uSeed) * 0.12;
    float w = (uv.y - 0.5) * uWidth * (0.35 + 0.65 * sin(s * 3.14159));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(x + w, y, z, 1.0);
  }
`,B=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uSeed;
  uniform vec3 uGodPrimary, uGodAccent;
  varying vec2 vUv;
  void main() {
    float u = vUv.x, v = abs((vUv.y - 0.5) * 2.0);
    float endFade = smoothstep(0.0, 0.16, u) * (1.0 - smoothstep(0.84, 1.0, u));
    float crossFade = 1.0 - smoothstep(0.55, 1.0, v);
    if (endFade * crossFade < 0.005 || uAlpha < 0.006) discard;

    float surge = 0.58 + 0.42 * sin(u * 12.0 - uPhase * 2.8 + uSeed * 4.5);
    float core = 1.0 / (1.0 + ppSq(v / 0.12) * 5.2);
    float halo = 1.0 / (1.0 + ppSq(v / 0.42) * 2.1);

    vec3 col = mix(uGodPrimary, uGodAccent, 0.55) * halo * 0.78 + mix(uGodAccent, vec3(1.0, 0.99, 0.94), 0.72) * core * 1.30;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.30);

    float alpha = clamp((halo * 0.46 + core * 0.96) * surge * endFade * crossFade * uAlpha, 0.0, 0.90);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,T=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform sampler2D uSigil;
  uniform float uPhase, uBurst, uAlpha;
  uniform vec3 uGodPrimary, uGodAccent;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = uPhase * 0.12, ca = cos(ang), sa = sin(ang);
    vec2 rp = mat2(ca, -sa, sa, ca) * p;
    vec4 sig = texture2D(uSigil, rp * 0.5 + 0.5);
    if (sig.a < 0.01) discard;

    float core = sig.r, bevelGlow = sig.g, runes = sig.b;
    vec2 rn = rp / max(r, 1e-4);
    float wave = 0.5 + 0.5 * sin(rn.x * 2.4 + rn.y * 2.4 - uPhase * 1.9);

    vec3 col = uGodPrimary * bevelGlow * 0.52;
    col += mix(uGodAccent, vec3(1.0, 0.98, 0.92), 0.42 + 0.24 * uBurst) * core * 1.16;
    col += mix(uGodAccent, vec3(1.0, 0.99, 0.95), 0.50 * ppSq(wave)) * runes * (0.70 + 0.55 * ppSq(wave));
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.36);

    float mask = clamp(core * 1.12 + runes * 1.22 + bevelGlow * 0.50, 0.0, 1.22);
    float a = clamp(mask * uAlpha, 0.0, 0.94);
    if (a < 0.006) discard;
    gl_FragColor = vec4(col * a, a);
  }
`,C=[{minTier:3,xFrac:-.78,sway:.1,width:.28,seed:.5,z:-.88},{minTier:3,xFrac:.78,sway:.1,width:.28,seed:3.6,z:-.87},{minTier:4,xFrac:-.96,sway:.13,width:.22,seed:1.9,z:-.85},{minTier:4,xFrac:.96,sway:.13,width:.22,seed:5,z:-.84}];class L{constructor(){r(this,"root",new y);r(this,"bgMesh");r(this,"bgMat");r(this,"crownMesh");r(this,"crownMat");r(this,"pillars",[]);r(this,"bokeh");r(this,"disposables",[]);r(this,"active",!1);r(this,"level",2);r(this,"flowPhase",0);this.root.visible=!1;const e=new f(1,1);this.bgMat=new m({vertexShader:g,fragmentShader:S,transparent:!0,depthWrite:!1,blending:x,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:1},uAspect:{value:.46},uOledBlack:{value:.96},uGodPrimary:{value:new h("#FFBE38")},uGodAccent:{value:new h("#FFE68A")}}}),this.bgMesh=new p(e,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const a=new f(1,1,28,1);this.disposables.push(a);for(let s=0;s<G;s++){const o=C[s],i=new m({vertexShader:k,fragmentShader:B,transparent:!0,depthWrite:!1,blending:d,side:A,uniforms:{uPhase:{value:0},uAlpha:{value:0},uBaseX:{value:.8},uHeight:{value:3.3},uSway:{value:o.sway},uSeed:{value:o.seed},uWidth:{value:o.width},uGodPrimary:{value:new h("#FFBE38")},uGodAccent:{value:new h("#FFE68A")}}}),l=new p(a,i);l.position.set(0,.08,o.z),l.frustumCulled=!1,l.visible=!1,this.root.add(l),this.pillars.push({mesh:l,mat:i,minTier:o.minTier,xFrac:o.xFrac}),this.disposables.push(i)}const t=new f(3.3,3.3);this.crownMat=new m({vertexShader:g,fragmentShader:T,transparent:!0,depthWrite:!1,blending:d,uniforms:{uSigil:{value:F("ygo_dark_crown")},uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uGodPrimary:{value:new h("#FFBE38")},uGodAccent:{value:new h("#FFE68A")}}}),this.crownMesh=new p(t,this.crownMat),this.crownMesh.position.set(0,1.54,-.94),this.crownMesh.rotation.x=Math.PI*.25,this.crownMesh.frustumCulled=!1,this.root.add(this.crownMesh),this.disposables.push(t,this.crownMat),this.bokeh=new P({count:84,fgCount:16,motion:"rise",style:"celestial",primaryColor:[1,.78,.26],secondaryColor:[1,.92,.56],coreColor:[1,.99,.92],baseSize:.114,speedScale:.94,seedOffset:83.2}),this.root.add(this.bokeh.mesh)}setGodPalette(e=""){const a=e.toLowerCase();let t="#FFBE38",s="#FFE68A",o=[1,.78,.26],i=[1,.92,.56],l=[1,.99,.92];/欧西里斯|天空龙|slifer|osiris/.test(a)?(t="#FF3224",s="#FFB84D",o=[1,.24,.18],i=[1,.74,.34],l=[1,.96,.9]):/欧贝利斯克|巨神兵|obelisk/.test(a)&&(t="#287BFF",s="#82DCFF",o=[.22,.56,1],i=[.58,.88,1],l=[.94,.98,1]),this.bgMat.uniforms.uGodPrimary.value.set(t),this.bgMat.uniforms.uGodAccent.value.set(s),this.crownMat.uniforms.uGodPrimary.value.set(t),this.crownMat.uniforms.uGodAccent.value.set(s);for(const c of this.pillars)c.mat.uniforms.uGodPrimary.value.set(t),c.mat.uniforms.uGodAccent.value.set(s);this.bokeh.setColors(o,i,l)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.crownMesh.visible=!1,this.crownMat.uniforms.uAlpha.value=0;for(const e of this.pillars)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.bokeh.reset()}trigger(e,a,t){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;const s=e===4?1:e===3?.58:.14;this.bgMat.uniforms.uTier.value=s,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.9:.72,this.bokeh.setTier(e===4?1:e===3?.76:.42,e===4?1:0)}update(e){if(!this.active)return;const a=this.level>=3,t=this.level===4,s=Math.max(2.4,e.visHalfW*2.48),o=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(s,o,1),this.flowPhase+=Math.min(e.dt,.05)*(.58+1.22*Math.exp(-e.age*1.4));const i=a?Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(i<=.002&&e.age>.35){this.clear(!0);return}if(this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=i,this.bgMat.uniforms.uAspect.value=s/o,this.crownMesh.visible=a,a){const u=.76+.24*(1-Math.pow(1-Math.min(1,e.age/.38),3)),v=Math.min(1.02,e.visHalfW*1.92/3.3)*u;this.crownMesh.scale.setScalar(v),this.crownMat.uniforms.uPhase.value=this.flowPhase,this.crownMat.uniforms.uBurst.value=e.burstEnvelope,this.crownMat.uniforms.uAlpha.value=Math.min(.95,i*(t?2.25:1.75))}const l=Math.max(3.1,e.visHalfH*1.56),c=Math.min(1,Math.max(0,(e.age-.08)/.34));for(const u of this.pillars){const v=this.level>=u.minTier&&c>.01;u.mesh.visible=v,v&&(u.mat.uniforms.uPhase.value=this.flowPhase,u.mat.uniforms.uBaseX.value=Math.min(1.88,e.visHalfW)*u.xFrac,u.mat.uniforms.uHeight.value=l,u.mat.uniforms.uAlpha.value=Math.min(.92,i*(t?1.56:1.26))*c)}const b=Math.min(1,i*(t?1.52:a?1.28:1.05));this.bokeh.update(this.flowPhase,b,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{L as DivinePillarVfx};
