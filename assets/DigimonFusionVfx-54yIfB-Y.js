var W=Object.defineProperty;var z=(f,e,a)=>e in f?W(f,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):f[e]=a;var s=(f,e,a)=>z(f,typeof e!="symbol"?e+"":e,a);import{j as N,H as K,d,C as c,aP as V,M,P as Y,as as D,ay as F,D as k,aw as X,ax as j,E as v,I as J,c as n}from"./three-CmCihHPk.js";import{D as b}from"./Museum-D5YTRjf-.js";import{dH as Q}from"./index-o7_YhBMs.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-dKzBJDzz.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Bw28Ix1d.js";import"./ProofRedraw-DtKgzPQi.js";const h=56,Z=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uOledBlack;
  uniform float uConverge;
  uniform float uCrossFlash;
  uniform float uScanY;
  uniform float uScanStr;
  uniform float uTierScale;
  uniform vec3 uLeftCol;
  uniform vec3 uRightCol;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);

    // Split-polarity left/right realm energy haze (pushes WarGreymon orange left, MetalGarurumon cyan right)
    float leftMask = 1.0 - smoothstep(-0.78, 0.12, nx);
    float rightMask = smoothstep(-0.12, 0.78, nx);
    float flankEnv = exp(-p.y * p.y * 1.15) * smoothstep(0.32, 0.92, abs(nx));
    float splitHaze = flankEnv * (0.24 + 0.14 * sin(p.y * 10.0 - uFlowPhase * 2.4)) * uTierScale;

    // Opposing +-38 deg Jogress DNA Helices colliding into center
    float dA = p.y * 0.78 - nx * 0.62;
    float sA = p.y * 0.62 + nx * 0.78;
    float dB = p.y * 0.78 + nx * 0.62;
    float sB = p.y * 0.62 - nx * 0.78;

    float outerMask = smoothstep(0.18, 0.80, length(vec2(nx * 0.90, p.y * 0.55)));
    float offA = sin(sA * 4.6 - uFlowPhase * 2.1) * 0.13 + (1.0 - uConverge) * 0.44;
    float offB = sin(sB * 4.6 + uFlowPhase * 2.1) * 0.13 - (1.0 - uConverge) * 0.44;

    float strandA = (exp(-ppSq((dA - offA) / 0.064)) * 0.72 + (1.0 / (1.0 + ppSq((dA - offA) / 0.014))) * 0.95) * outerMask;
    float strandB = (exp(-ppSq((dB - offB) / 0.064)) * 0.72 + (1.0 / (1.0 + ppSq((dB - offB) / 0.014))) * 0.95) * outerMask;

    // T4-only opposing dual-polarity slow pre-flip scan (orange rising + cyan descending -> collide at center)
    float dScanUp = p.y - uScanY;
    float dScanDn = p.y + uScanY;
    float beamUp = (1.0 / (1.0 + ppSq(dScanUp / 0.015))) * uScanStr;
    float beamDn = (1.0 / (1.0 + ppSq(dScanDn / 0.015))) * uScanStr;
    float wakeUp = smoothstep(-0.55, 0.0, dScanUp) * (1.0 - smoothstep(0.0, 0.02, dScanUp)) * uScanStr;
    float wakeDn = (1.0 - smoothstep(0.0, 0.55, dScanDn)) * (1.0 - smoothstep(0.0, 0.02, -dScanDn)) * uScanStr;
    vec2 gGrid = vec2(nx * 9.0, p.y * 16.0);
    vec2 gId = floor(gGrid);
    vec2 gSub = floor(fract(gGrid) * vec2(3.0, 5.0));
    float gBit = step(0.46, hash21(vec2(gId.x * 5.3 + gSub.x * 2.1, gId.y * 7.1 + gSub.y * 3.7 + floor(uFlowPhase * 5.0))));
    float scanGlyphs = gBit * (wakeUp + wakeDn) * 0.85;

    // Act-2 Sovereign White-Gold X-Blade Climax (Grey Sword + Garuru Cannon cross-slash + halo burst)
    float bladeA = (1.0 / (1.0 + ppSq(dA / 0.020))) * exp(-sA * sA * 1.10);
    float bladeB = (1.0 / (1.0 + ppSq(dB / 0.020))) * exp(-sB * sB * 1.10);
    float halo = exp(-ppSq((length(vec2(nx * 0.88, p.y * 0.56)) - 0.52) / 0.14)) * 0.65;
    float xFlash = (bladeA + bladeB + halo) * uCrossFlash;

    float shimmer = 0.76 + 0.24 * sin(p.y * 44.0 - uFlowPhase * 5.0);
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    vec3 bgBase = vec3(0.004, 0.006, 0.012) * (1.0 - uOledBlack * 0.82);
    vec3 goldCore = vec3(1.0, 0.96, 0.84);
    vec3 col = bgBase
      + uLeftCol * (strandA * shimmer + splitHaze * leftMask + beamUp * 1.15 + scanGlyphs * wakeUp)
      + uRightCol * (strandB * shimmer + splitHaze * rightMask + beamDn * 1.15 + scanGlyphs * wakeDn)
      + goldCore * xFlash * 1.28;
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    float lum = (strandA + strandB) * 0.72 + splitHaze + xFlash + beamUp + beamDn + scanGlyphs;
    float alpha = clamp((uOledBlack * 0.76 + lum) * edgeFade * uAlpha, 0.0, 0.98);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,$=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uDir;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    float packet = fract(vUv.x * 3.0 - uFlowPhase * 0.48 * uDir);
    float head = smoothstep(0.50, 0.96, packet) * (1.0 - smoothstep(0.96, 1.0, packet));
    float seg = 0.68 + 0.32 * (0.5 + 0.5 * cos((vUv.x * 24.0 - uFlowPhase * 1.4 * uDir) * 6.28318));
    float rim = 1.0 - smoothstep(0.14, 0.48, abs(vUv.y - 0.5));
    float energy = (0.34 + head * 1.05) * (0.58 + 0.42 * seg) * rim;
    float alpha = clamp(energy * uAlpha, 0.0, 0.95);
    if (alpha < 0.008) discard;
    vec3 col = mix(uColor, vec3(1.0, 0.98, 0.90), head * 0.68);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    gl_FragColor = vec4(col, alpha);
  }
`,ee=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase;
  uniform float uAlpha;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  void main() {
    float scrollU = fract(vUv.x * 2.0 + uFlowPhase * 0.14);
    float y = vUv.y;
    float rails = (1.0 / (1.0 + ppSq((y - 0.88) / 0.024)) + 1.0 / (1.0 + ppSq((y - 0.12) / 0.024))) * 0.88;
    float cellId = floor(scrollU * 30.0);
    vec2 cellUv = vec2(fract(scrollU * 30.0), (y - 0.22) / 0.56);
    float inBand = step(0.0, cellUv.y) * step(cellUv.y, 1.0) * step(0.16, cellUv.x) * step(cellUv.x, 0.84);
    vec2 sub = floor(vec2((cellUv.x - 0.16) / 0.68 * 3.0, cellUv.y * 5.0));
    float stroke = step(0.42, hash21(vec2(cellId * 6.7 + sub.x * 1.9, sub.y * 3.3))) * inBand;
    float pulse = 0.62 + 0.38 * sin(vUv.x * 18.8495 - uFlowPhase * 3.2);
    float faceAtten = gl_FrontFacing ? 0.88 : 0.34;
    float edgeSoft = smoothstep(0.0, 0.08, y) * (1.0 - smoothstep(0.92, 1.0, y));
    float alpha = clamp((rails + stroke * 0.92) * pulse * edgeSoft * faceAtten * uAlpha, 0.0, 0.92);
    if (alpha < 0.008) discard;
    vec3 col = mix(vec3(1.0, 0.86, 0.45), vec3(1.0, 0.99, 0.95), rails * 0.55 + pulse * 0.30);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    gl_FragColor = vec4(col, alpha);
  }
`,te=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aSide;
  attribute float aStyle;
  uniform float uDensityCap;
  uniform float uAllowFg;
  varying vec2 vUv;
  varying float vSeed;
  varying float vSide;
  varying float vStyle;
  varying float vIsFg;
  varying float vKeep;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vSide = aSide;
    vStyle = aStyle;
    vIsFg = aIsFg;
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    vKeep = tierKeep * fgKeep;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,ae=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform vec3 uLeftCol;
  uniform vec3 uRightCol;
  varying vec2 vUv;
  varying float vSeed;
  varying float vSide;
  varying float vStyle;
  varying float vIsFg;
  varying float vKeep;

  void main() {
    if (vKeep < 0.01) discard;
    vec2 d = min(vUv, 1.0 - vUv);
    float minD = min(d.x, d.y);
    float wave = sin(uFlowPhase * (3.6 + vSeed * 4.2) + vSeed * 21.0);
    float blink = vStyle > 0.5 ? smoothstep(-0.28, 0.68, wave) : (0.74 + 0.26 * wave);

    vec3 baseCol = vIsFg > 0.5 ? vec3(1.0, 0.92, 0.68) : mix(uLeftCol, uRightCol, vSide);
    float shape = 0.0;
    vec3 col = baseCol;
    if (vStyle < 0.5) {
      float wire = 1.0 - smoothstep(0.045, 0.095, minD);
      shape = wire * 0.94 + 0.08;
      col = mix(baseCol, vec3(1.0, 0.98, 0.94), wire * 0.62);
    } else {
      shape = 0.74 + (1.0 - smoothstep(0.08, 0.22, minD)) * 0.26;
      col = mix(baseCol, vec3(1.0, 0.99, 0.95), 0.48);
    }

    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.44);
    float alpha = clamp(shape * blink * uAlpha * vKeep, 0.0, 0.95);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class ce{constructor(){s(this,"root",new N);s(this,"bgMesh");s(this,"bgMat");s(this,"ringLMesh");s(this,"ringLMat");s(this,"ringRMesh");s(this,"ringRMat");s(this,"crownMesh");s(this,"crownMat");s(this,"voxelMesh");s(this,"voxelMat");s(this,"dummy",new K);s(this,"seeds",new Float32Array(h));s(this,"sides",new Float32Array(h));s(this,"styles",new Float32Array(h));s(this,"isFgArr",new Float32Array(h));s(this,"flowPhase",0);this.root.visible=!1,this.bgMat=new d({vertexShader:b,fragmentShader:Z,transparent:!0,depthWrite:!1,blending:V,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uOledBlack:{value:.92},uConverge:{value:0},uCrossFlash:{value:0},uScanY:{value:-1.2},uScanStr:{value:0},uTierScale:{value:1},uLeftCol:{value:new c("#FF7A28")},uRightCol:{value:new c("#28D8FF")}}}),this.bgMesh=new M(new Y(1,1),this.bgMat),this.bgMesh.position.z=-.88,this.root.add(this.bgMesh);const e=(t,i)=>new d({vertexShader:b,fragmentShader:$,transparent:!0,depthWrite:!1,side:k,blending:F,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDir:{value:i},uColor:{value:new c(t)}}});this.ringLMat=e("#FF7A28",1),this.ringLMesh=new M(new D(1.22,.044,10,64),this.ringLMat),this.ringLMesh.position.set(0,.244,-1.08),this.ringLMesh.rotation.set(.22,.12,.64),this.ringRMat=e("#28D8FF",-1),this.ringRMesh=new M(new D(1.26,.044,10,64),this.ringRMat),this.ringRMesh.position.set(0,.244,-1.32),this.ringRMesh.rotation.set(-.22,-.12,-.64),this.crownMat=new d({vertexShader:b,fragmentShader:ee,transparent:!0,depthWrite:!1,side:k,blending:F,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0}}}),this.crownMesh=new M(new X(1.34,1.34,.18,48,1,!0),this.crownMat),this.crownMesh.position.set(0,.245,-1.62),this.crownMesh.rotation.set(.18,0,.08),this.root.add(this.ringLMesh,this.ringRMesh,this.crownMesh);const a=new j(1,1,1),o=new Float32Array(h);for(let t=0;t<h;t++)this.seeds[t]=Q(t+53),o[t]=t/Math.max(1,h-1),this.sides[t]=t%2===0?0:1,this.styles[t]=t<16?0:1,this.isFgArr[t]=t>=42?1:0;a.setAttribute("aSeed",new v(this.seeds,1)),a.setAttribute("aTierRank",new v(o,1)),a.setAttribute("aIsFg",new v(this.isFgArr,1)),a.setAttribute("aSide",new v(this.sides,1)),a.setAttribute("aStyle",new v(this.styles,1)),this.voxelMat=new d({vertexShader:te,fragmentShader:ae,transparent:!0,depthWrite:!1,blending:F,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uDensityCap:{value:1},uAllowFg:{value:1},uLeftCol:{value:new c("#FF7A28")},uRightCol:{value:new c("#28D8FF")}}}),this.voxelMesh=new J(a,this.voxelMat,h),this.voxelMesh.frustumCulled=!1,this.root.add(this.voxelMesh)}setFusionPalette(e=""){const a=e.toLowerCase();let o="#FF7A28",t="#28D8FF";/帝皇龙甲|imperialdramon|绿|青/.test(a)?(o="#2CE882",t="#38BDF8"):/阿尔法|alpha|黑|紫|royal knight/.test(a)&&!/奥米加|omnimon/.test(a)&&(o="#F5B842",t="#C084FC");for(const i of[this.bgMat,this.voxelMat])i.uniforms.uLeftCol.value.set(o),i.uniforms.uRightCol.value.set(t);this.ringLMat.uniforms.uColor.value.set(o),this.ringRMat.uniforms.uColor.value.set(t)}resetSubLayers(){[this.bgMat,this.ringLMat,this.ringRMat,this.crownMat,this.voxelMat].forEach(e=>{e.uniforms.uAlpha.value=0}),this.bgMat.uniforms.uCrossFlash.value=0,this.bgMat.uniforms.uScanStr.value=0}trigger(e,a,o){this.flowPhase=o*.35,this.resetSubLayers(),this.root.visible=e>1,this.bgMat.uniforms.uOledBlack.value=e===4?.97:e===3?.88:.72,this.bgMat.uniforms.uTierScale.value=e===4?1.15:e===3?.75:.42,this.voxelMat.uniforms.uDensityCap.value=e===4?1:e===3?.68:.34,this.voxelMat.uniforms.uAllowFg.value=e===4?1:0,this.ringRMesh.visible=e>=3,this.crownMesh.visible=e===4}update(e){if(!this.root.visible)return;const a=Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend);if(a<=.004){this.resetSubLayers();return}const o=Math.min(e.dt,.05),t=e.level===4,i=t?n.clamp(e.age/.8,0,1):1,L=n.clamp(e.age/(t?.8:.24),0,1),g=n.clamp((e.age-(t?.76:.18))/.44,0,1),I=Math.pow(1-n.clamp(e.age/(t?1.25:.72),0,1),2.3)*2.2;this.flowPhase+=o*(.95+I);const G=n.clamp(a/.22,0,1),x=Math.max(2.4,e.visHalfW*2.48),A=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(x,A,1),this.bgMat.uniforms.uAspect.value=x/Math.max(.01,A),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uAlpha.value=G*(t?.97:e.level===3?.88:.72),this.bgMat.uniforms.uConverge.value=1-Math.pow(1-L,3),this.bgMat.uniforms.uScanY.value=n.lerp(-1.12,.05,i*(.86+.14*i)),this.bgMat.uniforms.uScanStr.value=t&&i<1?Math.sin(Math.pow(i,.85)*Math.PI)*1.28:0;const _=g>0&&g<1?Math.sin(g*Math.PI)*(1-g*.32):0;this.bgMat.uniforms.uCrossFlash.value=_*(t?1.32:e.level===3?.82:.46);const w=t?n.clamp((e.age-.62)/.34,0,1):1,O=.72+.28*(1-Math.pow(1-n.clamp(e.age/.36,0,1),3.6)),r=Math.min(1.06,e.visHalfW*.88/1.34)*O;this.ringLMesh.scale.set(r,r,r*.1),this.ringLMesh.rotation.z=.64+Math.sin(this.flowPhase*.32)*.1,this.ringLMat.uniforms.uFlowPhase.value=this.flowPhase,this.ringLMat.uniforms.uAlpha.value=a*(.3+.7*w)*(t?.95:e.level===3?.76:.52),this.ringRMesh.visible&&(this.ringRMesh.scale.set(r,r,r*.1),this.ringRMesh.rotation.z=-.64-Math.sin(this.flowPhase*.32)*.1,this.ringRMat.uniforms.uFlowPhase.value=this.flowPhase,this.ringRMat.uniforms.uAlpha.value=a*(.3+.7*w)*(t?.95:.74)),this.crownMesh.visible&&(this.crownMesh.scale.set(r,r,r*.12),this.crownMesh.rotation.set(.18,0,.08+Math.sin(this.flowPhase*.24)*.04),this.crownMat.uniforms.uFlowPhase.value=this.flowPhase,this.crownMat.uniforms.uAlpha.value=a*w*.9),this.voxelMat.uniforms.uFlowPhase.value=this.flowPhase,this.voxelMat.uniforms.uAlpha.value=a*(t?.96:e.level===3?.8:.56);const y=Math.max(1.02,e.visHalfW*.94);for(let u=0;u<h;u++){const l=this.seeds[u],T=this.sides[u]>.5,p=this.styles[u]<.5,C=this.isFgArr[u]>.5,S=T?-1:1,P=(this.flowPhase*(p?.18:.28+l*.14)+l*5.1)%1,U=n.lerp(-2.2,2.2,P),R=Math.sin(P*Math.PI*3+l*6.28)*(p?.22:.16)+(l-.5)*.48;let m=(U*.42*S+R*.68)*(y/1.35);Math.abs(m)<y*.56&&(m=(m>=0?1:-1)*(y*.58+l*.26));const q=U*.86+R*.26,E=C?.58:p?-.5:-.42+(l-.5)*.3,H=p?.118+l*.048:C?.048+l*.024:.036+l*.032,B=Math.floor(this.flowPhase*(1.5+l)+l*6)*(Math.PI*.5);this.dummy.position.set(m,q,E),this.dummy.rotation.set(p?B*.5:this.flowPhase*1.1,p?B:this.flowPhase*1.4*S,.62*S),this.dummy.scale.setScalar(H),this.dummy.updateMatrix(),this.voxelMesh.setMatrixAt(u,this.dummy.matrix)}this.voxelMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){[this.bgMesh,this.ringLMesh,this.ringRMesh,this.crownMesh,this.voxelMesh].forEach(e=>e.geometry.dispose()),[this.bgMat,this.ringLMat,this.ringRMat,this.crownMat,this.voxelMat].forEach(e=>e.dispose())}}export{ce as DigimonFusionVfx};
