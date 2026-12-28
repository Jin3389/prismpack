var B=Object.defineProperty;var D=(d,t,a)=>t in d?B(d,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):d[t]=a;var l=(d,t,a)=>D(d,typeof t!="symbol"?t+"":t,a);import{j as U,H as E,C as w,d as b,aP as k,M as F,P as C,as as x,E as g,ay as P,I as H,c as M,h as L,e as _,L as S}from"./three-CmCihHPk.js";import{D as T}from"./Museum-BTNOsJuk.js";import{R as j}from"./revealFrame-Ddo2k6VA.js";import{dH as u}from"./index-BWVy7USI.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-CGneieaj.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-BmqL4Buc.js";import"./ProofRedraw-DtKgzPQi.js";const p=44,J=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uBurstFlash;
  uniform vec3 uGold;
  uniform vec3 uJewel;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float r = length(p) + 0.0001;
    vec2 dir = p / r;

    float sway = sin(uFlowPhase * 0.42) * 0.36;
    float cs = cos(sway), sn = sin(sway);
    vec2 rd = mat2(cs, -sn, sn, cs) * dir;
    float cos2a = rd.x * rd.x - rd.y * rd.y;
    float sin2a = 2.0 * rd.x * rd.y;
    float bowtie = pow(max(0.0001, abs(cos2a * 0.82 + sin2a * 0.57)), 3.2);

    float grooves = 0.72 + 0.28 * sin(r * 135.0 - uFlowPhase * 0.8);
    float outerBand = smoothstep(0.28, 0.78, r) * (1.0 - smoothstep(0.88, 1.24, r));
    float brassSheen = bowtie * grooves * outerBand * 0.34;

    float sweepAng = uFlowPhase * 0.32;
    vec2 sDir = vec2(cos(sweepAng), sin(sweepAng));
    float specAlign = pow(max(0.0001, abs(dot(dir, sDir))), 56.0) * outerBand;
    float jewelHalo = exp(-ppSq(abs(nx) - 0.78) * 6.5) * exp(-p.y * p.y * 1.45) * (0.20 + 0.08 * sin(uFlowPhase * 1.6));
    float uiClear = smoothstep(-0.76, -0.28, p.y);
    float topCrown = exp(-ppSq(nx / 0.62)) * smoothstep(0.30, 0.74, p.y) * (1.0 - smoothstep(0.86, 1.04, p.y));
    float relicCrown = topCrown * (0.52 + 0.48 * bowtie) * uiClear;
    float burstGlow = exp(-ppSq(r / 0.78)) * uBurstFlash * uiClear * 0.78;

    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.008, 0.006, 0.004) * (1.0 - uOledBlack * 0.84);
    vec3 col = bgBase
      + uGold * (brassSheen * uiClear + specAlign * 0.72 * uiClear + relicCrown * 0.62 + burstGlow * 0.85)
      + uJewel * (jewelHalo * uiClear + relicCrown * 0.46 + burstGlow * 0.44);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.48);

    float lum = (brassSheen + specAlign * 0.65 + jewelHalo) * uiClear + relicCrown * 0.64 + burstGlow;
    float alpha = clamp((uOledBlack * 0.74 + lum) * edgeFade * uAlpha, 0.0, 0.97);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,q=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uDir;
  uniform vec3 uGold;
  uniform vec3 uJewel;
  varying vec2 vUv;

  void main() {
    float rim = 1.0 - smoothstep(0.10, 0.48, abs(vUv.y - 0.5));
    // Rotate the engraving along the fitted orbit, not the entire ellipse.
    float dial = vUv.x * 6.2831853 - uFlowPhase * 0.18 * uDir;
    float majorTick = smoothstep(0.82, 0.99, cos(dial * 12.0));
    float minorTick = smoothstep(0.72, 0.98, cos(dial * 48.0));
    float engrave = 0.46 + 0.74 * majorTick + 0.34 * minorTick;

    float orb = fract(vUv.x * 2.0 - uFlowPhase * 0.24 * uDir);
    float bead = smoothstep(0.74, 0.96, orb) * (1.0 - smoothstep(0.96, 1.0, orb));
    float luster = 0.62 + 0.38 * sin(vUv.x * 12.56637 + uFlowPhase * 1.4 * uDir);

    float shape = (0.52 * engrave * (0.45 + 0.55 * luster) + bead * 0.88) * rim;
    float alpha = clamp(shape * uAlpha, 0.0, 0.94);
    if (alpha < 0.008) discard;

    vec3 col = mix(uGold, mix(uJewel, vec3(1.0, 0.97, 0.88), 0.58), clamp(bead * 0.82 + majorTick * 0.18, 0.0, 1.0));
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);
    gl_FragColor = vec4(col, alpha);
  }
`,z=`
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
`,V=`
  precision highp float;
  uniform sampler2D uAtlas;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uGold;
  uniform vec3 uJewel;
  varying vec2 vAtlasUv;
  varying float vSeed;
  varying float vKeep;
  varying float vIsFg;

  void main() {
    if (vKeep < 0.01) discard;
    vec4 tex = texture2D(uAtlas, vAtlasUv);
    if (tex.a < 0.02) discard;

    float twinkle = 0.56 + 0.44 * sin(uFlowPhase * (2.0 + vSeed * 2.6) + vSeed * 19.0);
    vec3 tint = vSeed > 0.52 ? uGold : mix(uJewel, uGold, 0.32);
    vec3 col = mix(tint, vec3(1.0, 0.96, 0.86), tex.g * 0.58 + twinkle * 0.22) * mix(0.72, 1.22, vIsFg);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);

    float alpha = clamp(tex.a * twinkle * uAlpha * vKeep * mix(0.76, 1.0, vIsFg), 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function K(){const a=document.createElement("canvas");a.width=a.height=256;const e=a.getContext("2d");e.clearRect(0,0,256,256),e.save(),e.translate(128*.5,128*.5);const i=e.createRadialGradient(0,0,2,0,0,44);i.addColorStop(0,"rgba(255,255,250,0.94)"),i.addColorStop(.35,"rgba(255,232,185,0.52)"),i.addColorStop(1,"rgba(255,210,130,0)"),e.fillStyle=i,e.fillRect(-44,-44,88,88),e.restore(),e.save(),e.translate(128*1.5,128*.5),e.rotate(-.14);const o=e.createLinearGradient(0,-42,0,42);o.addColorStop(0,"rgba(255,250,235,0)"),o.addColorStop(.32,"rgba(255,244,215,0.92)"),o.addColorStop(.68,"rgba(245,205,135,0.44)"),o.addColorStop(1,"rgba(240,190,110,0)"),e.fillStyle=o,e.beginPath(),e.ellipse(0,0,6.5,42,0,0,Math.PI*2),e.fill(),e.restore(),e.save(),e.translate(128*.5,128*1.5);const h=e.createRadialGradient(0,0,1,0,0,34);h.addColorStop(0,"rgba(255,255,255,0.96)"),h.addColorStop(.42,"rgba(255,236,195,0.58)"),h.addColorStop(1,"rgba(255,215,140,0)"),e.fillStyle=h,e.beginPath(),e.moveTo(0,-32),e.lineTo(14,0),e.lineTo(0,32),e.lineTo(-14,0),e.closePath(),e.fill(),e.restore(),e.save(),e.translate(128*1.5,128*1.5);const r=e.createRadialGradient(0,0,1,0,0,36);r.addColorStop(0,"rgba(255,255,255,0.98)"),r.addColorStop(.28,"rgba(255,234,185,0.72)"),r.addColorStop(1,"rgba(255,210,130,0)"),e.fillStyle=r,e.beginPath(),e.moveTo(0,-36),e.quadraticCurveTo(3,-3,30,0),e.quadraticCurveTo(3,3,0,36),e.quadraticCurveTo(-3,3,-30,0),e.quadraticCurveTo(-3,-3,0,-36),e.closePath(),e.fill(),e.restore();const n=new _(a);return n.minFilter=S,n.magFilter=S,n.generateMipmaps=!1,n}class ie{constructor(){l(this,"root",new U);l(this,"frame",new j("mtg"));l(this,"bgMesh");l(this,"bgMat");l(this,"ringMidMesh");l(this,"ringMidMat");l(this,"ringOutMesh");l(this,"ringOutMat");l(this,"particleMesh");l(this,"particleMat");l(this,"atlasTex");l(this,"dummy",new E);l(this,"specs",[]);l(this,"flowPhase",0);this.root.visible=!1;const t=new w("#E2B862"),a=new w("#9D5CFF");this.bgMat=new b({vertexShader:T,fragmentShader:J,transparent:!0,depthWrite:!1,blending:k,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.86},uBurstFlash:{value:0},uGold:{value:t.clone()},uJewel:{value:a.clone()}}}),this.bgMesh=new F(new C(1,1),this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh);const e=s=>new b({vertexShader:T,fragmentShader:q,transparent:!0,depthWrite:!1,side:L,blending:P,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDir:{value:s},uGold:{value:t.clone()},uJewel:{value:a.clone()}}});this.ringMidMat=e(1),this.ringMidMesh=new F(new x(1.12,.032,12,72),this.ringMidMat),this.ringMidMesh.position.z=-.96,this.ringMidMesh.frustumCulled=!1,this.ringOutMat=e(-1),this.ringOutMesh=new F(new x(1.32,.036,12,72),this.ringOutMat),this.ringOutMesh.position.z=-1,this.ringOutMesh.frustumCulled=!1,this.root.add(this.ringMidMesh,this.ringOutMesh),this.atlasTex=K();const i=new C(.14,.14),o=new Float32Array(p),h=new Float32Array(p),r=new Float32Array(p),n=new Float32Array(p),v=new Float32Array(p);for(let s=0;s<p;s++){const f=s>=p-10;o[s]=u(s*11.3+41),h[s]=s/Math.max(1,p-1),n[s]=s%4,v[s]=s%2===0?1:-1,r[s]=f?1:0,this.specs.push({side:s%2===0?-1:1,xFrac:f?.72+u(s*5.7)*.22:.24+u(s*5.7)*.68,yOffset:u(s*8.1),z:f?.58+u(s*3.3)*.08:-.74-u(s*3.3)*.24,speed:f?.1+u(s*4.5)*.07:.07+u(s*4.5)*.06,scale:f?1.04+u(s*6.1)*.54:.48+u(s*6.1)*.42,phase:u(s*9.5)*Math.PI*2,spin:(u(s*12.7)-.5)*.85,isFg:f})}i.setAttribute("aSeed",new g(o,1)),i.setAttribute("aTierRank",new g(h,1)),i.setAttribute("aIsFg",new g(r,1)),i.setAttribute("aVariant",new g(n,1)),i.setAttribute("aFlip",new g(v,1)),this.particleMat=new b({vertexShader:z,fragmentShader:V,transparent:!0,depthWrite:!1,blending:P,uniforms:{uAtlas:{value:this.atlasTex},uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1},uGold:{value:t.clone()},uJewel:{value:a.clone()}}}),this.particleMesh=new H(i,this.particleMat,p),this.particleMesh.frustumCulled=!1,this.root.add(this.particleMesh)}setRelicPalette(t=""){const a=t.toLowerCase();let e="#9D5CFF";/emerald|绿宝石/.test(a)?e="#22C55E":/sapphire|蓝宝石/.test(a)?e="#38BDF8":/ruby|红宝石/.test(a)?e="#F43F5E":/pearl|珍珠/.test(a)?e="#FFF1C4":/jet|黑玉/.test(a)?e="#C084FC":/sol ring|阳光戒|time vault|时间库|chaos orb|混沌法球/.test(a)&&(e="#F59E0B");const i=new w(e);for(const o of[this.bgMat,this.ringMidMat,this.ringOutMat,this.particleMat])o.uniforms.uJewel.value.copy(i)}resetSubLayers(){[this.bgMat,this.ringMidMat,this.ringOutMat,this.particleMat].forEach(t=>{t.uniforms.uAlpha.value=0}),this.bgMat.uniforms.uBurstFlash.value=0}trigger(t,a,e){this.flowPhase=e*.3,this.resetSubLayers(),this.root.visible=t>1,this.bgMat.uniforms.uOledBlack.value=t===4?.97:t===3?.86:.65,this.particleMat.uniforms.uDensityCap.value=t===4?1:t===3?.68:.32,this.particleMat.uniforms.uAllowFg.value=t===4?1:0,this.ringMidMesh.visible=t>=3,this.ringOutMesh.visible=t===4}update(t){if(!this.root.visible)return;const a=t.level===4,e=t.level===3,i=a?.36:e?.28:0,o=Math.max(t.burstEnvelope,i*t.breathBlend);if(o<=.004){this.resetSubLayers();return}const h=Math.min(t.dt,.05),r=Math.pow(1-M.clamp(t.age/.85,0,1),2.4)*1.45;this.flowPhase+=h*(.68+r);const n=M.clamp(o/.22,0,1),v=(6.6+1.18)/6.6;this.bgMesh.scale.set(t.visHalfW*2.04*v,t.visHalfH*2.04*v,1),this.bgMat.uniforms.uAspect.value=Math.max(.32,t.visHalfW/Math.max(.1,t.visHalfH)),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=n*(a?.96:e?.86:.62);const s=M.clamp(t.age/.52,0,1);this.bgMat.uniforms.uBurstFlash.value=Math.sin(s*Math.PI)*(a?1.15:e?.74:.38),this.ringMidMesh.visible&&(this.fitOrbit(t,this.ringMidMesh,1.12,!1),this.ringMidMat.uniforms.uFlowPhase.value=this.flowPhase,this.ringMidMat.uniforms.uAlpha.value=o*(a?.96:.86)),this.ringOutMesh.visible&&(this.fitOrbit(t,this.ringOutMesh,1.32,!0),this.ringOutMat.uniforms.uFlowPhase.value=this.flowPhase,this.ringOutMat.uniforms.uAlpha.value=o*(a?.86:.6));const f=Math.min(2.15,t.visHalfW),y=Math.max(1.8,t.visHalfH);this.particleMat.uniforms.uFlowPhase.value=this.flowPhase,this.particleMat.uniforms.uAlpha.value=o*(a?.96:e?.78:.56);for(let m=0;m<p;m++){const c=this.specs[m],A=(c.yOffset+this.flowPhase*c.speed)%1,R=Math.sin(A*Math.PI),O=Math.sin(this.flowPhase*1.05+c.phase)*(c.isFg?.08:.13),G=c.side*c.xFrac*f+O,I=-y*.56+A*(y*1.46);this.dummy.position.set(G,I,c.z),this.dummy.rotation.set(0,0,this.flowPhase*c.spin+c.phase),this.dummy.scale.setScalar(c.scale*R*t.easeRise),this.dummy.updateMatrix(),this.particleMesh.setMatrixAt(m,this.dummy.matrix)}this.particleMesh.instanceMatrix.needsUpdate=!0}fitOrbit(t,a,e,i){const o=M.clamp((t.age-(i?.16:0))/.42,0,1),h=1-.16*Math.pow(1-o,3),r=this.frame;r.project(t,a.position.z),a.position.y=r.centerY,a.scale.set(r.radiusX(i?.76:.4)*h/e,r.radiusY(i?.79:.42)*h/e,.22);const n=this.flowPhase*(i?-.2:.24);a.rotation.set(Math.sin(n)*.045,Math.cos(n)*.04,Math.sin(n)*.032)}clear(t){t&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.ringMidMesh,this.ringOutMesh,this.particleMesh].forEach(t=>t.geometry.dispose()),[this.bgMat,this.ringMidMat,this.ringOutMat,this.particleMat].forEach(t=>t.dispose()),this.atlasTex.dispose()}}export{ie as MtgArtifactRelicVfx};
