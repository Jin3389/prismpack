var z=Object.defineProperty;var Y=(p,e,i)=>e in p?z(p,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):p[e]=i;var o=(p,e,i)=>Y(p,typeof e!="symbol"?e+"":e,i);import{j as N,A as j,P as k,d as A,aP as Q,M as q,D as X,ay as O,z as L,I as $}from"./three-BGhJ2h_g.js";import{dH as d}from"./index-C3A_pfaN.js";import{Y as J}from"./ygoBokehShared-COsNKtRV.js";import{R as Z}from"./revealFrame-BkctzxTw.js";import"./BgmPlayer-B3KQUpjw.js";import"./CardMesh-4h2b_O4S.js";const _=8,b=24,C=.83,ee=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,ae=`
  precision highp float;
  uniform float uPhase, uBurst, uAlpha, uTier, uAspect, uOledBlack;
  uniform float uWavePos, uWaveStr, uBreathA, uBreathB;
  varying vec2 vUv;

  float sq(float x) { return x * x; }
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.345); return fract(p.x * p.y); }

  // Returns (edgeDist, cellSeed) for an equilateral optical hex substrate
  vec2 hexSubstrate(vec2 p) {
    const vec2 s = vec2(1.0, 1.7320508);
    const vec2 h = s * 0.5;
    vec2 a = mod(p, s) - h;
    vec2 b = mod(p - h, s) - h;
    vec2 gv = dot(a, a) < dot(b, b) ? a : b;
    vec2 id = p - gv;
    vec2 q = abs(gv);
    float d = 0.5 - max(dot(q, h), q.x);
    return vec2(d, hash21(floor(id * 2.0 + 0.5)));
  }
  vec3 softShoulder(vec3 c, float k) { float m = max(c.r, max(c.g, c.b)); return c / (1.0 + m * k); }

  void main() {
    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = vec2((vUv.x - 0.5) * 2.0 * uAspect, (vUv.y - 0.5) * 2.0);
    float nx = p.x / max(0.28, uAspect);
    float t3On = smoothstep(0.32, 0.66, uTier);
    float t4On = smoothstep(0.74, 0.98, uTier);
    float bottomQuiet = smoothstep(0.05, 0.24, vUv.y);

    vec3 bgDark = mix(vec3(0.007, 0.018, 0.048), vec3(0.001, 0.004, 0.013), uOledBlack);

    // Preserve calm 70% dark core behind card art; emphasize outer perimeter circuit frame
    float frameBox = max(abs(nx) * 0.92, abs(p.y - 0.04) * 0.86);
    float perimMask = smoothstep(0.42, 0.96, frameBox) * bottomQuiet;

    // Wide-scale optical hexagonal sheen revealed ONLY where traveling energy waves sweep across
    vec2 hx = hexSubstrate(p * 5.2);
    float cellEdge = 1.0 - smoothstep(0.012, 0.052, hx.x);
    float cellFace = smoothstep(0.04, 0.24, hx.x) * (0.45 + 0.55 * sin(uPhase * 1.9 + hx.y * 28.0));

    float diagA = nx * 0.62 + p.y * 0.78;
    float diagB = -nx * 0.68 + p.y * 0.73;
    float revealA = exp(-sq((diagA - uBreathA) / 0.22));
    float revealB = exp(-sq((diagB - uBreathB) / 0.19)) * (0.40 * t3On + 0.65 * t4On);
    float bootWave = exp(-sq((frameBox - uWavePos) / 0.14)) * uWaveStr;

    float facetGain = (0.04 + revealA * 0.78 + bootWave * 1.15) * perimMask;
    float crimsonGain = (revealB * 0.58 + bootWave * 0.42 * step(0.68, hx.y)) * perimMask;

    // Restrained corner-horizon sapphire cushions grounding the outer Link highways
    float cornerGlow = exp(-sq((length(vec2(abs(nx) - 0.95, abs(p.y - 0.06) - 0.86))) / 0.58))
                     * (0.36 + 0.42 * uBurst + 0.22 * t4On) * bottomQuiet;

    vec3 royalCobalt = vec3(0.14, 0.48, 1.00);
    vec3 laserCyan = vec3(0.28, 0.94, 1.00);
    vec3 linkCrimson = vec3(1.00, 0.24, 0.44);

    vec3 col = bgDark;
    col += royalCobalt * cornerGlow * 0.44;
    col += mix(royalCobalt, laserCyan, cellEdge * 0.76) * (cellEdge * 0.72 + cellFace * 0.16) * facetGain;
    col += linkCrimson * (cellEdge * 0.62 + cellFace * 0.14) * crimsonGain;
    col = softShoulder(col, 0.48);
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 41.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float alpha = edgeFade * visRamp * uOledBlack;
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), clamp(alpha, 0.0, 0.99));
  }
`,te=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,se=`
  precision highp float;
  uniform float uPhase, uAlpha, uRelay, uCrimsonLock, uSeed;
  varying vec2 vUv;
  float sq(float x) { return x * x; }

  void main() {
    float u = vUv.x; // 0 = outer screen border, 1 = inner aura terminus near card margin
    float v = abs((vUv.y - 0.5) * 2.0);
    float endFade = smoothstep(0.0, 0.16, u) * (1.0 - smoothstep(0.90, 1.0, u));
    float crossFade = 1.0 - smoothstep(0.62, 1.0, v);
    if (endFade * crossFade < 0.004 || uAlpha < 0.005) discard;

    // Multi-lane optical bus: razor core + delicate parallel twin micro-traces
    float mainFiber = 1.0 / (1.0 + sq(v / 0.10) * 5.8);
    float sideRail = (1.0 / (1.0 + sq((v - 0.40) / 0.065) * 4.8)) * smoothstep(0.08, 0.28, u) * (1.0 - smoothstep(0.76, 0.90, u));
    float halo = 1.0 / (1.0 + sq(v / 0.50) * 2.1);

    // Directional inward-traveling optical chevron pulse wave (points toward u = 1)
    float chevCoord = u * 8.5 - v * 1.15 - uPhase * 2.6 + uSeed * 4.3;
    float chevWave = 0.44 + 0.56 * smoothstep(-0.2, 0.92, sin(chevCoord));
    float packetWave = exp(-sq((u - uRelay) / 0.13));

    // Sharp beveled arrowhead diamond ignition node at inner Link terminus
    float nodeD = abs(u - ${C}) * 7.8 + v * 1.55;
    float nodeCore = exp(-sq(nodeD / 0.44)) * (0.58 + 0.85 * uCrimsonLock);
    float nodeRing = exp(-sq((nodeD - 0.72) / 0.14)) * (0.28 + 0.55 * uCrimsonLock);

    vec3 azure = vec3(0.16, 0.54, 1.00);
    vec3 cyan = vec3(0.32, 0.96, 1.00);
    vec3 crimson = vec3(1.00, 0.25, 0.45);
    vec3 hotWhite = vec3(0.96, 0.99, 1.00);

    vec3 traceCol = mix(azure, cyan, smoothstep(0.20, 0.85, u) * 0.72 + packetWave * 0.28);
    vec3 nodeCol = mix(cyan, crimson, clamp(uCrimsonLock, 0.0, 1.0));
    vec3 activeTint = mix(traceCol, crimson, clamp(uCrimsonLock * 0.65 * smoothstep(0.45, 0.88, u), 0.0, 0.72));

    vec3 col = activeTint * (halo * 0.36 + sideRail * 0.58)
             + mix(activeTint, hotWhite, 0.62) * mainFiber * (0.76 + packetWave * 1.15)
             + mix(nodeCol, hotWhite, 0.46) * (nodeCore * 1.32 + nodeRing * 0.76);
    float m = max(col.r, max(col.g, col.b));
    col = col / (1.0 + m * 0.42);

    float busA = (halo * 0.22 + sideRail * 0.46 + mainFiber * (0.64 + packetWave * 0.62)) * chevWave * endFade;
    float alpha = clamp((busA + nodeCore * 0.92 + nodeRing * 0.44) * crossFade * uAlpha, 0.0, 0.92);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,oe=`
  attribute float aTierRank, aCrimson;
  uniform float uDensityCap, uAllowCrimson;
  varying vec2 vUv;
  varying float vKeep, vCrim;
  void main() {
    vUv = uv;
    vCrim = aCrimson * uAllowCrimson;
    vKeep = 1.0 - smoothstep(uDensityCap - 0.04, uDensityCap + 0.02, aTierRank);
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,ie=`
  precision highp float;
  uniform float uAlpha;
  varying vec2 vUv;
  varying float vKeep, vCrim;
  float sq(float x) { return x * x; }

  void main() {
    if (vKeep < 0.01 || uAlpha < 0.005) discard;
    float x = vUv.x;
    float y = (vUv.y - 0.5) * 2.0;
    float env = smoothstep(0.0, 0.62, x) * (1.0 - smoothstep(0.86, 1.0, x));
    float line = 1.0 / (1.0 + sq(y / 0.19) * 5.2);
    float tip = exp(-sq((x - 0.85) / 0.09)) * line;
    vec3 tint = mix(vec3(0.30, 0.92, 1.00), vec3(1.00, 0.30, 0.48), vCrim);
    vec3 col = tint * line * 0.92 + vec3(0.96, 0.99, 1.00) * tip * 1.25;
    float alpha = clamp((line * env * 0.58 + tip * 0.94) * uAlpha * vKeep, 0.0, 0.88);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,re=[{minTier:2,dx:-.78,dy:.86,w:.22,delay:.04,rate:.64,duty:2.8,off:0},{minTier:2,dx:.78,dy:.86,w:.22,delay:.11,rate:.57,duty:3.1,off:.9},{minTier:2,dx:.78,dy:-.78,w:.22,delay:.18,rate:.61,duty:2.9,off:1.7},{minTier:2,dx:-.78,dy:-.78,w:.22,delay:.25,rate:.53,duty:3.3,off:2.4},{minTier:3,dx:0,dy:.96,w:.24,delay:.31,rate:.68,duty:3,off:.5},{minTier:3,dx:0,dy:-.88,w:.2,delay:.37,rate:.51,duty:3.5,off:1.9},{minTier:4,dx:-.94,dy:.06,w:.21,delay:.42,rate:.66,duty:2.7,off:1.2},{minTier:4,dx:.94,dy:.06,w:.21,delay:.47,rate:.59,duty:3.2,off:2.6}];class de{constructor(){o(this,"root",new N);o(this,"frame",new Z("yugioh"));o(this,"bgMesh");o(this,"bgMat");o(this,"vectors",[]);o(this,"packetMesh");o(this,"packetMat");o(this,"packets",[]);o(this,"dummy",new j);o(this,"bokeh");o(this,"disposables",[]);o(this,"active",!1);o(this,"level",2);o(this,"flowPhase",0);this.root.visible=!1;const e=new k(1,1);this.bgMat=new A({vertexShader:ee,fragmentShader:ae,transparent:!0,depthWrite:!1,blending:Q,uniforms:{uPhase:{value:0},uBurst:{value:0},uAlpha:{value:0},uTier:{value:.5},uAspect:{value:.46},uOledBlack:{value:.93},uWavePos:{value:1.4},uWaveStr:{value:0},uBreathA:{value:-1.3},uBreathB:{value:1.3}}}),this.bgMesh=new q(e,this.bgMat),this.bgMesh.position.set(0,0,-1.18),this.bgMesh.frustumCulled=!1,this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const i=new k(1,1,20,1);this.disposables.push(i);for(let t=0;t<_;t++){const s=re[t],n=new A({vertexShader:te,fragmentShader:se,transparent:!0,depthWrite:!1,blending:O,side:X,uniforms:{uPhase:{value:0},uAlpha:{value:0},uRelay:{value:-.5},uCrimsonLock:{value:0},uSeed:{value:1.3+t*2.17}}}),u=new q(i,n);u.position.set(0,0,-.9+t%3*.04),u.frustumCulled=!1,u.visible=!1,this.root.add(u),this.vectors.push({mesh:u,mat:n,minTier:s.minTier,dx:s.dx,dy:s.dy,width:s.w,delay:s.delay,relayRate:s.rate,relayDuty:s.duty,relayOffset:s.off}),this.disposables.push(n)}const l=new k(1,.036),c=new Float32Array(b),y=new Float32Array(b);for(let t=0;t<b;t++){const s=109.1+t*5.73,n=t%_;c[t]=n<4?t/b*.65:n<6?.56+d(s+2.1)*.14:.8+d(s+2.1)*.18,y[t]=t%3===0?1:0,this.packets.push({vecIdx:n,lateral:(d(s+4.3)-.5)*.16,len:.24+d(s+7.1)*.24,speed:.72+d(s+10.7)*.42,duty:2.2+d(s+14.3)*1.8,offset:d(s+18.1)*3.4})}l.setAttribute("aTierRank",new L(c,1)),l.setAttribute("aCrimson",new L(y,1)),this.packetMat=new A({vertexShader:oe,fragmentShader:ie,transparent:!0,depthWrite:!1,blending:O,uniforms:{uDensityCap:{value:.72},uAllowCrimson:{value:.5},uAlpha:{value:0}}}),this.packetMesh=new $(l,this.packetMat,b),this.packetMesh.frustumCulled=!1,this.root.add(this.packetMesh),this.disposables.push(l,this.packetMat),this.bokeh=new J({count:72,fgCount:14,motion:"diagonal",style:"celestial",primaryColor:[.22,.66,1],secondaryColor:[.38,.96,1],coreColor:[.94,.99,1],baseSize:.102,speedScale:.84,seedOffset:211.3}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uWaveStr.value=0;for(const e of this.vectors)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.packetMat.uniforms.uAlpha.value=0,this.bokeh.reset()}trigger(e,i,l){if(this.resetSubLayers(),this.level=e,this.active=e>=2,this.root.visible=this.active,!this.active)return;this.bgMat.uniforms.uTier.value=e===4?1:e===3?.58:.16,this.bgMat.uniforms.uOledBlack.value=e===4?.99:e===3?.93:.8;const c=e===4?1:e===3?.74:.42;this.packetMat.uniforms.uDensityCap.value=c,this.packetMat.uniforms.uAllowCrimson.value=e===4?1:e===3?.55:0,this.bokeh.setTier(c,e===4?1:0)}update(e){if(!this.active)return;const i=this.level>=3,l=this.level===4,c=Math.max(2.4,e.visHalfW*2.48),y=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(c,y,1),this.flowPhase+=Math.min(e.dt,.05)*(.6+1.48*Math.exp(-e.age*1.75));const t=i?Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend)*e.easeRise:e.burstEnvelope*e.easeRise*e.nonKeeperFade;if(t<=.002&&e.age>.35){this.clear(!0);return}const s=Math.max(0,e.age-.05);let n=1.4,u=0;if(s>0&&s<.96){const r=s/.96;n=1.28-(1-Math.pow(1-r,3))*.88,u=Math.sin(r*Math.PI)*(l?1.05:i?.82:.56)}const D=-1.45+this.flowPhase*.21%1*2.9,G=1.45-(this.flowPhase*.16+.37)%1*2.9;this.bgMat.uniforms.uPhase.value=this.flowPhase,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uAlpha.value=t,this.bgMat.uniforms.uAspect.value=c/Math.max(.01,y),this.bgMat.uniforms.uWavePos.value=n,this.bgMat.uniforms.uWaveStr.value=u,this.bgMat.uniforms.uBreathA.value=D,this.bgMat.uniforms.uBreathB.value=G;const v=this.frame;for(let r=0;r<this.vectors.length;r++){const a=this.vectors[r],h=Math.min(1,Math.max(0,(e.age-a.delay)/.22)),m=this.level>=a.minTier&&h>.01;if(a.mesh.visible=m,!m)continue;v.project(e,a.mesh.position.z);const f=a.minTier===4,P=f?Math.sign(a.dx)*v.radiusX(.47):a.dx*v.radiusX(.65),T=v.centerY+(f?0:Math.sign(a.dy)*v.radiusY(a.dx?.29:.5)),B=P+a.dx*v.viewW*.36,R=T+(f?0:a.dy*v.viewH*.32),S=P-B,W=T-R,x=Math.hypot(S,W),I=1-Math.pow(1-h,3.2),M=x*I/C,F=S/Math.max(.001,x),U=W/Math.max(.001,x);a.mesh.position.x=B+F*(M*.5),a.mesh.position.y=R+U*(M*.5),a.mesh.rotation.set(0,0,Math.atan2(U,F)),a.mesh.scale.set(M,a.width,1);const w=Math.max(0,e.age-(a.delay+.14)),H=w>0&&w<.72?Math.sin(w/.72*Math.PI):0,g=(this.flowPhase*a.relayRate+a.relayOffset)%a.relayDuty,K=g<1?g:-.5,V=g>=.72&&g<1.26?Math.sin((g-.72)/.54*Math.PI)*.78:0;a.mat.uniforms.uPhase.value=this.flowPhase,a.mat.uniforms.uRelay.value=K,a.mat.uniforms.uCrimsonLock.value=Math.min(1.1,Math.max(H*1.08,V)),a.mat.uniforms.uAlpha.value=Math.min(.92,t*(l?1.46:i?1.22:.94))*h}this.packetMat.uniforms.uAlpha.value=Math.min(.88,t*(l?1.4:i?1.14:.84));for(let r=0;r<this.packets.length;r++){const a=this.packets[r],h=this.vectors[a.vecIdx],m=(this.flowPhase*a.speed+a.offset)%a.duty;if(!h.mesh.visible||m>=1){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.packetMesh.setMatrixAt(r,this.dummy.matrix);continue}const f=Math.min(a.len,h.mesh.scale.x*.6)*(.65+.45*Math.sin(m*Math.PI));this.dummy.position.set((m*C-.5)*h.mesh.scale.x-.35*f,a.lateral*(1-m),.005).applyQuaternion(h.mesh.quaternion).add(h.mesh.position),this.dummy.quaternion.copy(h.mesh.quaternion),this.dummy.scale.set(f,1,1),this.dummy.updateMatrix(),this.packetMesh.setMatrixAt(r,this.dummy.matrix)}this.packetMesh.instanceMatrix.needsUpdate=!0;const E=Math.min(1,t*(l?1.38:i?1.16:.88));this.bokeh.update(this.flowPhase,E,e.easeRise,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{de as YgoLinkVfx};
