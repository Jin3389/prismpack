var T=Object.defineProperty;var R=(h,e,s)=>e in h?T(h,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):h[e]=s;var c=(h,e,s)=>R(h,typeof e!="symbol"?e+"":e,s);import{j as I,A as B,d as w,aP as U,M as k,P as y,z as f,ay as E,I as L,c as d,e as q,L as x}from"./three-BGhJ2h_g.js";import{D}from"./Museum-D_rG7Lfl.js";import{dH as i}from"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-VzZSoJ5B.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D6Rap6bt.js";import"./ProofRedraw-DtKgzPQi.js";const u=52,W=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uTideSurge;
  uniform float uShowCurtains;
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
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(4.1, 6.7); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float uiClear = smoothstep(-0.74, -0.26, p.y);

    // FAR LAYER: Slow, deep-recessed abyssal indigo-sapphire ocean current framing card flanks
    float flankFrame = smoothstep(0.18, 0.90, abs(nx)) * 0.80 + smoothstep(-0.20, 0.92, p.y) * 0.32;
    vec2 farUv = vec2(nx * 1.45, p.y * 1.55 - uFlowPhase * 0.16);
    float w1 = fbm(farUv);
    float w2 = fbm(farUv * 1.65 + vec2(w1 * 1.15, uFlowPhase * 0.12));
    float farCurrent = smoothstep(0.30, 0.88, w2) * flankFrame * uiClear * 0.42;

    // MID LAYER A: High-contrast silky underwater caustic filaments along outer flanks (zero rings)
    float ridge1 = 1.0 - abs(fbm(vec2(nx * 3.2 + w1 * 0.90, p.y * 3.0 - uFlowPhase * 0.28)) * 2.0 - 1.0);
    float ridge2 = 1.0 - abs(fbm(vec2(nx * 4.5 - uFlowPhase * 0.15, p.y * 3.8 + w2 * 0.72)) * 2.0 - 1.0);
    float causticWeb = (pow(clamp(ridge1, 0.0, 1.0), 4.6) * 0.72
                      + pow(clamp(ridge2, 0.0, 1.0), 5.4) * 0.56) * smoothstep(0.22, 0.92, abs(nx)) * uiClear;

    // MID LAYER B: Sculpted vertical glacial-silver astral aurora curtains framing left & right shoulders (T3/T4)
    float curtainWaveL = sin(p.y * 3.2 - uFlowPhase * 0.95 + w1 * 2.8) * 0.07;
    float curtainWaveR = sin(p.y * 3.0 - uFlowPhase * 0.88 + w2 * 2.8 + 1.9) * 0.07;
    float curtainL = exp(-ppSq((nx + 0.74 + curtainWaveL) / 0.11)) * smoothstep(-0.34, 0.88, p.y);
    float curtainR = exp(-ppSq((nx - 0.74 + curtainWaveR) / 0.11)) * smoothstep(-0.34, 0.88, p.y);
    float curtainCoreL = exp(-ppSq((nx + 0.74 + curtainWaveL) / 0.024)) * smoothstep(-0.20, 0.86, p.y);
    float curtainCoreR = exp(-ppSq((nx - 0.74 + curtainWaveR) / 0.024)) * smoothstep(-0.20, 0.86, p.y);
    float curtains = ((curtainL + curtainR) * 0.52 + (curtainCoreL + curtainCoreR) * 0.78)
                   * (0.55 + 0.45 * w2) * uShowCurtains * uiClear;

    // Etched antique-silver arcane leyline fissures tucked into deep side margins (T3/T4)
    float fissRaw = abs(fbm(vec2(nx * 3.5, p.y * 3.2 - uFlowPhase * 0.09)) - 0.5);
    float arcaneVein = (1.0 / (1.0 + ppSq(fissRaw / 0.026)))
                     * smoothstep(0.52, 0.96, abs(nx)) * uiClear * uShowCurtains * 0.30;

    // Top-center cerulean-silver astral aurora canopy & caustic shimmer arching over card top border
    float topCrown = exp(-ppSq(nx / 0.64)) * smoothstep(0.30, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float auroraCrown = topCrown * (0.44 + 0.76 * max(w2, ridge1)) * (0.52 + 0.48 * uShowCurtains);

    // Act-2 Smooth Volumetric Abyssal Tide Swell (replaces circular ring pulse completely)
    float tideProg = clamp(uTideSurge, 0.0, 1.0);
    float tideEnv = sin(tideProg * 3.14159) * (1.0 - tideProg * 0.35);
    float seaDist = length(vec2(nx * 0.84, (p.y - 0.04) * 0.64));
    float tideBand = exp(-ppSq((seaDist - (0.34 + tideProg * 1.18)) / 0.28)) * (0.48 + 0.52 * ridge1) * tideEnv * uiClear * 0.62;

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.002, 0.006, 0.018) * (1.0 - uOledBlack * 0.90);
    vec3 abyssIndigo = vec3(0.08, 0.22, 0.68);
    vec3 deepCerulean = vec3(0.10, 0.58, 0.98);
    vec3 seafoamAqua = vec3(0.36, 0.94, 0.92);
    vec3 astralSilver = vec3(0.86, 0.95, 1.00);
    vec3 champagneSilver = vec3(0.94, 0.88, 0.72);

    vec3 col = bgBase
      + abyssIndigo * (farCurrent * 0.78)
      + mix(deepCerulean, seafoamAqua, smoothstep(0.55, 0.92, ridge1)) * (causticWeb * 0.95 + tideBand * 0.78)
      + mix(deepCerulean, astralSilver, 0.34) * (curtains * 0.52 + auroraCrown * 0.58)
      + champagneSilver * (arcaneVein * 0.48);

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = farCurrent * 0.50 + causticWeb * 0.88 + curtains * 0.82 + auroraCrown * 0.64 + arcaneVein * 0.64 + tideBand * 0.74;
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
`,O=`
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
    float twinkle = 0.52 + 0.48 * sin(uFlowPhase * (1.7 + vSeed * 2.5) + vSeed * 23.0);
    vec3 cerulean = vec3(0.20, 0.70, 1.00);
    vec3 seafoam = vec3(0.42, 0.96, 0.92);
    vec3 champagne = vec3(0.96, 0.90, 0.74);
    vec3 tint = vSeed > 0.76 ? champagne : (vSeed < 0.30 ? seafoam : cerulean);
    // Clear near/far luminosity separation
    float depthBoost = mix(0.76, 1.15, vIsFg);
    vec3 col = mix(tint, vec3(0.95, 0.98, 1.00), tex.g * 0.62 + twinkle * 0.24) * depthBoost;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(tex.a * twinkle * uAlpha * vKeep * mix(0.78, 1.0, vIsFg), 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function H(){const s=document.createElement("canvas");s.width=s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.save(),a.translate(128*.5,128*.5);const p=a.createRadialGradient(0,0,2,0,0,44);p.addColorStop(0,"rgba(235,250,255,0.92)"),p.addColorStop(.42,"rgba(72,184,255,0.46)"),p.addColorStop(1,"rgba(30,110,255,0)"),a.fillStyle=p,a.fillRect(-44,-44,88,88),a.restore(),a.save(),a.translate(128*1.5,128*.5);const r=a.createRadialGradient(0,0,1,0,0,34);r.addColorStop(0,"rgba(250,254,255,0.98)"),r.addColorStop(.38,"rgba(120,224,255,0.58)"),r.addColorStop(1,"rgba(40,140,255,0)"),a.fillStyle=r,a.beginPath(),a.moveTo(0,-32),a.lineTo(12,0),a.lineTo(0,32),a.lineTo(-12,0),a.closePath(),a.fill(),a.restore(),a.save(),a.translate(128*.5,128*1.5),a.rotate(-.14);const l=a.createLinearGradient(0,-42,0,42);l.addColorStop(0,"rgba(180,248,255,0)"),l.addColorStop(.35,"rgba(236,255,255,0.94)"),l.addColorStop(.68,"rgba(92,226,238,0.44)"),l.addColorStop(1,"rgba(40,140,255,0)"),a.fillStyle=l,a.beginPath(),a.ellipse(0,0,6,42,0,0,Math.PI*2),a.fill(),a.restore(),a.save(),a.translate(128*1.5,128*1.5);const t=a.createRadialGradient(0,0,1,0,0,34);t.addColorStop(0,"rgba(255,255,255,0.98)"),t.addColorStop(.28,"rgba(200,234,255,0.74)"),t.addColorStop(1,"rgba(80,170,255,0)"),a.fillStyle=t,a.beginPath(),a.moveTo(0,-34),a.quadraticCurveTo(3.2,-3.2,30,0),a.quadraticCurveTo(3.2,3.2,0,34),a.quadraticCurveTo(-3.2,3.2,-30,0),a.quadraticCurveTo(-3.2,-3.2,0,-34),a.closePath(),a.fill(),a.restore();const o=new q(s);return o.minFilter=x,o.magFilter=x,o.generateMipmaps=!1,o}class Z{constructor(){c(this,"root",new I);c(this,"bgMesh");c(this,"bgMat");c(this,"particleMesh");c(this,"particleMat");c(this,"atlasTex");c(this,"dummy",new B);c(this,"specs",[]);c(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new w({vertexShader:D,fragmentShader:W,transparent:!0,depthWrite:!1,blending:U,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.86},uTideSurge:{value:0},uShowCurtains:{value:1}}}),this.bgMesh=new k(new y(1,1),this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.atlasTex=H();const e=new y(.15,.15),s=new Float32Array(u),a=new Float32Array(u),p=new Float32Array(u),r=new Float32Array(u),l=new Float32Array(u);for(let t=0;t<u;t++){const o=t>=u-12;s[t]=i(t*11.1+83),a[t]=t/Math.max(1,u-1),r[t]=t%4,l[t]=t%2===0?1:-1,p[t]=o?1:0,this.specs.push({side:t%2===0?-1:1,xFrac:o?.72+i(t*5.5)*.22:.18+i(t*5.5)*.74,yOffset:i(t*8.5),z:o?.58+i(t*3.5)*.08:-.76-i(t*3.5)*.28,speed:o?.072+i(t*4.1)*.048:.042+i(t*4.1)*.042,scale:o?.98+i(t*6.5)*.56:.52+i(t*6.5)*.58,phase:i(t*9.9)*Math.PI*2,spin:(i(t*12.9)-.5)*.48,isFg:o})}e.setAttribute("aSeed",new f(s,1)),e.setAttribute("aTierRank",new f(a,1)),e.setAttribute("aIsFg",new f(p,1)),e.setAttribute("aVariant",new f(r,1)),e.setAttribute("aFlip",new f(l,1)),this.particleMat=new w({vertexShader:_,fragmentShader:O,transparent:!0,depthWrite:!1,blending:E,uniforms:{uAtlas:{value:this.atlasTex},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1}}}),this.particleMesh=new L(e,this.particleMat,u),this.particleMesh.frustumCulled=!1,this.root.add(this.particleMesh)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uTideSurge.value=0,this.particleMat.uniforms.uAlpha.value=0}trigger(e,s,a){this.flowPhase=a*.24,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.86:.65,this.bgMat.uniforms.uShowCurtains.value=e===4?1.15:e===3?.74:0,this.particleMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.34,this.particleMat.uniforms.uAllowFg.value=e===4?1:0}update(e){if(!this.root.visible)return;const s=e.level===4,a=e.level===3,p=s?.36:a?.28:0,r=Math.max(e.burstEnvelope,p*e.breathBlend);if(r<=.004){this.resetSubLayers();return}const l=Math.min(e.dt,.05),t=Math.pow(1-d.clamp(e.age/.88,0,1),2.3)*1.35;this.flowPhase+=l*(.52+t);const o=d.clamp(r/.22,0,1),m=(6.6+1.18)/6.6;this.bgMesh.scale.set(e.visHalfW*2.04*m,e.visHalfH*2.04*m,1),this.bgMat.uniforms.uAspect.value=Math.max(.32,e.visHalfW/Math.max(.1,e.visHalfH)),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=o*(s?.96:a?.86:.64);const S=d.clamp(e.age/.68,0,1);this.bgMat.uniforms.uTideSurge.value=S;const M=Math.min(2.15,e.visHalfW),g=Math.max(1.8,e.visHalfH);this.particleMat.uniforms.uFlowPhase.value=this.flowPhase,this.particleMat.uniforms.uAlpha.value=r*(s?.96:a?.78:.52);for(let v=0;v<u;v++){const n=this.specs[v],b=(n.yOffset+this.flowPhase*n.speed)%1,A=Math.sin(b*Math.PI),C=Math.sin(this.flowPhase*.72+n.phase)*(n.isFg?.08:.14),F=n.side*n.xFrac*M+C,P=-g*.56+b*(g*1.46);this.dummy.position.set(F,P,n.z),this.dummy.rotation.set(0,0,this.flowPhase*n.spin+n.phase),this.dummy.scale.setScalar(n.scale*A*e.easeRise),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(v,this.dummy.matrix)}this.particleMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.particleMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.particleMat].forEach(e=>e.dispose()),this.atlasTex.dispose()}}export{Z as MtgBlueArcaneVfx};
