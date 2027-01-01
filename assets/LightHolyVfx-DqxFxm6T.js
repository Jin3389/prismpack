var R=Object.defineProperty;var T=(p,a,s)=>a in p?R(p,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[a]=s;var l=(p,a,s)=>T(p,typeof a!="symbol"?a+"":a,s);import{b as B}from"./bookShoulder-CkUGnNCp.js";import{j as C,P as g,d as w,aP as q,M as b,ay as F,B as D,J as v,aa as O,c as M}from"./three-BEmFrNu2.js";import{dH as r}from"./index-C6zrtPyH.js";import"./Museum-BuBe2aAW.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DQNd71qJ.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-DVzQ_-o5.js";import"./ProofRedraw-DtKgzPQi.js";const h=124,S=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,j=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uArcX, uFlowPhase, uAlpha, uBeamReach, uAnticipate, uFlash, uTier, uAspect;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = ROT * p * 2.03 + vec2(3.7, 7.1); a *= 0.5; }
    return v;
  }
  vec3 softShoulder(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b)) * 0.42); }

  void main() {
    if (uAlpha < 0.006) discard;
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);

    // Deeper warm-obsidian cathedral velvet so golden sunbeams & solar arc pop with sacred contrast (NO muddy brown wash!)
    vec3 skyCol = mix(vec3(0.006, 0.004, 0.002), vec3(0.032, 0.019, 0.008), smoothstep(-0.95, 1.0, p.y) * 0.78);
    skyCol *= (1.0 - uAnticipate * 0.40);

    // Off-axis upper-right sacred solar origin
    vec2 sun = vec2(min(uAspect * 0.78, 0.52), 0.94);
    vec2 toP = p - sun;
    float dist = length(toP);
    vec2 dir = toP / max(0.001, dist);

    // 3 Asymmetric Big-Medium-Small Diagonal Cathedral Tyndall Shafts (ZERO atan!)
    float downMask = (1.0 - smoothstep(-0.18, 0.06, dir.y)) * (1.0 - smoothstep(0.76, 0.99, abs(dir.x)));
    float reachMask = 1.0 - smoothstep(uBeamReach * 0.55, max(uBeamReach * 0.55 + 0.20, uBeamReach * 2.45), dist);
    float radialDecay = exp(-dist * 0.58);
    float fan = dir.x / max(0.32, -dir.y);
    float sway = sin(uFlowPhase * 0.24) * 0.032;

    float heroA = 1.0 / (1.0 + ppSq((fan + 0.34 + sway) / 0.16) * 3.2);
    float heroB = 1.0 / (1.0 + ppSq((fan + 0.02 - sway * 0.7) / 0.11) * 3.8);
    float heroC = 1.0 / (1.0 + ppSq((fan + 0.72 + sway * 0.5) / 0.13) * 3.6);
    float heroShafts = max(heroA * 1.05, max(heroB * 0.86, heroC * 0.72));

    float silk = ppSq(max(0.0001, fbm3(vec2(fan * 5.0 + uFlowPhase * 0.09, dist * 0.42 - uFlowPhase * 0.06))));
    float haze = 0.68 + 0.32 * fbm3(vec2(nx * 1.4, p.y * 1.4) + vec2(-uFlowPhase * 0.09, uFlowPhase * 0.07));
    float breathPulse = 0.84 + 0.16 * sin(uFlowPhase * 1.05);
    float tyndall = (heroShafts * 0.80 + silk * 0.44) * haze * downMask * reachMask * radialDecay * breathPulse;

    // TWIN-RIVAL FOCAL SIGNATURE (mirrors SakuraDark's upper-left silver lunar crescent!):
    // Hair-fine partial warm-gold solar corona arc behind card's upper-right silhouette (dissolves to 0.0 on lower-left!)
    vec2 discD = p - vec2(0.0, 0.08);
    float dr = length(discD);
    vec2 discDir = discD / max(0.001, dr);
    float R = min(uAspect * 0.80, 0.45);
    vec2 sunArcDir = normalize(vec2(uArcX, 0.73));
    float arcMask = pow(smoothstep(-0.16, 0.92, dot(discDir, sunArcDir)), 2.15);
    float solarRim = exp(-ppSq((dr - R) / 0.0056)) * arcMask * (0.65 + 0.55 * uTier) * breathPulse;
    float solarHalo = exp(-ppSq((dr - R - 0.010) / 0.028)) * arcMask * (0.36 + 0.32 * uTier) * breathPulse;
    float outerCorona = smoothstep(R - 0.012, R + 0.010, dr) * exp(-max(0.0, dr - R) * 6.0) * arcMask
      * (0.40 + 0.75 * fbm3(discDir * 4.4 - vec2(uFlowPhase * 0.08, uFlowPhase * 0.06))) * (0.48 + 0.44 * uTier) * breathPulse;

    // Crisp upper-right solar diamond jewel glint right outside card's upper-right corner!
    vec2 jewel = discD - sunArcDir * R;
    float jr = length(jewel);
    float jCore = 1.0 / (1.0 + ppSq(jr / 0.017) * 5.0);
    float jStreak = (1.0 / (1.0 + ppSq(jewel.y / 0.0055) * 6.0)) * exp(-abs(jewel.x) / (0.14 + 0.14 * uFlash + 0.08 * uTier));
    float jVert = (1.0 / (1.0 + ppSq(jewel.x / 0.0055) * 6.0)) * exp(-abs(jewel.y) / (0.09 + 0.08 * uFlash));

    // Stained-glass pearl-rose whisper strictly on main shaft shoulder
    float prismEdge = exp(-ppSq((abs(fan + 0.34 + sway) - 0.15) / 0.055)) * downMask * reachMask * radialDecay;
    vec3 beamCol = mix(vec3(0.92, 0.58, 0.16), vec3(1.00, 0.96, 0.80), smoothstep(0.18, 0.82, heroShafts));
    vec3 prismCol = vec3(1.00, 0.86, 0.94) * prismEdge * (0.14 + 0.24 * uFlash + 0.14 * uTier);
    float crownGlow = exp(-dist * dist * 2.2) * (0.32 + 0.24 * uTier + 0.28 * uFlash);

    vec3 col = skyCol
      + beamCol * (tyndall * (1.38 + 0.48 * uTier) + crownGlow)
      + prismCol
      + vec3(0.98, 0.70, 0.24) * (outerCorona * 0.82 + solarHalo * 0.56)
      + vec3(1.00, 0.96, 0.82) * (solarRim * 1.25 + (jCore * 1.15 + jStreak * 0.58 + jVert * 0.34) * (0.45 + 0.45 * uTier + 0.40 * uFlash));
    col = softShoulder(col) + (hash21(gl_FragCoord.xy) - 0.5) / 255.0;

    float alpha = clamp((0.90 + tyndall * 0.06 + solarRim * 0.04) * uAlpha, 0.0, 0.98);
    gl_FragColor = vec4(col, alpha);
  }
`,_=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase, uAlpha, uFlareScale, uOverdrive, uFlash, uTier, uAspect;
  varying vec2 vUv;

  vec3 softShoulder(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b)) * 0.44); }

  void main() {
    if (uAlpha < 0.006) discard;
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    vec2 sun = vec2(min(uAspect * 0.78, 0.52), 0.94);
    vec2 d = p - sun;
    float r = length(d);

    float core = 1.0 / (1.0 + ppSq(r / max(0.025, 0.055 * uFlareScale)) * 4.0);
    float midCorona = 1.0 / (1.0 + ppSq(r / max(0.08, 0.20 * uFlareScale)) * 2.2);
    float outerAura = exp(-r * 2.6) * (0.28 + 0.20 * uTier);

    float hBase = exp(-abs(d.x) / max(0.24, 0.85 * uFlareScale));
    float hCore = (1.0 / (1.0 + ppSq(d.y / 0.014) * 5.0)) * hBase;
    float hChroma = (1.0 / (1.0 + ppSq((d.y - 0.012) / 0.018) * 4.4)) * hBase * 0.30;

    // Exact algebraic D6 6-point aperture starburst (ZERO atan!)
    float rotA = uFlowPhase * 0.09;
    float cs = cos(rotA), sn = sin(rotA);
    vec2 q = abs(mat2(cs, -sn, sn, cs) * d);
    const vec2 n30 = vec2(-0.5, 0.8660254);
    q -= 2.0 * max(0.0, dot(q, n30)) * n30;
    q.y = abs(q.y);
    float starburst = (1.0 / (1.0 + ppSq(q.y / 0.011) * 5.2)) * exp(-q.x / max(0.16, 0.55 * uFlareScale)) * (0.48 + 0.52 * uTier);

    vec2 diag = vec2((d.x + d.y) * 0.7071, (d.y - d.x) * 0.7071);
    float xRays = ((1.0 / (1.0 + ppSq(diag.y / 0.014) * 5.2)) * exp(-abs(diag.x) / 0.72)
      + (1.0 / (1.0 + ppSq(diag.x / 0.014) * 5.2)) * exp(-abs(diag.y) / 0.72)) * uOverdrive * 0.52;

    vec3 col = vec3(1.00, 0.99, 0.92) * core * (1.55 + 0.45 * uFlash)
      + vec3(1.00, 0.88, 0.54) * (midCorona * 0.72 + hCore * 0.96 + starburst * 0.78 + xRays)
      + vec3(0.96, 0.62, 0.20) * outerAura
      + vec3(0.80, 0.93, 1.00) * hChroma;
    col = softShoulder(col);
    float lum = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
    gl_FragColor = vec4(col, lum * uAlpha);
  }
`,E=`
  attribute float aPhase; attribute float aSize; attribute float aTierRank; attribute float aIsFg; attribute float aIsBokeh;
  uniform float uFlowPhase, uAlpha, uHalfW, uDensityCap, uAllowFg;
  varying float vAlpha; varying float vIsBokeh; varying float vBeamLit; varying float vTint;
  float ppSq(float x) { return x * x; }
  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    vec3 pos = position;
    float t = uFlowPhase * (0.26 + 0.14 * fract(aPhase * 1.9)) + aPhase;
    pos.y = mod(pos.y + t * 0.42 + 3.6, 7.2) - 3.6;
    pos.x += sin(t * 1.08 + aPhase * 2.7) * 0.14;
    if (aIsFg > 0.5) { float side = pos.x < 0.0 ? -1.0 : 1.0; pos.x = side * max(uHalfW + 0.20, abs(pos.x)); }

    vec2 toSun = vec2(pos.x * 0.34, pos.y * 0.38) - vec2(0.36, 0.94);
    vec2 bDir = toSun / max(0.001, length(toSun));
    float fan = bDir.x / max(0.32, -bDir.y);
    float inShaft = max(1.0 / (1.0 + ppSq((fan + 0.34) / 0.22) * 3.0), 1.0 / (1.0 + ppSq((fan + 0.02) / 0.18) * 3.2));
    vBeamLit = clamp(inShaft * (1.0 - smoothstep(-0.15, 0.20, bDir.y)), 0.0, 1.0);

    float twinkle = 0.38 + 0.62 * pow(max(0.0001, 0.5 + 0.5 * sin(uFlowPhase * 3.4 + aPhase * 6.1)), 2.4);
    float yEnv = smoothstep(-3.55, -2.50, pos.y) * (1.0 - smoothstep(2.50, 3.55, pos.y));
    vAlpha = yEnv * twinkle * (0.42 + 0.85 * vBeamLit) * uAlpha * tierKeep * mix(1.0, uAllowFg, aIsFg);
    vIsBokeh = aIsBokeh; vTint = fract(aPhase * 4.3);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * (1.0 + 0.28 * vBeamLit) * (300.0 / max(1.0, -mvPos.z)), 2.4, 30.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,L=`
  precision highp float; float ppSq(float x){return x*x;}
  varying float vAlpha; varying float vIsBokeh; varying float vBeamLit; varying float vTint;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0; float r = length(uv); if (r > 1.0) discard;
    float bokeh = (1.0 - smoothstep(0.38, 1.0, r)) * 0.52 + exp(-ppSq((r - 0.72) / 0.14)) * 0.28;
    float star = exp(-abs(uv.x) * 15.0) * exp(-abs(uv.y) * 2.6) + exp(-abs(uv.y) * 15.0) * exp(-abs(uv.x) * 2.6);
    float shape = mix(star * 0.86 + exp(-r * 6.8) * 1.16, bokeh, vIsBokeh);
    vec3 col = mix(vec3(0.98, 0.78, 0.36), vec3(1.00, 0.99, 0.90), clamp(vTint * 0.55 + vBeamLit * 0.55, 0.0, 1.0));
    gl_FragColor = vec4(col, shape * vAlpha);
  }
`;class J{constructor(){l(this,"root",new C);l(this,"active",!1);l(this,"flowPhase",0);l(this,"skyMesh");l(this,"skyMat");l(this,"flareMesh");l(this,"flareMat");l(this,"moteMat");l(this,"disposables",[]);this.root.name="LightHolyVfx",this.root.visible=!1;const a=new g(1,1);this.skyMat=new w({vertexShader:S,fragmentShader:j,uniforms:{uArcX:{value:.68},uFlowPhase:{value:0},uAlpha:{value:0},uBeamReach:{value:0},uAnticipate:{value:0},uFlash:{value:0},uTier:{value:0},uAspect:{value:.48}},transparent:!0,depthWrite:!1,blending:q}),this.skyMesh=new b(a,this.skyMat),this.skyMesh.position.set(0,0,-.94),this.skyMesh.renderOrder=-6,this.root.add(this.skyMesh);const s=new g(1,1);this.flareMat=new w({vertexShader:S,fragmentShader:_,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uFlareScale:{value:1},uOverdrive:{value:0},uFlash:{value:0},uTier:{value:0},uAspect:{value:.48}},transparent:!0,depthWrite:!1,blending:F}),this.flareMesh=new b(s,this.flareMat),this.flareMesh.position.set(0,0,-.84),this.flareMesh.renderOrder=-3,this.root.add(this.flareMesh);const u=new Float32Array(h*3),f=new Float32Array(h),c=new Float32Array(h),m=new Float32Array(h),o=new Float32Array(h),t=new Float32Array(h);for(let e=0;e<h;e++){const n=e>=Math.floor(h*.8),x=e%2===0?-1:1;u[e*3]=n?x*(1.3+r(e*13+1)*.62):(r(e*13+2)-.5)*4.2,u[e*3+1]=(r(e*13+3)-.5)*6.8,u[e*3+2]=n?.58+r(e*13+4)*.16:-.86-r(e*13+5)*.06,f[e]=r(e*17+6)*6.283;const y=r(e*19+9)>.68;c[e]=y?n?.22+r(e*17+7)*.14:.15+r(e*17+8)*.15:n?.13+r(e*17+7)*.09:.08+r(e*17+8)*.1,m[e]=e/h,o[e]=n?1:0,t[e]=y?1:0}const i=new D;i.setAttribute("position",new v(u,3)),i.setAttribute("aPhase",new v(f,1)),i.setAttribute("aSize",new v(c,1)),i.setAttribute("aTierRank",new v(m,1)),i.setAttribute("aIsFg",new v(o,1)),i.setAttribute("aIsBokeh",new v(t,1)),this.moteMat=new w({vertexShader:E,fragmentShader:L,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.38},uDensityCap:{value:.42},uAllowFg:{value:0}},transparent:!0,depthWrite:!1,blending:F});const d=new O(i,this.moteMat);d.renderOrder=4,this.root.add(d),this.disposables.push(a,this.skyMat,s,this.flareMat,i,this.moteMat),this.resetSubLayers()}fitBook(a,s){this.skyMat.uniforms.uArcX.value=B(a.aspect,a.fov,s)}resetSubLayers(){this.skyMat.uniforms.uArcX.value=.68,this.flowPhase=0,this.skyMat.uniforms.uFlowPhase.value=0,this.skyMat.uniforms.uAlpha.value=0,this.skyMat.uniforms.uBeamReach.value=0,this.skyMat.uniforms.uAnticipate.value=0,this.skyMat.uniforms.uFlash.value=0,this.flareMat.uniforms.uFlowPhase.value=0,this.flareMat.uniforms.uAlpha.value=0,this.flareMat.uniforms.uOverdrive.value=0,this.flareMat.uniforms.uFlash.value=0,this.moteMat.uniforms.uFlowPhase.value=0,this.moteMat.uniforms.uAlpha.value=0,this.moteMat.uniforms.uAllowFg.value=0}trigger(a,s,u){this.resetSubLayers(),this.active=a>=2,this.root.visible=this.active}update(a){if(!this.active)return;const s=a.breathFloor*a.breathBlend,u=Math.max(a.burstEnvelope,s*1.18);if(u<=.004&&a.age>.25){this.root.visible=!1;return}this.root.visible=!0;const f=Math.max(2.4,a.visHalfW*2.48),c=Math.max(4.4,a.visHalfH*2.48),m=f/Math.max(.01,c);this.skyMesh.scale.set(f,c,1),this.flareMesh.scale.set(f,c,1);const o=a.level>=3,t=a.level===4,i=Math.min(2.15,a.visHalfW),d=t?1:o?.58:.15,e=M.clamp(u/.22,0,1),n=Math.max(0,1-Math.min(a.age/.9,1));this.flowPhase+=Math.min(a.dt,.05)*(.64+n*(t?.84:o?.6:.4));const x=Math.sin(M.clamp(a.age/.075,0,1)*Math.PI),y=M.clamp((a.age-.06)/.46,0,1),A=Math.sin(M.clamp((a.age-.05)/.28,0,1)*Math.PI),k=.22+(1-Math.pow(1-y,4.2))*(t?1.24:o?1.04:.78),P=.46+(1-Math.pow(1-y,3.8))*(t?.76:o?.58:.4)+Math.sin(this.flowPhase*1.25)*.045*a.breathBlend;this.skyMat.uniforms.uFlowPhase.value=this.flowPhase,this.skyMat.uniforms.uAlpha.value=e*(t?.98:o?.94:.84),this.skyMat.uniforms.uBeamReach.value=k,this.skyMat.uniforms.uAnticipate.value=x,this.skyMat.uniforms.uFlash.value=A,this.skyMat.uniforms.uTier.value=d,this.skyMat.uniforms.uAspect.value=m,this.flareMat.uniforms.uFlowPhase.value=this.flowPhase,this.flareMat.uniforms.uAlpha.value=e*(t?.94:o?.84:.7),this.flareMat.uniforms.uFlareScale.value=P,this.flareMat.uniforms.uOverdrive.value=t?.55+n*.6:0,this.flareMat.uniforms.uFlash.value=A,this.flareMat.uniforms.uTier.value=d,this.flareMat.uniforms.uAspect.value=m,this.moteMat.uniforms.uFlowPhase.value=this.flowPhase,this.moteMat.uniforms.uAlpha.value=Math.max(a.burstEnvelope*.94,e*.88)*(t?1:o?.88:.7),this.moteMat.uniforms.uHalfW.value=i,this.moteMat.uniforms.uDensityCap.value=t?1:o?.76:.42,this.moteMat.uniforms.uAllowFg.value=t?1:0}clear(a){this.active=!1,a&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const a of this.disposables)a.dispose()}}export{J as LightHolyVfx};
