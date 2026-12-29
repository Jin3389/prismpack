var z=Object.defineProperty;var E=(m,a,s)=>a in m?z(m,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):m[a]=s;var l=(m,a,s)=>E(m,typeof a!="symbol"?a+"":a,s);import{j as G,m as w,H as I,P as A,d as b,aP as k,aM as q,C,M as W,E as y,ay as H,I as L,c as h,e as T}from"./three-CmCihHPk.js";import{D as _}from"./Museum-9onHl6rv.js";import{R as O}from"./revealFrame-8I_BjYdx.js";import{dH as r,dI as N}from"./index-D-bTQVnH.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-BOdISvzk.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BSxjy_C_.js";import"./ProofRedraw-DtKgzPQi.js";const c=54,S={白:"#F3E3B8",蓝:"#3A8FD6",黑:"#7E3BB5",红:"#D9532F",绿:"#2E9659"},V={白:"#D9A75A",蓝:"#6BC2E8",黑:"#C49A45",红:"#F09D42",绿:"#B5C954"},Q=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uShowLeyline;
  uniform float uConfluenceFlash;
  uniform vec3 uCompass;
  uniform vec3 uMana[5];
  uniform float uCrown;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec4 uActiveWUBR;
  uniform float uActiveG;
  uniform float uColorlessMode;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(4.3, 6.9); a *= 0.5; }
    return v;
  }
  float segDist(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    return length(pa - ba * clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0));
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    vec2 cp = p - vec2(0.0, uCompass.z);
    float r = length(cp);

    // 1. Domain-warped dual-terrain painterly chiaroscuro + gilded mineral veins along confluence
    vec2 drift = vec2(nx * 1.65 + uFlowPhase * 0.14, p.y * 1.75 - uFlowPhase * 0.18);
    float m1 = fbm(drift);
    float m2 = fbm(drift * 1.65 + vec2(m1 * 1.05, -m1 * 0.85));
    float frameMask = smoothstep(0.14, 0.88, length(vec2(nx * 0.94, cp.y * 0.72)));
    float mist = smoothstep(0.18, 0.86, m2) * (0.58 + frameMask * 0.64);
    float split = smoothstep(-0.60, 0.60, nx * 0.82 + p.y * 0.34 + (m1 - 0.5) * 0.80);
    vec3 terrainCol = mix(uPrimary, uSecondary, split);
    float ridge = abs(fbm(vec2(nx * 3.1, p.y * 3.0 - uFlowPhase * 0.07)) - 0.5);
    float vein = (1.0 / (1.0 + ppSq(ridge / 0.012))) * frameMask * smoothstep(0.35, 0.85, m1) * 0.42;

    // 2. Molten-gold inlaid 5-fold Cartesian astrolabe leyline (ZERO atan seam, card-centered)
    float leyR = uCompass.x;
    vec2 dial = cp / max(uCompass.xy, vec2(0.0001));
    float dialR = length(dial) * leyR;
    float rot = uFlowPhase * 0.10;
    float cr = cos(rot), sr = sin(rot);
    vec2 dir = mat2(cr, -sr, sr, cr) * dial / max(0.0001, length(dial));
    // Only turn the engraved bezel. Rotating the sockets buries them in the artwork.
    vec2 rp = cp;
    vec2 v0 = uMana[0].xy, v1 = uMana[1].xy, v2 = uMana[2].xy;
    vec2 v3 = uMana[3].xy, v4 = uMana[4].xy;

    float dStar = min(min(segDist(rp, v0, v2), segDist(rp, v2, v4)), min(min(segDist(rp, v4, v1), segDist(rp, v1, v3)), segDist(rp, v3, v0)));
    float dPoly = min(min(segDist(rp, v0, v1), segDist(rp, v1, v2)), min(min(segDist(rp, v2, v3), segDist(rp, v3, v4)), segDist(rp, v4, v0)));

    // Traveling luminous mana-current pulse along inlaid gold star & pentagon
    float pulseWave = 0.70 + 0.30 * sin(r * 16.0 - uFlowPhase * 2.4);
    float starCore = (1.0 / (1.0 + ppSq(dStar / 0.0064))) * 1.05 * pulseWave;
    float starHalo = exp(-dStar * 20.0) * 0.44;
    float polyCore = (1.0 / (1.0 + ppSq(dPoly / 0.0048))) * 0.68;

    // Double-bevel compass bezel + smooth 10-fold algebraic degree ticks (ZERO atan, ZERO step aliasing)
    float c2 = dir.x * dir.x - dir.y * dir.y;
    float s2 = 2.0 * dir.x * dir.y;
    float c4 = c2 * c2 - s2 * s2;
    float tickWave = 0.5 + 0.5 * (c4 * c2 - (2.0 * c2 * s2) * s2);
    float bezelBand = smoothstep(leyR * 1.01, leyR * 1.03, dialR) * (1.0 - smoothstep(leyR * 1.09, leyR * 1.11, dialR));
    float outerRimA = (1.0 / (1.0 + ppSq((dialR - leyR * 1.02) / 0.0048))) * 0.82;
    float outerRimB = (1.0 / (1.0 + ppSq((dialR - leyR * 1.10) / 0.0042))) * 0.66;
    float innerRim = (1.0 / (1.0 + ppSq((dialR - leyR * 0.96) / 0.0040))) * 0.54;
    float bezelTicks = bezelBand * tickWave * 0.58;

    float uiClear = smoothstep(-0.76, -0.51, p.y);
    float leyLines = (polyCore + (starCore + starHalo + outerRimA) * uShowLeyline
      + (outerRimB + innerRim + bezelTicks) * uCrown) * uShowLeyline * uiClear;

    float isColorless = step(0.5, uColorlessMode);
    float isVoid = step(0.5, uColorlessMode) * (1.0 - step(1.5, uColorlessMode));
    // Blind Eternities concave 4-point wastes astroid sigil (zero atan, zero signed pow)
    float astR = sqrt(max(0.0, leyR * 0.62));
    float dAst = abs(sqrt(max(0.0, abs(cp.x))) + sqrt(max(0.0, abs(cp.y))) - astR);
    float wastesSigil = isVoid * ((1.0 / (1.0 + ppSq(dAst / 0.014))) * 1.18 + exp(-dAst * 24.0) * 0.42) * uShowLeyline * uiClear;

    // 5 Faceted WUBRG Mana-Node Jewels (extinguished to muted platinum/pewter on colorless cards)
    float d0 = length(rp - v0), d1 = length(rp - v1), d2 = length(rp - v2), d3 = length(rp - v3), d4 = length(rp - v4);
    vec3 idleNode = mix(vec3(0.55, 0.44, 0.28), mix(vec3(0.46, 0.52, 0.64), vec3(0.62, 0.63, 0.65), step(1.5, uColorlessMode)), isColorless);
    float idleGain = mix(0.40, 0.28, isColorless);
    vec3 nodeCol = vec3(0.0);
    nodeCol += mix(idleNode, vec3(1.0, 0.96, 0.80), uActiveWUBR.x) * exp(-ppSq(d0 / 0.038)) * mix(idleGain, 1.35, uActiveWUBR.x) * uMana[0].z;
    nodeCol += mix(idleNode, vec3(0.32, 0.78, 1.0), uActiveWUBR.y) * exp(-ppSq(d1 / 0.038)) * mix(idleGain, 1.35, uActiveWUBR.y) * uMana[1].z;
    nodeCol += mix(idleNode, vec3(0.76, 0.36, 0.96), uActiveWUBR.z) * exp(-ppSq(d2 / 0.038)) * mix(idleGain, 1.35, uActiveWUBR.z) * uMana[2].z;
    nodeCol += mix(idleNode, vec3(1.0, 0.42, 0.20), uActiveWUBR.w) * exp(-ppSq(d3 / 0.038)) * mix(idleGain, 1.35, uActiveWUBR.w) * uMana[3].z;
    nodeCol += mix(idleNode, vec3(0.28, 0.88, 0.50), uActiveG)      * exp(-ppSq(d4 / 0.038)) * mix(idleGain, 1.35, uActiveG) * uMana[4].z;
    float nodeCores = (exp(-d0 * 65.0) * uMana[0].z + exp(-d1 * 65.0) * uMana[1].z + exp(-d2 * 65.0) * uMana[2].z
      + exp(-d3 * 65.0) * uMana[3].z + exp(-d4 * 65.0) * uMana[4].z) * uShowLeyline * uiClear * mix(1.0, 0.42, isColorless);
    nodeCol *= uShowLeyline * uiClear;

    float topCrown = exp(-ppSq(nx / 0.64)) * smoothstep(0.30, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float manaCrown = topCrown * (0.48 + 0.68 * m2) * uiClear;
    float confluence = exp(-ppSq(r / (leyR * 1.24))) * uConfluenceFlash * 0.72;
    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = mix(vec3(0.008, 0.007, 0.005), vec3(0.006, 0.007, 0.011), isColorless) * (1.0 - uOledBlack * 0.86);
    vec3 bismuthShift = vec3(0.06, -0.02, 0.09) * sin(r * 14.0 - uFlowPhase * 1.4 + m1 * 3.0);
    vec3 colorlessMetal = mix(vec3(0.80, 0.86, 0.95) + bismuthShift, vec3(0.84, 0.84, 0.81), step(1.5, uColorlessMode));
    vec3 moltenGold = mix(vec3(0.96, 0.80, 0.46), colorlessMetal, isColorless);
    vec3 ivoryHot = mix(vec3(1.0, 0.97, 0.88), vec3(0.95, 0.97, 1.0), isColorless);
    float leyScale = mix(0.88, mix(0.56, 0.68, step(1.5, uColorlessMode)), isColorless);

    vec3 col = bgBase
      + terrainCol * (mist * 0.78 + manaCrown * 0.70 + confluence * 0.68)
      + moltenGold * (leyLines * leyScale + vein * 0.76 + wastesSigil * 0.92)
      + nodeCol
      + ivoryHot * (nodeCores * 0.92 + (starCore * uShowLeyline * uiClear * 0.22 + wastesSigil * 0.34));
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = mist * 0.72 + manaCrown * 0.62 + leyLines * 0.80 + vein * 0.55 + length(nodeCol) * 0.65 + confluence;
    float alpha = clamp((uOledBlack * 0.78 + lum) * edgeFade * uAlpha, 0.0, 0.97);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,K=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aVariant;
  attribute float aFlip;
  attribute float aColorMix;
  uniform float uDensityCap;
  uniform float uAllowFg;
  varying vec2 vAtlasUv;
  varying float vSeed;
  varying float vKeep;
  varying float vColorMix;
  varying float vIsFg;

  void main() {
    vec2 localUv = vec2(aFlip > 0.0 ? uv.x : 1.0 - uv.x, uv.y);
    vAtlasUv = (vec2(mod(aVariant, 2.0), floor(aVariant * 0.5)) + localUv) * 0.5;
    vSeed = aSeed;
    vColorMix = aColorMix;
    vIsFg = aIsFg;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    vKeep = tierKeep * mix(1.0, uAllowFg, aIsFg);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,Y=`
  precision highp float;
  uniform sampler2D uAtlas;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform float uColorlessMode;
  varying vec2 vAtlasUv;
  varying float vSeed;
  varying float vKeep;
  varying float vColorMix;
  varying float vIsFg;

  void main() {
    if (vKeep < 0.01) discard;
    vec4 tex = texture2D(uAtlas, vAtlasUv);
    if (tex.a < 0.02) discard;
    float twinkle = 0.58 + 0.42 * sin(uFlowPhase * (2.1 + vSeed * 2.5) + vSeed * 23.0);
    vec3 baseCol = mix(uPrimary, uSecondary, vColorMix);
    vec3 sparkTip = mix(vec3(1.0, 0.95, 0.82), vec3(0.94, 0.97, 1.0), step(0.5, uColorlessMode));
    vec3 col = mix(baseCol, sparkTip, tex.g * 0.58 + twinkle * 0.24);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);
    float alpha = clamp(tex.a * twinkle * uAlpha * vKeep, 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function j(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.save(),e.translate(128*.5,128*.5);const o=e.createRadialGradient(0,0,2,0,0,44);o.addColorStop(0,"rgba(255,255,250,0.96)"),o.addColorStop(.36,"rgba(255,244,215,0.56)"),o.addColorStop(1,"rgba(255,235,190,0)"),e.fillStyle=o,e.fillRect(-44,-44,88,88),e.restore(),e.save(),e.translate(128*1.5,128*.5);const i=e.createRadialGradient(0,0,1,0,0,36);i.addColorStop(0,"rgba(255,255,255,0.98)"),i.addColorStop(.32,"rgba(255,236,195,0.72)"),i.addColorStop(1,"rgba(255,220,160,0)"),e.fillStyle=i,e.beginPath(),e.moveTo(0,-36),e.quadraticCurveTo(3,-3,30,0),e.quadraticCurveTo(3,3,0,36),e.quadraticCurveTo(-3,3,-30,0),e.quadraticCurveTo(-3,-3,0,-36),e.closePath(),e.fill(),e.restore(),e.save(),e.translate(128*.5,128*1.5),e.rotate(.24);const n=e.createLinearGradient(0,-38,0,38);n.addColorStop(0,"rgba(255,250,235,0)"),n.addColorStop(.35,"rgba(255,245,215,0.92)"),n.addColorStop(.7,"rgba(255,232,185,0.42)"),n.addColorStop(1,"rgba(255,220,160,0)"),e.fillStyle=n,e.beginPath(),e.ellipse(0,0,7,38,0,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.translate(128*1.5,128*1.5);const u=e.createRadialGradient(0,0,1,0,0,28);u.addColorStop(0,"rgba(255,255,255,0.95)"),u.addColorStop(.45,"rgba(255,235,190,0.48)"),u.addColorStop(1,"rgba(255,220,160,0)"),e.fillStyle=u,e.fillRect(-28,-28,56,56),e.restore();const f=new T(s);return f.needsUpdate=!0,f}class re{constructor(){l(this,"root",new G);l(this,"frame",new O("mtg"));l(this,"compass",new w(.42,.64,.08));l(this,"nodes",Array.from({length:5},()=>new w));l(this,"spaceQuad");l(this,"spaceMat");l(this,"fireflyInst");l(this,"fireflyMat");l(this,"specs",[]);l(this,"dummy",new I);l(this,"disposables",[]);l(this,"flowPhase",0);l(this,"lastElapsed",0);l(this,"active",!1);this.root.visible=!1;const a=new A(1,1);this.spaceMat=new b({vertexShader:_,fragmentShader:Q,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.65},uShowLeyline:{value:0},uConfluenceFlash:{value:0},uCompass:{value:this.compass},uMana:{value:this.nodes},uCrown:{value:0},uPrimary:{value:new C("#D9532F")},uSecondary:{value:new C("#2E9659")},uActiveWUBR:{value:new q(1,1,1,1)},uActiveG:{value:1},uColorlessMode:{value:0}},transparent:!0,blending:k,depthWrite:!1}),this.spaceQuad=new W(a,this.spaceMat),this.spaceQuad.position.set(0,0,-1.18),this.spaceQuad.frustumCulled=!1,this.root.add(this.spaceQuad),this.disposables.push(a,this.spaceMat);const s=j(),e=new A(.15,.15),o=new Float32Array(c),i=new Float32Array(c),n=new Float32Array(c),u=new Float32Array(c),f=new Float32Array(c),d=new Float32Array(c);for(let t=0;t<c;t++){const v=t>=c-12;o[t]=r(t*12.3+2.7),i[t]=t/c,n[t]=v?1:0,u[t]=t%4,f[t]=t%2===0?1:-1,d[t]=t%2===0?r(t*4.1)*.35:.65+r(t*4.1)*.35,this.specs.push({side:t%2===0?-1:1,xFrac:v?.72+r(t*5.3)*.22:.2+r(t*5.3)*.72,yOffset:r(t*7.9),z:v?.58+r(t*3.7)*.08:-.76-r(t*3.7)*.28,speed:v?.1+r(t*4.9)*.07:.08+r(t*4.9)*.06,scale:v?.88+r(t*6.1)*.5:.66+r(t*6.1)*.64,phase:r(t*10.3)*Math.PI*2,spin:(r(t*13.7)-.5)*.9,isFg:v})}e.setAttribute("aSeed",new y(o,1)),e.setAttribute("aTierRank",new y(i,1)),e.setAttribute("aIsFg",new y(n,1)),e.setAttribute("aVariant",new y(u,1)),e.setAttribute("aFlip",new y(f,1)),e.setAttribute("aColorMix",new y(d,1)),this.fireflyMat=new b({vertexShader:K,fragmentShader:Y,uniforms:{uAtlas:{value:s},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:0},uPrimary:{value:new C("#D9532F")},uSecondary:{value:new C("#2E9659")},uColorlessMode:{value:0}},transparent:!0,blending:H,depthWrite:!1}),this.fireflyInst=new L(e,this.fireflyMat,c),this.fireflyInst.frustumCulled=!1,this.root.add(this.fireflyInst),this.disposables.push(s,e,this.fireflyMat)}setPaletteFromHint(a=""){const{colorlessMode:s,flags:e,keys:o}=N(a);this.spaceMat.uniforms.uActiveWUBR.value.set(e[0],e[1],e[2],e[3]),this.spaceMat.uniforms.uActiveG.value=e[4],this.spaceMat.uniforms.uColorlessMode.value=s,this.fireflyMat.uniforms.uColorlessMode.value=s;const i=o[0]??"红",n=s===1?"#9BA8C6":s===2?"#B8BDC6":S[i]??"#D9532F",u=s===1?"#C5B4E3":s===2?"#D6CEBE":o.length===1?V[i]??"#F09D42":S[o[o.length-1]]??"#2E9659";this.spaceMat.uniforms.uPrimary.value.set(n),this.spaceMat.uniforms.uSecondary.value.set(u),this.fireflyMat.uniforms.uPrimary.value.set(n),this.fireflyMat.uniforms.uSecondary.value.set(u)}resetSubLayers(){this.spaceMat.uniforms.uAlpha.value=0,this.fireflyMat.uniforms.uAlpha.value=0}trigger(a,s,e,o=""){this.resetSubLayers(),this.active=!0,this.lastElapsed=e,this.flowPhase=0,this.root.visible=!0,o&&this.setPaletteFromHint(o)}update(a){if(!this.active)return;const s=a.level===4,e=a.level===3,o=s?.36:e?.28:0,i=Math.max(a.burstEnvelope,o*a.breathBlend);if(i<.004&&a.age>.2){this.root.visible=!1;return}this.root.visible=!0;const n=Math.min(.05,Math.max(0,a.elapsed-this.lastElapsed));this.lastElapsed=a.elapsed,this.flowPhase+=n*(1-.48*a.breathBlend);const u=(6.6+1.18)/6.6;this.spaceQuad.scale.set(a.visHalfW*2.04*u,a.visHalfH*2.04*u,1),this.frame.project(a,this.spaceQuad.position.z);const f=2/this.spaceQuad.scale.y,d=this.frame.radiusX(.48)*f,t=this.frame.radiusY(.51)*f;this.compass.set(d,t,this.frame.centerY*f),this.nodes[0].set(0,t,h.smoothstep(a.age,0,.13)),this.nodes[1].set(d,t*.3,h.smoothstep(a.age,.09,.22)),this.nodes[2].set(d*.56,-t*.98,h.smoothstep(a.age,.18,.31)),this.nodes[3].set(-d*.56,-t*.98,h.smoothstep(a.age,.27,.4)),this.nodes[4].set(-d,t*.3,h.smoothstep(a.age,.36,.49)),this.spaceMat.uniforms.uCrown.value=s?h.smoothstep(a.age,.42,.66):0;const v=Math.exp(-Math.pow((a.age-.56)/.2,2));this.spaceMat.uniforms.uFlowPhase.value=this.flowPhase;const F=h.clamp(i/.22,0,1);this.spaceMat.uniforms.uAlpha.value=F*(s?.96:e?.86:.64),this.spaceMat.uniforms.uAspect.value=Math.max(.32,a.visHalfW/Math.max(.1,a.visHalfH)),this.spaceMat.uniforms.uOledBlack.value=s?.97:e?.86:.65,this.spaceMat.uniforms.uShowLeyline.value=(s?1.06:e?.84:.44)*h.smoothstep(a.age,0,.4),this.spaceMat.uniforms.uConfluenceFlash.value=v*(s?1:e?.72:.42);const R=Math.min(2.15,a.visHalfW),M=Math.max(1.8,a.visHalfH);this.fireflyMat.uniforms.uFlowPhase.value=this.flowPhase,this.fireflyMat.uniforms.uAlpha.value=i*(s?.96:e?.82:.64),this.fireflyMat.uniforms.uDensityCap.value=s?1:e?.72:.44,this.fireflyMat.uniforms.uAllowFg.value=s?1:0;for(let g=0;g<c;g++){const p=this.specs[g],x=(p.yOffset+this.flowPhase*p.speed)%1,P=Math.sin(x*Math.PI),B=Math.sin(this.flowPhase*1.15+p.phase)*(p.isFg?.08:.14),D=p.side*p.xFrac*R+B,U=-M*.56+x*(M*1.46);this.dummy.position.set(D,U,p.z),this.dummy.rotation.set(0,0,this.flowPhase*p.spin+p.phase),this.dummy.scale.setScalar(p.scale*P*a.easeRise),this.dummy.updateMatrix(),this.fireflyInst.setMatrixAt(g,this.dummy.matrix)}this.fireflyInst.instanceMatrix.needsUpdate=!0}clear(a){this.active=!1,a&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const a of this.disposables)a.dispose()}}export{re as MtgManaPentagramVfx};
