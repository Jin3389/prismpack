var T=Object.defineProperty;var R=(u,e,s)=>e in u?T(u,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):u[e]=s;var n=(u,e,s)=>R(u,typeof e!="symbol"?e+"":e,s);import{j as U,H as I,d as w,aP as k,M as q,P as x,E as f,ay as G,I as O,c as v,e as W,L as y}from"./three-CmCihHPk.js";import{D as B}from"./Museum-rs527-y6.js";import{dH as i}from"./index-Da_-nYWN.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-nY2veHyr.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CDT_7019.js";import"./ProofRedraw-DtKgzPQi.js";const p=52,D=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uWrathFlash;
  uniform float uShowCrown;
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
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(3.1, 6.7); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    vec2 cp = p - vec2(0.0, 0.22);
    float r = length(cp) + 0.0001;
    vec2 dir = cp / r;
    float uiClear = smoothstep(-0.76, -0.28, p.y);

    // 1. Fine drifting cathedral incense dust (carves crisp chiaroscuro shafts without beige wash)
    vec2 iUv = vec2(nx * 2.1, p.y * 2.2 - uFlowPhase * 0.20);
    float w1 = fbm(iUv);
    float w2 = fbm(iUv * 1.75 + vec2(w1 * 1.05, -uFlowPhase * 0.14));
    float dustCarve = smoothstep(0.32, 0.88, w2);

    // 2. Sculpted high-contrast diagonal Gothic clerestory shafts with deep obsidian shadow valleys
    float topWeight = smoothstep(-0.48, 0.96, p.y) * uiClear;
    float fanX = nx / (1.0 + (1.0 - p.y) * 0.34);
    float sCenter = exp(-ppSq(fanX / 0.068)) * 0.72;
    float sMid    = exp(-ppSq((abs(fanX) - 0.36) / 0.056)) * 0.86;
    float sOuter  = exp(-ppSq((abs(fanX) - 0.74) / 0.064)) * 0.92;
    float shafts = (sCenter + sMid + sOuter) * topWeight * (0.34 + 0.86 * dustCarve);

    // Stained-glass upper clerestory opal-rose & cathedral-sapphire prism highlights (crisp & jewel-like)
    float flankPrismL = exp(-ppSq((fanX + 0.82) / 0.09)) * smoothstep(-0.10, 0.92, p.y) * (0.45 + 0.55 * w1);
    float flankPrismR = exp(-ppSq((fanX - 0.82) / 0.09)) * smoothstep(-0.10, 0.92, p.y) * (0.45 + 0.55 * w2);

    // 3. 12-Fold Radiant Seraphic Sunburst Spears fanning behind upper card crown (pure Cartesian, ZERO atan)
    float c2 = dir.x * dir.x - dir.y * dir.y;
    float s2 = 2.0 * dir.x * dir.y;
    float c4 = c2 * c2 - s2 * s2;
    float s4 = 2.0 * c2 * s2;
    float c6 = c4 * c2 - s4 * s2;
    float c12 = 2.0 * c6 * c6 - 1.0;
    float spearsPrimary = pow(clamp(0.5 + 0.5 * c6, 0.0, 1.0), 14.0);
    float spearsFine = pow(clamp(0.5 + 0.5 * c12, 0.0, 1.0), 18.0) * 0.65;
    float crownZone = smoothstep(0.18, 0.44, r) * (1.0 - smoothstep(0.54, 1.06, r)) * smoothstep(-0.22, 0.26, dir.y);
    float sunburst = (spearsPrimary + spearsFine) * crownZone * uShowCrown * uiClear * (0.76 + 0.24 * sin(uFlowPhase * 1.4 + r * 6.0));

    // 4. Sculpted Upper-Crown Burnished-Gold Nimbus & Apex Seraphic Star (replaces plain wire arch)
    float nimbus = exp(-ppSq((r - 0.36) / 0.14)) * smoothstep(-0.10, 0.55, dir.y) * uShowCrown * 0.48;
    float apexDist = length(cp - vec2(0.0, 0.40));
    float apexCross = (exp(-abs(cp.x) * 44.0) * exp(-abs(cp.y - 0.40) * 9.0)
                     + exp(-abs(cp.y - 0.40) * 42.0) * exp(-abs(cp.x) * 14.0) * 0.72
                     + exp(-apexDist * 14.0) * 0.78) * uShowCrown;

    // Etched antique-gold sacred marble vein along deep obsidian flanks (T3/T4 chiaroscuro detail)
    float ridge = abs(fbm(vec2(nx * 3.3, p.y * 3.1 - uFlowPhase * 0.06)) - 0.5);
    float goldVein = (1.0 / (1.0 + ppSq(ridge / 0.010))) * smoothstep(0.42, 0.94, abs(nx)) * uiClear * uShowCrown * 0.44;

    // Act-2 Wrath of God descending alabaster judgment pillar
    float wrathBeam = exp(-ppSq(nx / 0.28)) * topWeight * (0.68 + 0.32 * dustCarve) * uWrathFlash * 1.15;

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.004, 0.003, 0.002) * (1.0 - uOledBlack * 0.92);
    vec3 pureIvory = vec3(1.00, 0.97, 0.88);
    vec3 burnishedGold = vec3(0.96, 0.76, 0.34);
    vec3 roseOpal = vec3(0.96, 0.62, 0.58);
    vec3 sapphireGlass = vec3(0.46, 0.76, 1.00);

    vec3 col = bgBase
      + pureIvory * (shafts * 0.68 + sunburst * 0.88 + apexCross * 0.92 + wrathBeam * 0.95)
      + burnishedGold * (shafts * 0.36 + sunburst * 0.65 + nimbus * 0.82 + goldVein * 0.86)
      + roseOpal * (flankPrismL * 0.42)
      + sapphireGlass * (flankPrismR * 0.38);

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);

    float lum = shafts * 0.74 + sunburst * 0.86 + nimbus * 0.55 + apexCross * 0.78
              + goldVein * 0.62 + (flankPrismL + flankPrismR) * 0.34 + wrathBeam;
    float alpha = clamp((uOledBlack * 0.82 + lum) * edgeFade * uAlpha, 0.0, 0.97);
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
`,E=`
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
    float twinkle = 0.52 + 0.48 * sin(uFlowPhase * (1.7 + vSeed * 2.5) + vSeed * 19.0);
    vec3 gold = vec3(0.98, 0.82, 0.42);
    vec3 pearl = vec3(1.00, 0.96, 0.88);
    vec3 opalRose = vec3(0.98, 0.78, 0.74);
    vec3 tint = vSeed > 0.76 ? opalRose : (vSeed < 0.36 ? gold : pearl);
    vec3 col = mix(tint, vec3(1.0, 0.99, 0.94), tex.g * 0.65 + twinkle * 0.25) * mix(0.72, 1.22, vIsFg);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(tex.a * twinkle * uAlpha * vKeep * mix(0.76, 1.0, vIsFg), 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function H(){const s=document.createElement("canvas");s.width=s.height=256;const a=s.getContext("2d");a.clearRect(0,0,256,256),a.save(),a.translate(128*.5,128*.5);const h=a.createRadialGradient(0,0,2,0,0,44);h.addColorStop(0,"rgba(255,252,238,0.95)"),h.addColorStop(.42,"rgba(248,205,112,0.52)"),h.addColorStop(1,"rgba(220,170,70,0)"),a.fillStyle=h,a.fillRect(-44,-44,88,88),a.restore(),a.save(),a.translate(128*1.5,128*.5),a.rotate(-.26);const r=a.createLinearGradient(0,-40,0,40);r.addColorStop(0,"rgba(255,245,210,0)"),r.addColorStop(.32,"rgba(255,250,234,0.96)"),r.addColorStop(.68,"rgba(246,200,104,0.54)"),r.addColorStop(1,"rgba(220,165,60,0)"),a.fillStyle=r,a.beginPath(),a.moveTo(0,-40),a.quadraticCurveTo(13,-10,5,40),a.quadraticCurveTo(-2,26,-10,12),a.quadraticCurveTo(-12,-16,0,-40),a.closePath(),a.fill(),a.restore(),a.save(),a.translate(128*.5,128*1.5);const c=a.createRadialGradient(0,0,1,0,0,32);c.addColorStop(0,"rgba(255,255,248,0.98)"),c.addColorStop(.38,"rgba(248,214,132,0.62)"),c.addColorStop(1,"rgba(220,170,70,0)"),a.fillStyle=c,a.beginPath(),a.moveTo(0,-30),a.lineTo(11,0),a.lineTo(0,30),a.lineTo(-11,0),a.closePath(),a.fill(),a.restore(),a.save(),a.translate(128*1.5,128*1.5);const t=a.createRadialGradient(0,0,1,0,0,36);t.addColorStop(0,"rgba(255,255,255,1.0)"),t.addColorStop(.28,"rgba(255,228,150,0.78)"),t.addColorStop(1,"rgba(220,170,70,0)"),a.fillStyle=t,a.beginPath(),a.moveTo(0,-36),a.quadraticCurveTo(3.2,-3.2,30,0),a.quadraticCurveTo(3.2,3.2,0,36),a.quadraticCurveTo(-3.2,3.2,-30,0),a.quadraticCurveTo(-3.2,-3.2,0,-36),a.closePath(),a.fill(),a.restore();const o=new W(s);return o.minFilter=y,o.magFilter=y,o.generateMipmaps=!1,o}class J{constructor(){n(this,"root",new U);n(this,"bgMesh");n(this,"bgMat");n(this,"particleMesh");n(this,"particleMat");n(this,"atlasTex");n(this,"dummy",new I);n(this,"specs",[]);n(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new w({vertexShader:B,fragmentShader:D,transparent:!0,depthWrite:!1,blending:k,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.86},uWrathFlash:{value:0},uShowCrown:{value:1}}}),this.bgMesh=new q(new x(1,1),this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.atlasTex=H();const e=new x(.15,.15),s=new Float32Array(p),a=new Float32Array(p),h=new Float32Array(p),r=new Float32Array(p),c=new Float32Array(p);for(let t=0;t<p;t++){const o=t>=p-12;s[t]=i(t*11.7+41),a[t]=t/Math.max(1,p-1),r[t]=t%4,c[t]=t%2===0?1:-1,h[t]=o?1:0,this.specs.push({side:t%2===0?-1:1,xFrac:o?.7+i(t*5.9)*.24:.18+i(t*5.9)*.74,yOffset:i(t*8.3),z:o?.58+i(t*3.1)*.08:-.7-i(t*3.1)*.3,speed:o?.064+i(t*4.3)*.045:.042+i(t*4.3)*.044,scale:o?1.06+i(t*6.7)*.56:.48+i(t*6.7)*.44,phase:i(t*9.7)*Math.PI*2,spin:(i(t*13.1)-.5)*.42,isFg:o})}e.setAttribute("aSeed",new f(s,1)),e.setAttribute("aTierRank",new f(a,1)),e.setAttribute("aIsFg",new f(h,1)),e.setAttribute("aVariant",new f(r,1)),e.setAttribute("aFlip",new f(c,1)),this.particleMat=new w({vertexShader:_,fragmentShader:E,transparent:!0,depthWrite:!1,blending:G,uniforms:{uAtlas:{value:this.atlasTex},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1}}}),this.particleMesh=new O(e,this.particleMat,p),this.particleMesh.frustumCulled=!1,this.root.add(this.particleMesh)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uWrathFlash.value=0,this.particleMat.uniforms.uAlpha.value=0}trigger(e,s,a){this.flowPhase=a*.22,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.86:.65,this.bgMat.uniforms.uShowCrown.value=e===4?1.15:e===3?.74:0,this.particleMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.34,this.particleMat.uniforms.uAllowFg.value=e===4?1:0}update(e){if(!this.root.visible)return;const s=e.level===4,a=e.level===3,h=s?.36:a?.28:0,r=Math.max(e.burstEnvelope,h*e.breathBlend);if(r<=.004){this.resetSubLayers();return}const c=Math.min(e.dt,.05),t=Math.pow(1-v.clamp(e.age/.86,0,1),2.3)*1.25;this.flowPhase+=c*(.48+t);const o=v.clamp(r/.22,0,1),m=(6.6+1.18)/6.6;this.bgMesh.scale.set(e.visHalfW*2.04*m,e.visHalfH*2.04*m,1),this.bgMat.uniforms.uAspect.value=Math.max(.32,e.visHalfW/Math.max(.1,e.visHalfH)),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=o*(s?.96:a?.86:.64);const S=v.clamp(e.age/.62,0,1);this.bgMat.uniforms.uWrathFlash.value=Math.sin(S*Math.PI)*(s?1.1:a?.72:.38);const M=Math.min(2.15,e.visHalfW),g=Math.max(1.8,e.visHalfH);this.particleMat.uniforms.uFlowPhase.value=this.flowPhase,this.particleMat.uniforms.uAlpha.value=r*(s?.96:a?.78:.52);for(let d=0;d<p;d++){const l=this.specs[d],b=(l.yOffset+this.flowPhase*l.speed)%1,C=Math.sin(b*Math.PI),F=Math.sin(this.flowPhase*.68+l.phase)*(l.isFg?.08:.14),A=l.side*l.xFrac*M+F,P=-g*.56+b*(g*1.46);this.dummy.position.set(A,P,l.z),this.dummy.rotation.set(0,0,this.flowPhase*l.spin+l.phase),this.dummy.scale.setScalar(l.scale*C*e.easeRise),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(d,this.dummy.matrix)}this.particleMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.particleMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.particleMat].forEach(e=>e.dispose()),this.atlasTex.dispose()}}export{J as MtgWhiteSanctuaryVfx};
