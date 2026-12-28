var T=Object.defineProperty;var R=(p,a,s)=>a in p?T(p,a,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[a]=s;var n=(p,a,s)=>R(p,typeof a!="symbol"?a+"":a,s);import{j as E,H as U,d as w,aP as I,M as G,P as M,E as f,ay as W,I as O,c as m,e as k,L as x}from"./three-CmCihHPk.js";import{D as B}from"./Museum-COuHQmKL.js";import{dH as l}from"./index-CrSGXy7L.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DPbJ9n6-.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-B7UGaQAK.js";import"./ProofRedraw-DtKgzPQi.js";const u=52,H=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uEruptionSurge;
  uniform float uShowFissures;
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
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(3.9, 6.5); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float uiClear = smoothstep(-0.76, -0.28, p.y);

    // 1. Dense, lush rising volcanic magma-heat clouds framing left/right flanks & forge hearth
    float bottomWeight = 1.0 - smoothstep(-0.82, 0.88, p.y);
    float flankFrame = smoothstep(0.14, 0.88, abs(nx)) * 0.78 + bottomWeight * 0.56;
    vec2 mUv = vec2(nx * 1.95, p.y * 2.15 - uFlowPhase * 0.42);
    float w1 = fbm(mUv);
    float w2 = fbm(mUv * 1.60 + vec2(w1 * 1.25, -uFlowPhase * 0.28));
    float flameCloud = smoothstep(0.24, 0.86, w2) * flankFrame * (0.64 + bottomWeight * 0.48) * uiClear;

    // 2. Sculpted symmetric side furnace tongues rising behind card edges (rich crimson mass, never sparse)
    float tongueWaveL = sin(p.y * 4.2 - uFlowPhase * 1.9 + w1 * 2.4) * 0.08;
    float tongueWaveR = sin(p.y * 4.2 - uFlowPhase * 1.9 + w2 * 2.4 + 1.4) * 0.08;
    float tongueL = exp(-ppSq((nx + 0.76 + tongueWaveL) / 0.17)) * (1.0 - smoothstep(-0.45, 0.95, p.y));
    float tongueR = exp(-ppSq((nx - 0.76 + tongueWaveR) / 0.17)) * (1.0 - smoothstep(-0.45, 0.95, p.y));
    float furnaceTongues = (tongueL + tongueR) * (0.48 + 0.72 * w2) * uiClear * smoothstep(0.0, 0.4, uShowFissures + 0.15);
    // Top-center volcanic furnace plume & ember crown arching over card top border
    float topCrown = exp(-ppSq(nx / 0.62)) * smoothstep(0.32, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float crownPlume = topCrown * (0.44 + 0.76 * w2) * (0.55 + 0.45 * uShowFissures);

    // 3. Incandescent molten-lava fissures cracked through obsidian basalt flanks (T3/T4)
    float ridgeRaw = abs(fbm(vec2(nx * 3.3, p.y * 3.1 - uFlowPhase * 0.07)) - 0.5);
    float fissure = (1.0 / (1.0 + ppSq(ridgeRaw / 0.028)))
                  * smoothstep(0.48, 0.96, abs(nx) * 0.80 + bottomWeight * 0.46) * uiClear;
    float fissureGlow = fissure * uShowFissures * 0.42 * (0.72 + 0.28 * sin(uFlowPhase * 1.9 + p.y * 4.5));

    // 4. Act-2 Volcanic Eruption upward heat-surge along flanks
    float eProg = clamp(uEruptionSurge, 0.0, 1.0);
    float eEnv = sin(eProg * 3.14159) * (1.0 - eProg * 0.42);
    float diagAxis = nx * 0.54 + p.y * 0.84;
    float surgeWave = exp(-ppSq((diagAxis - (-1.05 + eProg * 2.25)) / 0.44)) * (0.38 + 0.62 * w1) * eEnv * uiClear * 0.68;

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.014, 0.003, 0.002) * (1.0 - uOledBlack * 0.90);
    vec3 bloodCrimson = vec3(0.54, 0.05, 0.02);
    vec3 moltenVermilion = vec3(0.96, 0.26, 0.04);
    vec3 forgeAmber = vec3(1.00, 0.62, 0.14);
    vec3 whiteHotGold = vec3(1.00, 0.92, 0.66);

    vec3 cloudCol = mix(bloodCrimson, moltenVermilion, clamp(w1 * 1.25, 0.0, 1.0));
    vec3 tongueCol = mix(moltenVermilion, forgeAmber, smoothstep(0.35, 0.85, w2));
    vec3 fissCol = mix(forgeAmber, whiteHotGold, smoothstep(0.45, 0.95, fissureGlow));

    vec3 col = bgBase
      + cloudCol * (flameCloud * 0.78 + surgeWave * 0.82)
      + tongueCol * (furnaceTongues * 0.76 + crownPlume * 0.72)
      + fissCol * (fissureGlow * 0.54);

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = flameCloud * 0.68 + furnaceTongues * 0.74 + crownPlume * 0.66 + fissureGlow * 0.84 + surgeWave * 0.78;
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
    vec2 localUv = vec2(aFlip > 0.0 ? uv.x : 1.0 - uv.x, uv.y);
    vAtlasUv = (vec2(mod(aVariant, 2.0), floor(aVariant * 0.5)) + localUv) * 0.5;
    vSeed = aSeed;
    vIsFg = aIsFg;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    vKeep = tierKeep * mix(1.0, uAllowFg, aIsFg);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,D=`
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
    float pulse = 0.54 + 0.46 * sin(uFlowPhase * (2.2 + vSeed * 2.8) + vSeed * 21.0);
    vec3 crimson = vec3(0.96, 0.24, 0.06);
    vec3 moltenOrange = vec3(1.00, 0.58, 0.14);
    vec3 forgeGold = vec3(1.00, 0.86, 0.44);
    vec3 tint = vSeed > 0.68 ? forgeGold : (vSeed < 0.28 ? crimson : moltenOrange);
    vec3 col = mix(tint, vec3(1.0, 0.96, 0.84), tex.g * 0.60 + pulse * 0.22) * mix(0.80, 1.15, vIsFg);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(tex.a * pulse * uAlpha * vKeep, 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function V(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256),e.save(),e.translate(128*.5,128*.5),e.beginPath(),e.moveTo(0,-32),e.bezierCurveTo(18,-18,22,6,8,28),e.bezierCurveTo(-6,32,-20,14,-16,-12),e.closePath();const h=e.createRadialGradient(-2,-4,2,0,0,34);h.addColorStop(0,"rgba(255,250,224,0.96)"),h.addColorStop(.5,"rgba(255,148,48,0.62)"),h.addColorStop(1,"rgba(210,45,10,0)"),e.fillStyle=h,e.fill(),e.restore(),e.save(),e.translate(128*1.5,128*.5),e.rotate(-.15);const i=e.createLinearGradient(0,-42,0,42);i.addColorStop(0,"rgba(255,180,80,0)"),i.addColorStop(.32,"rgba(255,244,204,0.96)"),i.addColorStop(.68,"rgba(255,120,30,0.52)"),i.addColorStop(1,"rgba(210,40,10,0)"),e.fillStyle=i,e.beginPath(),e.ellipse(0,0,7,42,0,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.translate(128*.5,128*1.5);const c=e.createRadialGradient(0,0,3,0,0,44);c.addColorStop(0,"rgba(255,246,216,0.92)"),c.addColorStop(.42,"rgba(255,112,34,0.48)"),c.addColorStop(1,"rgba(180,25,5,0)"),e.fillStyle=c,e.fillRect(-44,-44,88,88),e.restore(),e.save(),e.translate(128*1.5,128*1.5);const t=e.createRadialGradient(0,0,1,0,0,34);t.addColorStop(0,"rgba(255,255,244,0.98)"),t.addColorStop(.3,"rgba(255,186,78,0.74)"),t.addColorStop(1,"rgba(220,60,12,0)"),e.fillStyle=t,e.beginPath(),e.moveTo(0,-34),e.quadraticCurveTo(3.2,-3.2,28,0),e.quadraticCurveTo(3.2,3.2,0,34),e.quadraticCurveTo(-3.2,3.2,-28,0),e.quadraticCurveTo(-3.2,-3.2,0,-34),e.closePath(),e.fill(),e.restore();const o=new k(s);return o.minFilter=x,o.magFilter=x,o.generateMipmaps=!1,o}class Z{constructor(){n(this,"root",new E);n(this,"bgMesh");n(this,"bgMat");n(this,"particleMesh");n(this,"particleMat");n(this,"atlasTex");n(this,"dummy",new U);n(this,"specs",[]);n(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new w({vertexShader:B,fragmentShader:H,transparent:!0,depthWrite:!1,blending:I,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.86},uEruptionSurge:{value:0},uShowFissures:{value:1}}}),this.bgMesh=new G(new M(1,1),this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.atlasTex=V();const a=new M(.15,.15),s=new Float32Array(u),e=new Float32Array(u),h=new Float32Array(u),i=new Float32Array(u),c=new Float32Array(u);for(let t=0;t<u;t++){const o=t>=u-12;s[t]=l(t*12.3+57),e[t]=t/Math.max(1,u-1),i[t]=t%4,c[t]=t%2===0?1:-1,h[t]=o?1:0,this.specs.push({side:t%2===0?-1:1,xFrac:o?.7+l(t*5.7)*.24:.18+l(t*5.7)*.74,yOffset:l(t*8.1),z:o?.58+l(t*3.3)*.08:-.74-l(t*3.3)*.28,speed:o?.088+l(t*4.5)*.056:.058+l(t*4.5)*.052,scale:o?.94+l(t*6.3)*.56:.56+l(t*6.3)*.6,phase:l(t*9.5)*Math.PI*2,spin:(l(t*13.7)-.5)*.62,isFg:o})}a.setAttribute("aSeed",new f(s,1)),a.setAttribute("aTierRank",new f(e,1)),a.setAttribute("aIsFg",new f(h,1)),a.setAttribute("aVariant",new f(i,1)),a.setAttribute("aFlip",new f(c,1)),this.particleMat=new w({vertexShader:_,fragmentShader:D,transparent:!0,depthWrite:!1,blending:W,uniforms:{uAtlas:{value:this.atlasTex},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1}}}),this.particleMesh=new O(a,this.particleMat,u),this.particleMesh.frustumCulled=!1,this.root.add(this.particleMesh)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uEruptionSurge.value=0,this.particleMat.uniforms.uAlpha.value=0}trigger(a,s,e){this.flowPhase=e*.28,this.resetSubLayers(),this.root.visible=a>1,this.bgMat.uniforms.uOledBlack.value=a===4?.97:a===3?.86:.65,this.bgMat.uniforms.uShowFissures.value=a===4?1.15:a===3?.74:0,this.particleMat.uniforms.uDensityCap.value=a===4?1:a===3?.68:.34,this.particleMat.uniforms.uAllowFg.value=a===4?1:0}update(a){if(!this.root.visible)return;const s=a.level===4,e=a.level===3,h=s?.36:e?.28:0,i=Math.max(a.burstEnvelope,h*a.breathBlend);if(i<=.004){this.resetSubLayers();return}const c=Math.min(a.dt,.05),t=Math.pow(1-m.clamp(a.age/.86,0,1),2.3)*1.45;this.flowPhase+=c*(.6+t);const o=m.clamp(i/.22,0,1),d=(6.6+1.18)/6.6;this.bgMesh.scale.set(a.visHalfW*2.04*d,a.visHalfH*2.04*d,1),this.bgMat.uniforms.uAspect.value=Math.max(.32,a.visHalfW/Math.max(.1,a.visHalfH)),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=o*(s?.96:e?.86:.64);const y=m.clamp(a.age/.64,0,1);this.bgMat.uniforms.uEruptionSurge.value=y;const F=Math.min(2.15,a.visHalfW),g=Math.max(1.8,a.visHalfH);this.particleMat.uniforms.uFlowPhase.value=this.flowPhase,this.particleMat.uniforms.uAlpha.value=i*(s?.96:e?.78:.52);for(let v=0;v<u;v++){const r=this.specs[v],b=(r.yOffset+this.flowPhase*r.speed)%1,S=Math.sin(b*Math.PI),A=Math.sin(this.flowPhase*.85+r.phase)*(r.isFg?.08:.14),C=r.side*r.xFrac*F+A,P=-g*.56+b*(g*1.46);this.dummy.position.set(C,P,r.z),this.dummy.rotation.set(0,0,this.flowPhase*r.spin+r.phase),this.dummy.scale.setScalar(r.scale*S*a.easeRise),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(v,this.dummy.matrix)}this.particleMesh.instanceMatrix.needsUpdate=!0}clear(a){a&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.particleMesh].forEach(a=>a.geometry.dispose()),[this.bgMat,this.particleMat].forEach(a=>a.dispose()),this.atlasTex.dispose()}}export{Z as MtgRedMountainVfx};
