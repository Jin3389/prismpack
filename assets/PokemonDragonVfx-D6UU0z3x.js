var U=Object.defineProperty;var W=(c,e,a)=>e in c?U(c,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):c[e]=a;var o=(c,e,a)=>W(c,typeof e!="symbol"?e+"":e,a);import{j as z,H as q,C as n,P as D,E as P,d as H,D as I,ay as C,I as O,aa as L,c as E,aP as K}from"./three-CmCihHPk.js";import{dH as u}from"./index-DX_MRV87.js";import{c as N,G as V,a as Y,s as J,b as j,U as X,d as $}from"./vfxGlslShared-Beo-2bXs.js";import"./BgmPlayer-B3KQUpjw.js";const p=20,Q=104,Z=16;function T(c){const e=c.toLowerCase();return/rayquaza|裂空座/.test(e)?{bg:[.006,.015,.014],cloud:[.08,.24,.2],primary:[.96,.78,.3],accent:[.2,.86,.6],core:[1,.97,.86]}:/giratina|hydreigon|roaring moon|dragapult|guzzlord|eternatus|骑拉帝纳|三首恶龙|多龙|轰鸣月|无极汰那/.test(e)?{bg:[.014,.006,.02],cloud:[.24,.11,.34],primary:[.92,.7,.28],accent:[.76,.26,.62],core:[1,.94,.86]}:/dialga|zekrom|kyurem|latios|baxcalibur|duraludon|archaludon|kingdra|帝牙卢卡|捷克罗姆|酋雷姆|拉帝欧斯|戟脊龙|铝钢龙|刺龙王/.test(e)?{bg:[.005,.011,.024],cloud:[.12,.24,.44],primary:[.46,.78,1],accent:[.84,.9,.98],core:[.97,.99,1]}:/reshiram|charizard|koraidon|latias|turtonator|druddigon|gouging fire|莱希拉姆|喷火龙|故勒顿|拉帝亚斯|爆焰龟兽|破空焰/.test(e)?{bg:[.02,.007,.005],cloud:[.34,.14,.08],primary:[.98,.66,.24],accent:[.94,.32,.16],core:[1,.95,.82]}:/miraidon|palkia|goomy|sliggoo|goodra|密勒顿|帕路奇亚|黏美龙/.test(e)?{bg:[.012,.008,.024],cloud:[.22,.16,.4],primary:[.96,.82,.52],accent:[.68,.46,.96],core:[1,.96,.9]}:{bg:[.009,.011,.022],cloud:[.18,.22,.38],primary:[.95,.74,.3],accent:[.86,.44,.2],core:[1,.96,.85]}}const ee=`
  precision highp float;
  uniform float uFlowPhase, uEnv, uOledBlack, uAspect, uTier, uSurge;
  uniform vec3 uBg, uCloud, uPrimary, uAccent, uCore;
  varying vec2 vUv;

  ${$}

  void main() {
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35), p.y);
    float r = length(pa * vec2(1.15, 0.86));
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    // Oblique upper-right to lower-left atmospheric storm shear
    vec2 wind = vec2(-0.58, -0.44) * uFlowPhase * 0.24;
    vec2 q = vec2(
      fbm4(pa * 2.15 + wind),
      fbm4(pa * 2.15 - wind * 0.72 + vec2(4.2, 2.7))
    );
    float bank = fbm4(pa * 2.45 + q * 1.48 + wind * 0.85);
    float ridge = 1.0 - abs(bank * 2.0 - 1.0);
    float backlitEdge = pow(max(0.0001, ridge), 3.4);

    // Parted calm dark storm-eye center so card art dominates cleanly
    float perimeter = smoothstep(0.24, 0.78, r);
    float upperBank = smoothstep(-0.15, 0.72, p.y - p.x * 0.26);
    float lowerBank = smoothstep(-0.22, 0.76, -p.y + p.x * 0.24);

    // Asynchronous rolling dragon-plasma cloud ionization pulses
    float pulseA = 0.42 + 0.58 * sin(uFlowPhase * 1.15 + q.x * 3.8);
    float pulseB = 0.42 + 0.58 * sin(uFlowPhase * 0.88 + 2.4 + q.y * 4.2);
    float corridor = exp(-sq((p.x * 0.64 - p.y * 0.52) / 0.62)) * perimeter;

    vec3 deepBg = mix(uBg, uBg * 0.26, uOledBlack);
    float tierGain = mix(0.68, 1.14, uTier);
    vec3 col = deepBg;

    // Billowing outer thunderhead mass (matte atmospheric cloud layering)
    col += uCloud * smoothstep(0.28, 0.82, bank) * (0.28 + 0.62 * perimeter) * tierGain;
    // Internal plasma backlighting peeking through thunderhead seams
    col += uAccent * backlitEdge * lowerBank * (0.34 + 0.36 * pulseB + uSurge * 0.28) * perimeter * tierGain;
    col += uPrimary * backlitEdge * upperBank * (0.38 + 0.44 * pulseA + uSurge * 0.36) * (0.35 + 0.65 * perimeter) * tierGain;
    col += mix(uPrimary, uCore, 0.58) * pow(max(0.0001, ridge), 6.2) * corridor * (0.40 + 0.48 * pulseA) * uTier;

    // Subtle upper-right zenith break radiating warm draconic thermal glow
    float zenith = exp(-dot(pa - vec2(0.32, 0.68), pa - vec2(0.32, 0.68)) * 3.4);
    col += mix(uPrimary, uCore, 0.38) * zenith * (0.20 + 0.26 * (1.0 - bank) + uSurge * 0.32) * tierGain;

    col = softShoulder(col * (0.58 + 0.54 * uEnv), 0.54);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.86, 0.99, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,ae=`
  attribute float aAlpha;
  attribute float aSeed;
  attribute float aScale;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vSeed;
  varying float vScale;

  void main() {
    vUv = uv;
    vAlpha = aAlpha;
    vSeed = aSeed;
    vScale = aScale;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,te=`
  precision highp float;
  uniform float uFlowPhase;
  uniform vec3 uPrimary;
  uniform vec3 uAccent;
  uniform vec3 uCore;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vSeed;
  varying float vScale;

  ${V}

  void main() {
    if (vAlpha < 0.008) discard;
    // x = 0 tail tip -> x = 1 meteor head; y = 0.5 center axis
    float s = vUv.x;
    float v = (vUv.y - 0.5) * 2.0;

    float turb1 = noise(vec2(s * 7.5 - uFlowPhase * 4.2 + vSeed * 19.0, v * 3.4 + vSeed * 7.3));
    float turb2 = noise(vec2(s * 15.0 - uFlowPhase * 6.8 + vSeed * 5.1, v * 6.2));
    float turb = turb1 * 0.65 + turb2 * 0.35;

    // Slight organic plume expansion behind the diving head
    float wakeWidth = mix(0.68, 0.24, pow(max(0.0001, s), 0.72));
    float vWarp = v + (turb1 - 0.5) * 0.42 * (1.0 - s);
    float smokeBody = exp(-sq(vWarp / max(wakeWidth, 0.08))) * smoothstep(0.0, 0.52, s) * (1.0 - smoothstep(0.90, 1.0, s));
    float smokeKnots = smokeBody * (0.42 + 0.92 * turb);
    float innerJet = exp(-sq(vWarp / max(wakeWidth * 0.34, 0.04))) * pow(max(0.0001, s), 1.65) * (1.0 - smoothstep(0.93, 1.0, s));

    // Teardrop ablating meteor head centered around x = 0.87
    vec2 hp = vec2((s - 0.87) * 7.2, v * 2.8);
    float headCore = exp(-dot(hp, hp) * 1.9);
    float headHalo = exp(-dot(hp, hp) * 0.52);

    vec3 col = uAccent * smokeKnots * 0.72;
    col += uPrimary * (innerJet * 0.96 + headHalo * 0.88);
    col += uCore * (headCore * 1.35 + innerJet * smoothstep(0.55, 0.92, s) * 0.62);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.48);

    float edgeY = 1.0 - smoothstep(0.76, 1.0, abs(v));
    float alpha = clamp((smokeKnots * 0.48 + innerJet * 0.78 + headHalo * 0.70 + headCore) * edgeY * vAlpha * (0.76 + 0.24 * vScale), 0.0, 0.96);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,oe=`
  attribute float aSeed, aSize, aTierRank, aIsFg;
  uniform float uFlowPhase, uAlpha, uHalfW, uHalfH, uDensityCap, uAllowFg, uDpr;
  varying float vAlpha, vHot;

  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float keep = tierKeep * fgKeep;

    float cyc = fract(aSeed * 3.7 + uFlowPhase * (0.12 + fract(aSeed * 6.1) * 0.14));
    float lane = (fract(aSeed * 9.3) - 0.5) * 2.4;
    float side = lane >= 0.0 ? 1.0 : -1.0;
    float xStart = aIsFg > 0.5 ? side * (0.86 + fract(aSeed * 4.7) * 0.14) * uHalfW : (lane * uHalfW + uHalfW * 0.55);
    float yStart = uHalfH * (0.52 + fract(aSeed * 7.9) * 0.68);
    float driftX = aIsFg > 0.5 ? -cyc * uHalfW * 0.24 : -cyc * uHalfW * 1.48;
    float driftY = -cyc * uHalfH * 1.95;
    float flutter = sin(cyc * 9.4 + aSeed * 21.0) * 0.09;

    float x = xStart + driftX + flutter;
    float y = yStart + driftY - flutter * 0.6;
    float z = aIsFg > 0.5 ? 0.58 : (-0.79 - fract(aSeed * 5.3) * 0.16);

    float env = sin(cyc * 3.14159265);
    float flicker = 0.45 + 0.55 * sin(uFlowPhase * (4.6 + fract(aSeed * 12.1) * 4.4) + aSeed * 33.0);
    vAlpha = env * flicker * uAlpha * keep * (aIsFg > 0.5 ? 0.88 : 0.94);
    vHot = fract(aSeed * 8.9);

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float px = aSize * (aIsFg > 0.5 ? 160.0 : 128.0) * uDpr;
    gl_PointSize = keep > 0.01 ? clamp(px / max(-mvPos.z, 0.5), 2.0, 20.0) : 0.0;
  }
`,se=`
  precision highp float;
  uniform vec3 uPrimary;
  uniform vec3 uAccent;
  uniform vec3 uCore;
  varying float vAlpha;
  varying float vHot;

  float sq(float x) { return x * x; }

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    // Slight diagonal elongation aligned with storm draft
    vec2 q = vec2(p.x * 0.68 + p.y * 0.73, -p.x * 0.73 + p.y * 0.68);
    float cinder = exp(-(sq(q.x * 1.15) + sq(q.y * 2.45)) * 3.6);
    float core = exp(-dot(p, p) * 14.0);
    vec3 tint = mix(uAccent, uPrimary, vHot);
    vec3 col = mix(tint, uCore, clamp(core * 0.85, 0.0, 1.0));
    float alpha = clamp((cinder * 0.82 + core * 0.60) * vAlpha, 0.0, 0.95);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class ce{constructor(){o(this,"root",new z);o(this,"bgMesh");o(this,"bgMat");o(this,"meteorMesh");o(this,"meteorMat");o(this,"meteorAlphas");o(this,"meteors",[]);o(this,"emberMat");o(this,"dummy",new q);o(this,"disposables",[]);o(this,"active",!1);o(this,"level",2);o(this,"flowPhase",0);this.root.visible=!1;const e=T(""),a=N(this.root,this.disposables,ee,{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.84},uAspect:{value:.46},uTier:{value:0},uSurge:{value:0},uBg:{value:new n(...e.bg)},uCloud:{value:new n(...e.cloud)},uPrimary:{value:new n(...e.primary)},uAccent:{value:new n(...e.accent)},uCore:{value:new n(...e.core)}},-.98,K,X);this.bgMesh=a.mesh,this.bgMat=a.mat;const s=new D(1,1);this.meteorAlphas=new Float32Array(p);const g=new Float32Array(p),y=new Float32Array(p);for(let t=0;t<p;t++){const r=t*13.7+1.9,b=t%3,d=t<4,v=t>=4&&t<11,w=d?1:v?.62:.34,A=t<8?2:t<14?3:4,i=t%2===0?.44+u(r+2.1)*.78:-.28+u(r+2.1)*.66;this.meteors.push({cluster:b,offset:b*.56+u(r+4.3)*.28,period:2.35+u(r+6.7)*.95,laneX:i,startY:.66+u(r+8.9)*.58,length:d?1.42+u(r+1.1)*.42:v?.96+u(r+1.1)*.32:.58+u(r+1.1)*.26,width:d?.3:v?.2:.125,scaleClass:w,minTier:A,angleJitter:(u(r+10.3)-.5)*.14,z:-.9+t%5*.022}),g[t]=u(r),y[t]=w}s.setAttribute("aAlpha",new P(this.meteorAlphas,1)),s.setAttribute("aSeed",new P(g,1)),s.setAttribute("aScale",new P(y,1)),this.meteorMat=new H({vertexShader:ae,fragmentShader:te,transparent:!0,blending:C,depthWrite:!1,side:I,uniforms:{uFlowPhase:{value:0},uPrimary:{value:new n(...e.primary)},uAccent:{value:new n(...e.accent)},uCore:{value:new n(...e.core)}}}),this.meteorMesh=new O(s,this.meteorMat,p),this.meteorMesh.frustumCulled=!1,this.root.add(this.meteorMesh),this.disposables.push(s,this.meteorMat);const h=Y(Q,Z,15.7,3.3,5.9,.14,.13,10.7,.07,.12);this.emberMat=new H({vertexShader:oe,fragmentShader:se,transparent:!0,blending:C,depthWrite:!1,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uAllowFg:{value:0},uDpr:{value:1},uPrimary:{value:new n(...e.primary)},uAccent:{value:new n(...e.accent)},uCore:{value:new n(...e.core)}}}),this.root.add(new L(h,this.emberMat)),this.disposables.push(h,this.emberMat)}setPaletteFromHint(e){const a=T(e);this.bgMat.uniforms.uBg.value.setRGB(...a.bg),this.bgMat.uniforms.uCloud.value.setRGB(...a.cloud);for(const s of[this.bgMat,this.meteorMat,this.emberMat])s.uniforms.uPrimary.value.setRGB(...a.primary),s.uniforms.uAccent.value.setRGB(...a.accent),s.uniforms.uCore.value.setRGB(...a.core)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uSurge.value=0,this.emberMat.uniforms.uAlpha.value=0,this.meteorAlphas.fill(0),this.meteorMesh.geometry.getAttribute("aAlpha").needsUpdate=!0}trigger(e,a,s){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const a=e.breathFloor*e.breathBlend,s=Math.max(e.burstEnvelope,a*1.16);if(s<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const g=Math.min(Math.max(e.dt,0),.05),y=E.lerp(2.15,.84,e.breathBlend);this.flowPhase+=g*y;const h=this.level===4,t=this.level>=3,r=h?1:t?.56:.16,b=h?.96:t?.88:.78,d=E.clamp(e.age/.72,0,1),v=Math.sin(d*Math.PI)*(1-d*.4);J(this.bgMesh,this.bgMat,e),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=s,this.bgMat.uniforms.uOledBlack.value=b,this.bgMat.uniforms.uTier.value=r,this.bgMat.uniforms.uSurge.value=v;const w=-2.26,A=Math.max(e.burstEnvelope,a*.94);for(let i=0;i<p;i++){const l=this.meteors[i],m=h&&i===14,x=m?e.age-.52:this.flowPhase-l.offset;if(this.level<l.minTier||x<0){this.meteorAlphas[i]=0,this.dummy.scale.set(.001,.001,1),this.dummy.updateMatrix(),this.meteorMesh.setMatrixAt(i,this.dummy.matrix);continue}const k=m?x*.53:x%l.period/l.period,F=.46;if(k>F){this.meteorAlphas[i]=0,this.dummy.scale.set(.001,.001,1),this.dummy.updateMatrix(),this.meteorMesh.setMatrixAt(i,this.dummy.matrix);continue}const f=k/F,M=f*f*(2.2-1.2*f),S=m?-1.88:w+l.angleJitter,B=(e.visHalfW*1.45+e.visHalfH*1.55)*(.78+.3*l.scaleClass),_=m?e.visHalfW*(1.26-1.32*M):l.laneX*e.visHalfW+Math.cos(S)*B*M,G=m?e.visHalfH*(1.12-2.2*M):l.startY*e.visHalfH+Math.sin(S)*B*M;this.dummy.position.set(_,G,l.z),this.dummy.rotation.set(0,0,S),this.dummy.scale.set(m?1.72:l.length*(.76+.38*f),m?.2:l.width,1),this.dummy.updateMatrix(),this.meteorMesh.setMatrixAt(i,this.dummy.matrix);const R=Math.sin(f*Math.PI);this.meteorAlphas[i]=R*A*(h?.96:t?.84:.72)}this.meteorMesh.instanceMatrix.needsUpdate=!0,this.meteorMesh.geometry.getAttribute("aAlpha").needsUpdate=!0,this.meteorMat.uniforms.uFlowPhase.value=this.flowPhase,j(this.emberMat,this.flowPhase,Math.max(e.burstEnvelope*.95,a*.88),e,1.05,h,t,.4)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{ce as PokemonDragonVfx};
