var R=Object.defineProperty;var I=(d,e,s)=>e in d?R(d,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):d[e]=s;var r=(d,e,s)=>I(d,typeof e!="symbol"?e+"":e,s);import{j as T,A as U,P as S,d as y,aP as G,M as k,z as v,ay as B,I as W,c as g,e as D,L as A}from"./three-BGhJ2h_g.js";import{D as V}from"./Museum-BpKFeEg0.js";import{dH as i}from"./index-C3A_pfaN.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-BLUyi7YP.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-4h2b_O4S.js";import"./ProofRedraw-DtKgzPQi.js";const n=52,H=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uRitualSurge;
  uniform float uShowFissures;
  uniform float uShowVeins;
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
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(3.7, 7.1); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float uiClear = smoothstep(-0.76, -0.28, p.y);

    // FAR LAYER: Recessed bottom-up domain-warped obsidian-violet swamp miasma (zero rings, zero spheres)
    float bottomWeight = 1.0 - smoothstep(-0.82, 0.84, p.y);
    float flankFrame = smoothstep(0.18, 0.88, abs(nx)) * 0.72 + bottomWeight * 0.58;
    vec2 mUv = vec2(nx * 1.85, p.y * 2.05 - uFlowPhase * 0.34);
    float w1 = fbm(mUv);
    float w2 = fbm(mUv * 1.55 + vec2(w1 * 1.15, -uFlowPhase * 0.24));
    float miasma = smoothstep(0.28, 0.86, w2) * flankFrame * (0.56 + bottomWeight * 0.48) * uiClear;

    // Top-center eclipsed amethyst-violet dark-moon corona arching over card top border
    float topCrown = exp(-ppSq(nx / 0.62)) * smoothstep(0.32, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float moonCorona = topCrown * (0.46 + 0.74 * w2) * (0.52 + 0.48 * uShowFissures);

    // MID LAYER A (T4 exclusive): Bioluminescent bog-verdigris veins pulsing inside dense miasma curls
    float bogVein = smoothstep(0.60, 0.88, w2) * smoothstep(0.44, 0.82, w1)
                  * flankFrame * uShowVeins * uiClear * 0.52;

    // MID LAYER B (T3 / T4): Razor-etched tarnished-gold necrotic fissures framing outer obsidian margins
    float ridgeRaw = abs(fbm(vec2(nx * 3.4, p.y * 3.2 - uFlowPhase * 0.08)) - 0.5);
    float fissure = (1.0 / (1.0 + ppSq(ridgeRaw / 0.028)))
                  * smoothstep(0.50, 0.96, abs(nx) * 0.78 + bottomWeight * 0.50) * uiClear;
    float fissureGlow = fissure * uShowFissures * 0.36 * (0.68 + 0.32 * sin(uFlowPhase * 1.4 + p.y * 4.0));

    // Act-2 Dark Ritual upward surge along flanks
    float rProg = clamp(uRitualSurge, 0.0, 1.0);
    float rEnv = sin(rProg * 3.14159);
    float pullR = length(vec2(nx * 0.90, p.y * 0.68));
    float shadowContract = smoothstep(0.30, 1.15 - rProg * 0.45, pullR) * rEnv * 0.52;
    float ritualWave = (1.0 - smoothstep(-0.78, 0.42, p.y - rProg * 0.55)) * (0.42 + 0.58 * w2) * flankFrame * rEnv * uiClear * 0.48;

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.007, 0.003, 0.012) * (1.0 - uOledBlack * 0.90);
    vec3 elderPlum = vec3(0.28, 0.08, 0.50);
    vec3 amethyst = vec3(0.64, 0.24, 0.88);
    vec3 bogJade = vec3(0.20, 0.72, 0.54);
    vec3 tarnishedGold = vec3(0.92, 0.74, 0.34);

    vec3 mistCol = mix(elderPlum, amethyst, clamp(w1 * 1.15, 0.0, 1.0));
    vec3 col = bgBase
      + mistCol * (miasma * 0.66 * (1.0 - shadowContract * 0.55) + moonCorona * 0.58 + ritualWave * 0.68)
      + bogJade * bogVein * 0.74
      + tarnishedGold * (fissureGlow * 0.56);

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = miasma * 0.62 + moonCorona * 0.64 + bogVein * 0.78 + fissureGlow * 0.82 + ritualWave;
    float alpha = clamp((uOledBlack * 0.80 + lum) * edgeFade * uAlpha, 0.0, 0.97);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,_=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aVariant;
  attribute float aFlip;
  uniform float uDensityCap;
  uniform float uAllowFg;
  varying vec2 vAtlasUv;
  varying float vSeed;
  varying float vKeep;
  varying float vIsFg;

  void main() {
    float colIdx = mod(aVariant, 2.0);
    float rowIdx = floor(aVariant * 0.5);
    vec2 localUv = vec2(aFlip > 0.0 ? uv.x : 1.0 - uv.x, uv.y);
    vAtlasUv = (vec2(colIdx, rowIdx) + localUv) * 0.5;
    vSeed = aSeed;
    vIsFg = aIsFg;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    vKeep = tierKeep * mix(1.0, uAllowFg, aIsFg);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,z=`
  precision highp float;
  uniform sampler2D uAtlas;
  uniform float uFlowPhase;
  uniform float uAlpha;
  varying vec2 vAtlasUv;
  varying float vSeed;
  varying float vKeep;
  varying float vIsFg;

  void main() {
    if (vKeep < 0.01) discard;
    vec4 tex = texture2D(uAtlas, vAtlasUv);
    if (tex.a < 0.02) discard;
    float pulse = 0.54 + 0.46 * sin(uFlowPhase * (1.8 + vSeed * 2.4) + vSeed * 19.0);
    vec3 amethyst = vec3(0.72, 0.34, 0.94);
    vec3 tarnishedGold = vec3(0.94, 0.76, 0.38);
    vec3 bogJade = vec3(0.30, 0.82, 0.60);
    vec3 tint = vSeed > 0.66 ? tarnishedGold : (vSeed < 0.26 ? bogJade : amethyst);
    // Crisp near/far depth luminosity separation
    float depthBoost = mix(0.72, 1.20, vIsFg);
    vec3 col = mix(tint, vec3(0.97, 0.92, 1.0), tex.g * 0.58 + pulse * 0.22) * depthBoost;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(tex.a * pulse * uAlpha * vKeep * mix(0.76, 1.0, vIsFg), 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function E(){const s=document.createElement("canvas");s.width=s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.save(),a.translate(128*.5,128*.5),a.beginPath(),a.moveTo(0,-34),a.bezierCurveTo(18,-22,24,4,10,28),a.bezierCurveTo(-4,34,-22,16,-18,-10),a.closePath();const u=a.createRadialGradient(-2,-4,3,0,0,34);u.addColorStop(0,"rgba(255,255,255,0.95)"),u.addColorStop(.55,"rgba(215,190,255,0.58)"),u.addColorStop(1,"rgba(180,140,255,0)"),a.fillStyle=u,a.fill(),a.restore(),a.save(),a.translate(128*1.5,128*.5),a.rotate(-.18);const o=a.createLinearGradient(0,-40,0,40);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.32,"rgba(255,242,210,0.92)"),o.addColorStop(.65,"rgba(240,200,140,0.45)"),o.addColorStop(1,"rgba(240,200,140,0)"),a.fillStyle=o,a.beginPath(),a.ellipse(0,0,7.5,40,0,0,Math.PI*2),a.fill(),a.restore(),a.save(),a.translate(128*.5,128*1.5);const h=a.createRadialGradient(0,0,3,0,0,46);h.addColorStop(0,"rgba(255,255,255,0.90)"),h.addColorStop(.38,"rgba(220,255,235,0.48)"),h.addColorStop(1,"rgba(180,255,220,0)"),a.fillStyle=h,a.fillRect(-46,-46,92,92),a.restore(),a.save(),a.translate(128*1.5,128*1.5);const p=a.createRadialGradient(0,0,1,0,0,34);p.addColorStop(0,"rgba(255,255,255,0.98)"),p.addColorStop(.3,"rgba(255,230,175,0.72)"),p.addColorStop(1,"rgba(255,215,140,0)"),a.fillStyle=p,a.beginPath(),a.moveTo(0,-34),a.quadraticCurveTo(3,-3,28,0),a.quadraticCurveTo(3,3,0,34),a.quadraticCurveTo(-3,3,-28,0),a.quadraticCurveTo(-3,-3,0,-34),a.closePath(),a.fill(),a.restore();const c=new D(s);return c.minFilter=A,c.magFilter=A,c.generateMipmaps=!1,c}class Z{constructor(){r(this,"root",new T);r(this,"spaceQuad");r(this,"spaceMat");r(this,"ashInst");r(this,"ashMat");r(this,"specs",[]);r(this,"dummy",new U);r(this,"disposables",[]);r(this,"flowPhase",0);this.root.visible=!1;const e=new S(1,1);this.spaceMat=new y({vertexShader:V,fragmentShader:H,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.65},uRitualSurge:{value:0},uShowFissures:{value:0},uShowVeins:{value:0}},transparent:!0,blending:G,depthWrite:!1}),this.spaceQuad=new k(e,this.spaceMat),this.spaceQuad.position.set(0,0,-1.18),this.spaceQuad.frustumCulled=!1,this.root.add(this.spaceQuad),this.disposables.push(e,this.spaceMat);const s=E(),a=new S(.15,.15),u=new Float32Array(n),o=new Float32Array(n),h=new Float32Array(n),p=new Float32Array(n),c=new Float32Array(n);for(let t=0;t<n;t++){const f=t>=n-12;u[t]=i(t*11.7+3.1),o[t]=t/Math.max(1,n-1),h[t]=f?1:0,p[t]=t%4,c[t]=t%2===0?1:-1,this.specs.push({side:t%2===0?-1:1,xFrac:f?.7+i(t*5.9)*.24:.18+i(t*5.9)*.74,yOffset:i(t*8.3),z:f?.58+i(t*3.1)*.08:-.78-i(t*3.1)*.3,speed:f?.095+i(t*4.7)*.055:.055+i(t*4.7)*.048,scale:f?1.02+i(t*6.3)*.56:.48+i(t*6.3)*.44,phase:i(t*9.7)*Math.PI*2,spin:(i(t*13.1)-.5)*.95,isFg:f})}a.setAttribute("aSeed",new v(u,1)),a.setAttribute("aTierRank",new v(o,1)),a.setAttribute("aIsFg",new v(h,1)),a.setAttribute("aVariant",new v(p,1)),a.setAttribute("aFlip",new v(c,1)),this.ashMat=new y({vertexShader:_,fragmentShader:z,uniforms:{uAtlas:{value:s},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:0}},transparent:!0,blending:B,depthWrite:!1}),this.ashInst=new W(a,this.ashMat,n),this.ashInst.frustumCulled=!1,this.root.add(this.ashInst),this.disposables.push(s,a,this.ashMat)}resetSubLayers(){this.spaceMat.uniforms.uAlpha.value=0,this.spaceMat.uniforms.uRitualSurge.value=0,this.ashMat.uniforms.uAlpha.value=0}trigger(e,s,a){this.flowPhase=a*.24,this.resetSubLayers(),this.root.visible=e>1,this.spaceMat.uniforms.uOledBlack.value=e===4?.97:e===3?.86:.65,this.spaceMat.uniforms.uShowFissures.value=e===4?1.18:e===3?.7:0,this.spaceMat.uniforms.uShowVeins.value=e===4?1.05:0,this.ashMat.uniforms.uDensityCap.value=e===4?1:e===3?.64:.28,this.ashMat.uniforms.uAllowFg.value=e===4?1:0}update(e){if(!this.root.visible)return;const s=e.level===4,a=e.level===3,u=s?.36:a?.28:0,o=Math.max(e.burstEnvelope,u*e.breathBlend);if(o<=.004){this.resetSubLayers();return}const h=Math.min(e.dt,.05),p=Math.pow(1-g.clamp(e.age/.86,0,1),2.3)*1.35;this.flowPhase+=h*(.54+p);const c=g.clamp(o/.22,0,1),t=(6.6+1.18)/6.6;this.spaceQuad.scale.set(e.visHalfW*2.04*t,e.visHalfH*2.04*t,1);const f=g.clamp(e.age/.64,0,1);this.spaceMat.uniforms.uFlowPhase.value=this.flowPhase,this.spaceMat.uniforms.uAlpha.value=c*(s?.96:a?.84:.56),this.spaceMat.uniforms.uAspect.value=Math.max(.32,e.visHalfW/Math.max(.1,e.visHalfH)),this.spaceMat.uniforms.uRitualSurge.value=f;const F=Math.min(2.15,e.visHalfW),w=Math.max(1.8,e.visHalfH);this.ashMat.uniforms.uFlowPhase.value=this.flowPhase,this.ashMat.uniforms.uAlpha.value=o*(s?.96:a?.74:.46);for(let m=0;m<n;m++){const l=this.specs[m],b=(l.yOffset+this.flowPhase*l.speed)%1,M=Math.sin(b*Math.PI),x=Math.sin(this.flowPhase*.95+l.phase)*(l.isFg?.08:.14),C=l.side*l.xFrac*F+x,P=-w*.56+b*(w*1.46);this.dummy.position.set(C,P,l.z),this.dummy.rotation.set(0,0,this.flowPhase*l.spin+l.phase),this.dummy.scale.setScalar(l.scale*M*e.easeRise),this.dummy.updateMatrix(),this.ashInst.setMatrixAt(m,this.dummy.matrix)}this.ashInst.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{Z as MtgBlackSwampVfx};
