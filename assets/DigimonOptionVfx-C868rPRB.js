var W=Object.defineProperty;var _=(n,e,t)=>e in n?W(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var a=(n,e,t)=>_(n,typeof e!="symbol"?e+"":e,t);import{j as T,A as K,d as A,C as p,aP as L,M as y,P as O,aw as B,ax as q,z as m,ay as H,I as G,c as h,D as V}from"./three-BGhJ2h_g.js";import{D as R,r as z}from"./Museum-OGy_41yg.js";import{dH as j}from"./index-CyVuGN49.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-EGROzDiX.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-_sNh0HBS.js";import"./ProofRedraw-DtKgzPQi.js";const r=44,N=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uExecWave;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);

    // Confine precision PCB strictly to outer portrait margins (72% calm OLED center)
    float marginMask = clamp(smoothstep(0.46, 0.72, abs(nx)) + smoothstep(0.68, 0.86, abs(p.y)), 0.0, 1.0);

    // Dual-scale hairline PCB routing (fine 11x22 micro-traces + crisp hollow solder via rings)
    vec2 grid = vec2(nx * 11.0, p.y * 22.0);
    vec2 cellId = floor(grid);
    vec2 f = fract(grid) - 0.5;
    float rSeed = hash21(cellId);

    float hLine = (1.0 / (1.0 + ppSq(f.y / 0.016))) * step(0.0, rSeed < 0.34 ? 1.0 : f.x * (rSeed < 0.67 ? 1.0 : -1.0));
    float vLine = (1.0 / (1.0 + ppSq(f.x / 0.016))) * step(0.0, rSeed > 0.66 ? 1.0 : f.y * (rSeed < 0.50 ? 1.0 : -1.0));
    float trace = clamp(max(hLine, vLine), 0.0, 1.0) * marginMask;

    // Precision hollow-ring gold solder via pads (metallic ring + dark drill hole)
    float vr = length(f);
    float viaRing = (1.0 / (1.0 + ppSq((vr - 0.145) / 0.024))) * step(0.64, rSeed) * marginMask;
    float viaDot = (1.0 - smoothstep(0.04, 0.07, vr)) * step(0.84, rSeed) * marginMask;

    // Fine background micro-bus pinstripes along flanks
    float busLines = (1.0 / (1.0 + ppSq(abs(fract(nx * 22.0) - 0.5) / 0.022))) * smoothstep(0.64, 0.94, abs(nx)) * 0.16;

    // Act-1 radial execution wave + Breath Mode asynchronous gold/emerald signal packets
    float distCenter = length(vec2(nx * 0.85, p.y * 0.62));
    float execRing = (1.0 / (1.0 + ppSq((distCenter - uExecWave) / 0.032))) * (1.0 - smoothstep(0.85, 1.38, uExecWave));
    float sigWave = smoothstep(0.42, 0.96, sin(distCenter * 8.5 - uFlowPhase * 3.0 + rSeed * 14.0));

    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.004, 0.009, 0.015) * (1.0 - uOledBlack * 0.80);
    float litTrace = trace * (0.20 + sigWave * 0.68 + execRing * 1.10) + busLines;
    float litVia = (viaRing + viaDot * 1.2) * (0.34 + sigWave * 0.78 + execRing * 1.25);

    vec3 goldAccent = mix(uCrest, vec3(1.0, 0.96, 0.82), 0.45);
    vec3 col = bgBase
      + uPrimary * litTrace
      + goldAccent * (litVia + execRing * 0.52);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float alpha = clamp((uOledBlack * 0.70 + litTrace + litVia + execRing * 0.45) * edgeFade * uAlpha, 0.0, 0.96);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Q=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;

  void main() {
    float y = vUv.y;
    float topRail = 1.0 / (1.0 + ppSq((y - 0.86) / 0.022));
    float botRail = 1.0 / (1.0 + ppSq((y - 0.14) / 0.022));
    float rails = (topRail + botRail) * 0.88;

    // Precision microchip pin ticks along the 6 hex faces
    float pin = (0.5 + 0.5 * cos(vUv.x * 24.0 * 6.28318)) * smoothstep(0.24, 0.36, y) * (1.0 - smoothstep(0.64, 0.76, y)) * 0.55;
    float packet = fract(vUv.x * 3.0 - uFlowPhase * 0.38);
    float head = smoothstep(0.62, 0.96, packet) * (1.0 - smoothstep(0.96, 1.0, packet));
    float faceAtten = gl_FrontFacing ? 0.82 : 0.36;
    float edgeSoft = smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.92, 1.0, y));

    float shape = (rails + pin * (0.35 + head * 0.95) + head * 0.45) * edgeSoft * faceAtten;
    float alpha = clamp(shape * uAlpha, 0.0, 0.90);
    if (alpha < 0.008) discard;

    vec3 col = mix(uPrimary, mix(uCrest, vec3(1.0, 0.98, 0.90), 0.55), clamp(head * 0.72 + rails * 0.32, 0.0, 1.0));
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);
    gl_FragColor = vec4(col, alpha);
  }
`,X=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aIsHero;

  uniform float uDensityCap;
  uniform float uAllowFg;

  varying vec2 vUv;
  varying float vSeed;
  varying float vIsHero;
  varying float vKeep;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vIsHero = aIsHero;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    vKeep = tierKeep * fgKeep;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,J=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;

  varying vec2 vUv;
  varying float vSeed;
  varying float vIsHero;
  varying float vKeep;

  void main() {
    if (vKeep < 0.01) discard;
    vec2 d = min(vUv, 1.0 - vUv);
    float minD = min(d.x, d.y);
    float pulse = 0.62 + 0.38 * sin(uFlowPhase * (3.8 + vSeed * 4.0) + vSeed * 19.0);
    float shape = vIsHero > 0.5
      ? (1.0 - smoothstep(0.05, 0.11, minD)) * 0.92 + 0.08
      : 0.58 + (1.0 - smoothstep(0.08, 0.20, minD)) * 0.42;
    vec3 col = mix(uPrimary, mix(uCrest, vec3(1.0, 0.98, 0.92), 0.48), vSeed * 0.52 + (1.0 - smoothstep(0.06, 0.14, minD)) * 0.48);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(shape * pulse * uAlpha * vKeep, 0.0, 0.94);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class le{constructor(){a(this,"root",new T);a(this,"bgMesh");a(this,"bgMat");a(this,"hexAMesh");a(this,"hexAMat");a(this,"hexBMesh");a(this,"hexBMat");a(this,"packetMesh");a(this,"packetMat");a(this,"dummy",new K);a(this,"seeds",new Float32Array(r));a(this,"isFgArr",new Float32Array(r));a(this,"isHeroArr",new Float32Array(r));a(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new A({vertexShader:R,fragmentShader:N,transparent:!0,depthWrite:!1,blending:L,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.88},uExecWave:{value:0},uPrimary:{value:new p("#2CE882")},uCrest:{value:new p("#FFE082")}}}),this.bgMesh=new y(new O(1,1),this.bgMat),this.bgMesh.position.z=-.88,this.root.add(this.bgMesh);const e=()=>new A({vertexShader:R,fragmentShader:Q,transparent:!0,depthWrite:!1,side:V,blending:H,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uPrimary:{value:new p("#2CE882")},uCrest:{value:new p("#FFE082")}}});this.hexAMat=e(),this.hexAMesh=new y(new B(1.18,1.18,.13,6,1,!0),this.hexAMat),this.hexAMesh.position.set(0,.244,-1.16),this.hexAMesh.rotation.set(.32,.2,.18),this.hexBMat=e(),this.hexBMesh=new y(new B(1.36,1.36,.09,6,1,!0),this.hexBMat),this.hexBMesh.position.set(0,.2,-1.52),this.hexBMesh.rotation.set(-.28,-.3,-.2),this.root.add(this.hexAMesh,this.hexBMesh);const t=new q(1,1,1),i=new Float32Array(r);for(let s=0;s<r;s++)this.seeds[s]=j(s+97),i[s]=s/Math.max(1,r-1),this.isHeroArr[s]=s<10?1:0,this.isFgArr[s]=s>=34?1:0;t.setAttribute("aSeed",new m(this.seeds,1)),t.setAttribute("aTierRank",new m(i,1)),t.setAttribute("aIsFg",new m(this.isFgArr,1)),t.setAttribute("aIsHero",new m(this.isHeroArr,1)),this.packetMat=new A({vertexShader:X,fragmentShader:J,transparent:!0,depthWrite:!1,blending:H,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1},uPrimary:{value:new p("#2CE882")},uCrest:{value:new p("#FFE082")}}}),this.packetMesh=new G(t,this.packetMat,r),this.packetMesh.frustumCulled=!1,this.root.add(this.packetMesh)}setPaletteFromHint(e=""){const t=z(e);for(const i of[this.bgMat,this.hexAMat,this.hexBMat,this.packetMat])i.uniforms.uPrimary.value.set(t.primary),i.uniforms.uCrest.value.set(t.crest)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.hexAMat.uniforms.uAlpha.value=0,this.hexBMat.uniforms.uAlpha.value=0,this.packetMat.uniforms.uAlpha.value=0}trigger(e,t,i){this.flowPhase=i*.35,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.96:e===3?.88:.7,this.packetMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.32,this.packetMat.uniforms.uAllowFg.value=e===4?1:0,this.hexBMesh.visible=e>=3}update(e){if(!this.root.visible)return;const t=Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend);if(t<=.004){this.resetSubLayers();return}const i=Math.min(e.dt,.05),s=h.clamp(e.age/.38,0,1),E=Math.pow(1-h.clamp(e.age/.68,0,1),2.3)*2.2;this.flowPhase+=i*(1+E);const D=h.clamp(t/.22,0,1),b=Math.max(2.4,e.visHalfW*2.48),w=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(b,w,1),this.bgMat.uniforms.uAspect.value=b/Math.max(.01,w),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=D*(e.level===4?.95:e.level===3?.88:.76),this.bgMat.uniforms.uExecWave.value=h.lerp(.16,1.44,1-Math.pow(1-s,2.8));const U=.74+.26*(1-Math.pow(1-h.clamp(e.age/.34,0,1),3.4)),u=Math.min(1.06,e.visHalfW*.88/1.36)*U;this.hexAMesh.scale.set(u,u,u*.12),this.hexAMesh.rotation.y=0,this.hexAMat.uniforms.uFlowPhase.value=this.flowPhase*1.25,this.hexAMat.uniforms.uAlpha.value=t*(e.level===4?.92:e.level===3?.74:.48),this.hexBMesh.visible&&(this.hexBMesh.scale.set(u*1.02,u*1.02,u*.12),this.hexBMesh.rotation.y=0,this.hexBMat.uniforms.uFlowPhase.value=this.flowPhase,this.hexBMat.uniforms.uAlpha.value=t*(e.level===4?.74:.52)),this.packetMat.uniforms.uFlowPhase.value=this.flowPhase,this.packetMat.uniforms.uAlpha.value=t*(e.level===4?.94:e.level===3?.82:.66);const F=Math.max(1.05,e.visHalfW*.98),P=Math.max(1.9,e.visHalfH*.86);for(let o=0;o<r;o++){const c=this.seeds[o],f=this.isHeroArr[o]>.5,S=this.isFgArr[o]>.5,k=o%2===0?-1:1,C=o%4<2?1:-1,v=.64+Math.floor(c*3)/3*.32,d=(this.flowPhase*(f?.2:.34+c*.2)+c*5.7)%1;let g=0,M=0,x=!1;d<.5?(g=k*v*F,M=C*h.lerp(.18,v,d*2)*P):(x=!0,g=k*h.lerp(v,.24,(d-.5)*2)*F,M=C*v*P);const I=S?.58:f?-.5:-.44,l=f?.088+c*.032:S?.044:.032+c*.022;this.dummy.position.set(g,M,I),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(f?l:x?l*2.4:l*.68,f?l:x?l*.68:l*2.4,l*.65),this.dummy.updateMatrix(),this.packetMesh.setMatrixAt(o,this.dummy.matrix)}this.packetMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.hexAMesh,this.hexBMesh,this.packetMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.hexAMat,this.hexBMat,this.packetMat].forEach(e=>e.dispose())}}export{le as DigimonOptionVfx};
