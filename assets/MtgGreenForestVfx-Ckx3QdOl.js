var R=Object.defineProperty;var T=(c,e,o)=>e in c?R(c,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):c[e]=o;var p=(c,e,o)=>T(c,typeof e!="symbol"?e+"":e,o);import{j as G,H as q,d as w,aP as U,M as W,P as y,E as f,ay as I,I as E,c as m,e as O,L as M}from"./three-CmCihHPk.js";import{D as V}from"./Museum-BTNOsJuk.js";import{dH as i}from"./index-BWVy7USI.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-CGneieaj.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BmqL4Buc.js";import"./ProofRedraw-DtKgzPQi.js";const h=52,k=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uGrowthSurge;
  uniform float uShowRoots;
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
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(3.5, 6.9); a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float uiClear = smoothstep(-0.76, -0.28, p.y);

    // 1. Deep primordial moss-emerald mist rising organically along flanks & forest floor
    float bottomWeight = 1.0 - smoothstep(-0.86, 0.84, p.y);
    float flankFrame = smoothstep(0.16, 0.90, abs(nx)) * 0.78 + bottomWeight * 0.52;
    vec2 fUv = vec2(nx * 1.80, p.y * 1.95 - uFlowPhase * 0.24);
    float w1 = fbm(fUv);
    float w2 = fbm(fUv * 1.65 + vec2(w1 * 1.15, -uFlowPhase * 0.18));
    float mossMist = smoothstep(0.26, 0.86, w2) * flankFrame * (0.58 + bottomWeight * 0.46) * uiClear;

    // 2. Sculpted antique-amber forest sun-shafts filtering through dense ancient boughs (upper flanks)
    float topWeight = smoothstep(-0.36, 0.96, p.y) * uiClear;
    float fanX = nx / (1.0 + (1.0 - p.y) * 0.30);
    float rayL = exp(-ppSq((fanX + 0.64) / 0.085)) * topWeight;
    float rayR = exp(-ppSq((fanX - 0.64) / 0.085)) * topWeight;
    float rayM = exp(-ppSq(fanX / 0.10)) * topWeight * 0.52;
    float canopyRays = (rayL + rayR + rayM) * (0.36 + 0.74 * w2);

    // Top-center primeval emerald-amber canopy vault arching over card top border
    float topCrown = exp(-ppSq(nx / 0.64)) * smoothstep(0.30, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float canopyVault = topCrown * (0.46 + 0.74 * w2) * (0.52 + 0.48 * uShowRoots);

    // 3. Glowing living emerald-gold root leyline fissures weaving through dark forest margins (T3/T4)
    float ridgeRaw = abs(fbm(vec2(nx * 3.2, p.y * 3.0 - uFlowPhase * 0.06)) - 0.5);
    float rootVein = (1.0 / (1.0 + ppSq(ridgeRaw / 0.028)))
                   * smoothstep(0.50, 0.96, abs(nx) * 0.80 + bottomWeight * 0.46) * uiClear;
    float rootGlow = rootVein * uShowRoots * 0.36 * (0.68 + 0.32 * sin(uFlowPhase * 1.4 + p.y * 3.8));

    // 4. Act-2 Primeval Growth upward bioluminescent surge
    float gProg = clamp(uGrowthSurge, 0.0, 1.0);
    float gEnv = sin(gProg * 3.14159) * (1.0 - gProg * 0.30);
    float sunAxis = -nx * 0.44 - p.y * 0.90;
    float growthWave = exp(-ppSq((sunAxis - (-0.98 + gProg * 1.95)) / 0.52)) * (0.44 + 0.56 * w2) * gEnv * uiClear * 0.56;

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.003, 0.010, 0.005) * (1.0 - uOledBlack * 0.90);
    vec3 deepPine = vec3(0.04, 0.28, 0.14);
    vec3 primevalJade = vec3(0.14, 0.62, 0.34);
    vec3 antiqueAmber = vec3(0.90, 0.72, 0.28);
    vec3 sporeGold = vec3(0.76, 0.92, 0.46);

    vec3 mistCol = mix(deepPine, primevalJade, clamp(w1 * 1.15, 0.0, 1.0));
    vec3 rootCol = mix(primevalJade, antiqueAmber, 0.56 + 0.24 * sin(p.y * 3.5 - uFlowPhase));

    vec3 col = bgBase
      + mistCol * (mossMist * 0.78 + growthWave * 0.76)
      + antiqueAmber * (canopyRays * 0.54 + canopyVault * 0.44) + primevalJade * (canopyVault * 0.52)
      + mix(rootCol, antiqueAmber, 0.50) * (rootGlow * 0.48) + antiqueAmber * growthWave * 0.24;

    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = mossMist * 0.66 + canopyRays * 0.54 + canopyVault * 0.64 + rootGlow * 0.80 + growthWave * 0.72;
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
    float pulse = 0.52 + 0.48 * sin(uFlowPhase * (1.6 + vSeed * 2.4) + vSeed * 19.0);
    vec3 jade = vec3(0.24, 0.78, 0.44);
    vec3 amber = vec3(0.96, 0.78, 0.32);
    vec3 mossGold = vec3(0.70, 0.90, 0.42);
    vec3 tint = vSeed > 0.66 ? amber : (vSeed < 0.34 ? jade : mossGold);
    vec3 col = mix(tint, vec3(0.96, 0.98, 0.86), tex.g * 0.58 + pulse * 0.24) * mix(0.80, 1.15, vIsFg);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(tex.a * pulse * uAlpha * vKeep, 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function H(){const o=document.createElement("canvas");o.width=o.height=256;const a=o.getContext("2d");a.clearRect(0,0,256,256),a.save(),a.translate(128*.5,128*.5);const u=a.createRadialGradient(0,0,2,0,0,44);u.addColorStop(0,"rgba(255,252,222,0.94)"),u.addColorStop(.42,"rgba(196,214,88,0.50)"),u.addColorStop(1,"rgba(50,140,60,0)"),a.fillStyle=u,a.fillRect(-44,-44,88,88),a.restore(),a.save(),a.translate(128*1.5,128*.5),a.rotate(-.28);const r=a.createLinearGradient(0,-36,0,36);r.addColorStop(0,"rgba(180,235,140,0)"),r.addColorStop(.35,"rgba(232,250,188,0.92)"),r.addColorStop(.7,"rgba(84,188,108,0.52)"),r.addColorStop(1,"rgba(30,110,55,0)"),a.fillStyle=r,a.beginPath(),a.moveTo(0,-36),a.quadraticCurveTo(16,-6,0,36),a.quadraticCurveTo(-16,-6,0,-36),a.closePath(),a.fill(),a.restore(),a.save(),a.translate(128*.5,128*1.5),a.rotate(-.12);const l=a.createLinearGradient(0,-40,0,40);l.addColorStop(0,"rgba(220,245,160,0)"),l.addColorStop(.36,"rgba(248,252,216,0.92)"),l.addColorStop(.7,"rgba(128,208,112,0.44)"),l.addColorStop(1,"rgba(40,130,60,0)"),a.fillStyle=l,a.beginPath(),a.ellipse(0,0,6,40,0,0,Math.PI*2),a.fill(),a.restore(),a.save(),a.translate(128*1.5,128*1.5);const t=a.createRadialGradient(0,0,1,0,0,34);t.addColorStop(0,"rgba(255,254,238,0.98)"),t.addColorStop(.3,"rgba(226,204,104,0.72)"),t.addColorStop(1,"rgba(70,150,70,0)"),a.fillStyle=t,a.beginPath(),a.moveTo(0,-34),a.quadraticCurveTo(3.2,-3.2,28,0),a.quadraticCurveTo(3.2,3.2,0,34),a.quadraticCurveTo(-3.2,3.2,-28,0),a.quadraticCurveTo(-3.2,-3.2,0,-34),a.closePath(),a.fill(),a.restore();const s=new O(o);return s.minFilter=M,s.magFilter=M,s.generateMipmaps=!1,s}class Z{constructor(){p(this,"root",new G);p(this,"bgMesh");p(this,"bgMat");p(this,"particleMesh");p(this,"particleMat");p(this,"atlasTex");p(this,"dummy",new q);p(this,"specs",[]);p(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new w({vertexShader:V,fragmentShader:k,transparent:!0,depthWrite:!1,blending:U,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.86},uGrowthSurge:{value:0},uShowRoots:{value:1}}}),this.bgMesh=new W(new y(1,1),this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.atlasTex=H();const e=new y(.15,.15),o=new Float32Array(h),a=new Float32Array(h),u=new Float32Array(h),r=new Float32Array(h),l=new Float32Array(h);for(let t=0;t<h;t++){const s=t>=h-12;o[t]=i(t*11.9+73),a[t]=t/Math.max(1,h-1),r[t]=t%4,l[t]=t%2===0?1:-1,u[t]=s?1:0,this.specs.push({side:t%2===0?-1:1,xFrac:s?.7+i(t*5.3)*.24:.18+i(t*5.3)*.74,yOffset:i(t*8.7),z:s?.58+i(t*3.7)*.08:-.74-i(t*3.7)*.28,speed:s?.062+i(t*4.7)*.044:.04+i(t*4.7)*.042,scale:s?.94+i(t*6.1)*.56:.56+i(t*6.1)*.6,phase:i(t*9.3)*Math.PI*2,spin:(i(t*12.7)-.5)*.44,isFg:s})}e.setAttribute("aSeed",new f(o,1)),e.setAttribute("aTierRank",new f(a,1)),e.setAttribute("aIsFg",new f(u,1)),e.setAttribute("aVariant",new f(r,1)),e.setAttribute("aFlip",new f(l,1)),this.particleMat=new w({vertexShader:_,fragmentShader:D,transparent:!0,depthWrite:!1,blending:I,uniforms:{uAtlas:{value:this.atlasTex},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1}}}),this.particleMesh=new E(e,this.particleMat,h),this.particleMesh.frustumCulled=!1,this.root.add(this.particleMesh)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uGrowthSurge.value=0,this.particleMat.uniforms.uAlpha.value=0}trigger(e,o,a){this.flowPhase=a*.22,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.86:.65,this.bgMat.uniforms.uShowRoots.value=e===4?1.15:e===3?.74:0,this.particleMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.34,this.particleMat.uniforms.uAllowFg.value=e===4?1:0}update(e){if(!this.root.visible)return;const o=e.level===4,a=e.level===3,u=o?.36:a?.28:0,r=Math.max(e.burstEnvelope,u*e.breathBlend);if(r<=.004){this.resetSubLayers();return}const l=Math.min(e.dt,.05),t=Math.pow(1-m.clamp(e.age/.86,0,1),2.3)*1.25;this.flowPhase+=l*(.48+t);const s=m.clamp(r/.22,0,1),d=(6.6+1.18)/6.6;this.bgMesh.scale.set(e.visHalfW*2.04*d,e.visHalfH*2.04*d,1),this.bgMat.uniforms.uAspect.value=Math.max(.32,e.visHalfW/Math.max(.1,e.visHalfH)),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=s*(o?.96:a?.86:.64);const S=m.clamp(e.age/.64,0,1);this.bgMat.uniforms.uGrowthSurge.value=S;const x=Math.min(2.15,e.visHalfW),g=Math.max(1.8,e.visHalfH);this.particleMat.uniforms.uFlowPhase.value=this.flowPhase,this.particleMat.uniforms.uAlpha.value=r*(o?.96:a?.78:.52);for(let v=0;v<h;v++){const n=this.specs[v],b=(n.yOffset+this.flowPhase*n.speed)%1,F=Math.sin(b*Math.PI),A=Math.sin(this.flowPhase*.68+n.phase)*(n.isFg?.08:.14),C=n.side*n.xFrac*x+A,P=-g*.56+b*(g*1.46);this.dummy.position.set(C,P,n.z),this.dummy.rotation.set(0,0,this.flowPhase*n.spin+n.phase),this.dummy.scale.setScalar(n.scale*F*e.easeRise),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(v,this.dummy.matrix)}this.particleMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.particleMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.particleMat].forEach(e=>e.dispose()),this.atlasTex.dispose()}}export{Z as MtgGreenForestVfx};
