var q=Object.defineProperty;var O=(u,e,t)=>e in u?q(u,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):u[e]=t;var r=(u,e,t)=>O(u,typeof e!="symbol"?e+"":e,t);import{j as F,P as x,d as P,D as k,aP as I,M,ay as V,V as f,c as B}from"./three-CmCihHPk.js";import{dH as h}from"./index-21zLXUkw.js";import{Y as j,c as Y}from"./ygoBokehShared-BKmS-_v4.js";import"./BgmPlayer-B3KQUpjw.js";const Z=18,z=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = ROT * p * 2.02 + vec2(4.7, 8.9); a *= 0.5; }
    return v;
  }
  vec3 softShoulder(vec3 c, float k) {
    float m = max(max(c.r, c.g), c.b);
    return c / (1.0 + m * k);
  }
  vec3 platinumIce(float s) {
    vec3 ice = vec3(0.66, 0.90, 1.0);
    vec3 silver = vec3(0.92, 0.97, 1.0);
    vec3 sapphire = vec3(0.36, 0.68, 1.0);
    float f = fract(s);
    vec3 c = mix(sapphire, ice, smoothstep(0.0, 0.55, f));
    return mix(c, silver, smoothstep(0.55, 1.0, f) * 0.72);
  }
`,$=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,K=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uAspect, uRayBurst, uNebulaGain, uRaySway, uTierNorm;
  varying vec2 vUv;
  ${z}

  void main() {
    float edgeMask = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeMask < 0.005) discard;

    vec2 p = vec2((vUv.x - 0.5) * 2.0 * uAspect, (vUv.y - 0.5) * 2.0);
    float t = uPhase * 0.16;

    // Escalating royal-sapphire OLED night rest area (70% calm dark backdrop)
    float mist = fbm3(vec2(p.x * 1.15 - t * 0.28, p.y * 0.92 + t * 0.20));
    float mist2 = fbm3(vec2(p.x * 2.10 + t * 0.18, p.y * 1.65 - t * 0.24));
    float riverDist = p.x * 0.72 - p.y * 0.62 + (mist - 0.5) * 0.30;
    float nebulaSilk = exp(-ppSq(riverDist / 0.44)) * (0.48 + 0.52 * mist) * uNebulaGain;

    // Asynchronous folded silver-blue celestial silk curtain gliding behind upper card
    float veilWave = sin(p.x * 3.8 + p.y * 2.1 - t * 1.65 + mist * 2.6) * 0.5 + 0.5;
    float veilRibbon = exp(-ppSq((riverDist + 0.08 * (mist2 - 0.5)) / 0.24)) * pow(max(0.0001, veilWave), 2.2) * uNebulaGain;

    // Portrait-calibrated Fanned Celestial Zenith God-Rays (anchored right at upper-right viewport zenith!)
    vec2 zenith = vec2(uAspect * 0.88, 1.06);
    vec2 fromZ = p - zenith;
    float zDist = length(fromZ) + 0.001;
    vec2 zDir = fromZ / zDist;
    float angA = dot(zDir, vec2(-0.62, -0.78));
    float angB = dot(zDir, vec2( 0.78, -0.62));
    float fanEnv = smoothstep(0.18, 0.94, angA) * (1.0 - smoothstep(0.10, 2.55, zDist));
    float r1 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 16.0 + t * 1.25 + mist * 1.1)), 4.0);
    float r2 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 29.0 - t * 0.92 + 1.9)), 6.2);
    float r3 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 9.5 + t * 0.62 - 0.8)), 3.0);
    float raySheaf = (r1 * 0.54 + r2 * 0.42 + r3 * 0.34) * fanEnv * (0.34 + uRayBurst * 1.05 + uRaySway * 0.56);

    // Subtle high-altitude twinkling starfield in the calm dark rest area
    vec2 stCell = floor(p * 19.0);
    vec2 stUv = fract(p * 19.0) - 0.5;
    float stSeed = hash21(stCell);
    float stOn = step(0.945, stSeed);
    float stTwinkle = 0.45 + 0.55 * sin(uPhase * (1.8 + stSeed * 3.4) + stSeed * 41.0);
    float starPt = exp(-dot(stUv, stUv) * 68.0) * stOn * stTwinkle * (0.55 + 0.45 * uTierNorm);

    // Crisp icy-cobalt card-cradling corona halo
    float cardGlow = exp(-dot(p * vec2(1.45, 0.92), p * vec2(1.45, 0.92)) * 1.18) * (0.50 + 0.50 * mist);

    vec3 velvet = mix(vec3(0.012, 0.022, 0.056), vec3(0.004, 0.010, 0.028), uTierNorm);
    vec3 mistCol = mix(vec3(0.05, 0.14, 0.34), platinumIce(mist * 0.60 + p.x * 0.18) * 0.56, 0.44);
    vec3 rayCol = mix(vec3(0.50, 0.84, 1.0), vec3(0.94, 0.98, 1.0), clamp(r2 * 0.78 + 0.18, 0.0, 1.0));

    vec3 col = mix(velvet, mistCol, clamp(nebulaSilk * 0.56 + cardGlow * 0.36, 0.0, 0.72));
    col += vec3(0.68, 0.92, 1.0) * veilRibbon * 0.44;
    col += rayCol * raySheaf * 0.96;
    col += vec3(0.86, 0.96, 1.0) * starPt * 0.95;
    col = softShoulder(col, 0.30);

    // 8-bit OLED anti-banding dither
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 19.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float baseDark = mix(0.80, 0.96, uTierNorm);
    float density = clamp(baseDark + nebulaSilk * 0.12 + raySheaf * 0.16, 0.0, 0.98);
    float alpha = clamp(density * edgeMask * visRamp, 0.0, 0.97);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Q=`
  uniform vec2 uP0, uP1, uP2;
  uniform float uHeadT, uTailLen, uWidth;
  varying vec2 vUv;
  vec2 evalBezier(float t) { float it = 1.0 - t; return it * it * uP0 + 2.0 * it * t * uP1 + t * t * uP2; }
  vec2 evalTangent(float t) { vec2 d = 2.0 * (1.0 - t) * (uP1 - uP0) + 2.0 * t * (uP2 - uP1); return normalize(d + vec2(1e-5, 0.0)); }
  void main() {
    vUv = uv;
    float s = uHeadT - (uv.x - 0.14) * uTailLen;
    vec2 pos2 = evalBezier(s);
    vec2 tang = evalTangent(clamp(s, 0.0, 1.0));
    vec2 norm = vec2(-tang.y, tang.x);
    float wProf = mix(1.0, 0.16, smoothstep(0.14, 1.0, uv.x));
    vec2 finalP = pos2 + norm * ((uv.y - 0.5) * 2.0 * uWidth * wProf);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalP, 0.0, 1.0);
  }
`,J=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uHue, uSeed, uScaleClass;
  varying vec2 vUv;
  ${z}
  void main() {
    float u = vUv.x, vSigned = (vUv.y - 0.5) * 2.0, v = abs(vSigned);
    float boundary = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.76, 1.0, u)) * (1.0 - smoothstep(0.58, 1.0, v));
    if (boundary < 0.004 || uAlpha < 0.008) discard;

    float t = uPhase * 3.4 + uSeed * 6.7;
    float silkWave = 0.85 + 0.15 * sin(u * 15.0 - t) * cos(u * 6.8 + t * 0.42);
    float tailEnv = smoothstep(0.08, 0.16, u) * pow(max(0.0001, 1.0 - smoothstep(0.14, 0.96, u)), 1.32);

    float coreW = mix(0.020, 0.036, uScaleClass) * mix(1.0, 1.80, u);
    float needle = (1.0 / (1.0 + ppSq(v / coreW) * 5.0)) * tailEnv * silkWave;
    float haloW = mix(0.13, 0.24, uScaleClass) * mix(0.85, 1.45, u);
    float gossamer = (1.0 / (1.0 + ppSq(v / haloW) * 1.75)) * tailEnv * (0.46 + 0.38 * uScaleClass);

    // Cold sapphire-platinum optical dispersion across cross-section
    vec3 iceTint = mix(vec3(0.42, 0.78, 1.0), vec3(0.88, 0.96, 1.0), smoothstep(-0.30, 0.30, vSigned));
    iceTint = mix(iceTint, platinumIce(uHue + u * 0.45), 0.40);

    vec2 hp = vec2((u - 0.14) * 10.2, vSigned * 1.90);
    float headCore = 1.0 / (1.0 + dot(hp, hp) * 24.0);
    float headHalo = 1.0 / (1.0 + dot(hp, hp) * 3.6);
    float anamorphic = (1.0 / (1.0 + ppSq(hp.y * 12.5) + ppSq(hp.x * 1.30))) * (0.54 + 0.72 * uScaleClass);
    float crossRay = (1.0 / (1.0 + ppSq(hp.x * 13.0) + ppSq(hp.y * 2.1))) * (0.40 + 0.58 * uScaleClass);

    vec3 col = iceTint * (gossamer * 1.02 + headHalo * 0.72 + anamorphic * 0.52);
    col += vec3(0.96, 0.99, 1.0) * (needle * 1.48 + headCore * 1.92 + anamorphic * 0.92 + crossRay * 0.80);
    col = softShoulder(col, 0.18);

    float alpha = clamp((gossamer * 0.58 + needle * 1.08 + headCore * 1.58 + headHalo * 0.50 + anamorphic * 0.74 + crossRay * 0.60) * boundary * uAlpha, 0.0, 0.96);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,X=[{p0:[2.2,2.55],p1:[.35,2.3],p2:[-2.3,.55],tailLen:.64,width:.26,delay:.03,dur:1.08,period:2.65,minTier:2,isBreath:!0,scaleClass:1,zLayer:-.84},{p0:[2.25,1.8],p1:[.65,.95],p2:[-2.15,-1.35],tailLen:.5,width:.15,delay:.1,dur:.78,period:2.35,minTier:2,isBreath:!0,scaleClass:.58,zLayer:-.85},{p0:[1.55,2.8],p1:[-.25,2.05],p2:[-2.25,-.35],tailLen:.46,width:.13,delay:.16,dur:.72,period:2.5,minTier:2,isBreath:!0,scaleClass:.52,zLayer:-.86},{p0:[2.2,.95],p1:[.55,-.55],p2:[-1.95,-2.5],tailLen:.38,width:.072,delay:.2,dur:.52,period:2,minTier:2,isBreath:!0,scaleClass:.18,zLayer:-.87},{p0:[.95,2.8],p1:[-.85,1.5],p2:[-2.3,-1.15],tailLen:.34,width:.06,delay:.28,dur:.46,period:2.2,minTier:2,isBreath:!0,scaleClass:.12,zLayer:-.87},{p0:[2.3,-.15],p1:[.2,-1.6],p2:[-2.3,-2.5],tailLen:.6,width:.24,delay:.38,dur:1.02,period:2.95,minTier:3,isBreath:!0,scaleClass:.95,zLayer:-.84},{p0:[2.3,2.2],p1:[.95,.65],p2:[-1.45,-2.5],tailLen:.5,width:.15,delay:.44,dur:.76,period:2.6,minTier:3,isBreath:!0,scaleClass:.56,zLayer:-.85},{p0:[1.9,2.7],p1:[.1,1.4],p2:[-2.2,-.85],tailLen:.46,width:.13,delay:.52,dur:.7,period:2.8,minTier:3,isBreath:!0,scaleClass:.48,zLayer:-.86},{p0:[2.25,1.4],p1:[.8,-.15],p2:[-1.65,-2.6],tailLen:.36,width:.068,delay:.48,dur:.48,period:2.15,minTier:3,isBreath:!0,scaleClass:.16,zLayer:-.87},{p0:[1.25,2.8],p1:[-.55,1.8],p2:[-2.3,.05],tailLen:.34,width:.058,delay:.6,dur:.44,period:2.3,minTier:3,isBreath:!0,scaleClass:.12,zLayer:-.88},{p0:[2.25,.4],p1:[.35,-1.05],p2:[-2.15,-2.6],tailLen:.36,width:.064,delay:.68,dur:.48,period:2.45,minTier:3,isBreath:!0,scaleClass:.14,zLayer:-.87},{p0:[.55,2.85],p1:[-1.05,1.35],p2:[-2.3,-1.6],tailLen:.32,width:.056,delay:.76,dur:.42,period:2.4,minTier:3,isBreath:!1,scaleClass:.1,zLayer:-.88},{p0:[2.3,2.6],p1:[-.15,2.8],p2:[-2.3,1.35],tailLen:.56,width:.17,delay:.24,dur:.82,period:2.35,minTier:4,isBreath:!0,scaleClass:.68,zLayer:-.84},{p0:[-2.2,2.5],p1:[-.2,2.7],p2:[2.2,1.3],tailLen:.52,width:.15,delay:.56,dur:.8,period:2.75,minTier:4,isBreath:!0,scaleClass:.58,zLayer:-.85},{p0:[2.3,2.05],p1:[.45,1.2],p2:[-2.25,-.55],tailLen:.38,width:.074,delay:.3,dur:.52,period:1.85,minTier:4,isBreath:!0,scaleClass:.2,zLayer:-.86},{p0:[2.2,.75],p1:[.15,-.75],p2:[-2.25,-2.2],tailLen:.36,width:.066,delay:.46,dur:.48,period:1.95,minTier:4,isBreath:!0,scaleClass:.16,zLayer:-.87},{p0:[1.7,2.8],p1:[-.45,1.5],p2:[-2.3,-1.2],tailLen:.34,width:.06,delay:.66,dur:.45,period:2.05,minTier:4,isBreath:!0,scaleClass:.14,zLayer:-.87},{p0:[2.25,-.65],p1:[.45,-1.9],p2:[-2.1,-2.65],tailLen:.34,width:.062,delay:.82,dur:.46,period:2.25,minTier:4,isBreath:!0,scaleClass:.14,zLayer:-.88}];class oe{constructor(){r(this,"root",new F);r(this,"skyMesh");r(this,"skyMat");r(this,"needles",[]);r(this,"bokeh");r(this,"disposables",[]);r(this,"active",!1);r(this,"flowPhase",0);this.root.visible=!1;const e=new x(1,1);this.skyMat=new P({vertexShader:$,fragmentShader:K,uniforms:{uPhase:{value:0},uAlpha:{value:0},uAspect:{value:.48},uRayBurst:{value:0},uNebulaGain:{value:0},uRaySway:{value:0},uTierNorm:{value:.5}},transparent:!0,blending:I,depthWrite:!1,side:k}),this.skyMesh=new M(e,this.skyMat),this.skyMesh.position.set(0,0,-.96),this.root.add(this.skyMesh),this.disposables.push(e,this.skyMat);const t=new x(1,1,24,1);this.disposables.push(t);for(let l=0;l<Z;l++){const s=X[l],i=new P({vertexShader:Q,fragmentShader:J,uniforms:{uP0:{value:new f(s.p0[0],s.p0[1])},uP1:{value:new f(s.p1[0],s.p1[1])},uP2:{value:new f(s.p2[0],s.p2[1])},uHeadT:{value:-.3},uTailLen:{value:s.tailLen},uWidth:{value:s.width},uPhase:{value:0},uAlpha:{value:0},uHue:{value:h(l*7.3)},uSeed:{value:l*1.9+.5},uScaleClass:{value:s.scaleClass}},transparent:!0,blending:V,depthWrite:!1,side:k}),n=new M(t,i);n.position.z=s.zLayer,n.frustumCulled=!1,n.visible=!1,this.root.add(n),this.needles.push({...s,mesh:n,mat:i}),this.disposables.push(i)}this.bokeh=new j({count:84,fgCount:16,motion:"celestial",style:"celestial",primaryColor:[.46,.84,1],secondaryColor:[.76,.92,1],coreColor:[.97,.99,1],baseSize:.115,speedScale:.92,seedOffset:41.7,atlas:Y()}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.skyMat.uniforms.uAlpha.value=0,this.skyMat.uniforms.uRayBurst.value=0,this.skyMat.uniforms.uRaySway.value=0,this.bokeh.reset();for(const e of this.needles)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0}trigger(e,t,l){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,l=Math.max(e.burstEnvelope,t*1.24);if(l<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const s=e.level>=3,i=e.level===4,n=i?1:s?.55:0,A=Math.min(e.dt,.05),E=1+1.15*Math.exp(-e.age*1.45);this.flowPhase+=A*E;const y=Math.max(2.4,e.visHalfW*2.48),b=Math.max(4.4,e.visHalfH*2.48);this.skyMesh.scale.set(y,b,1);const v=B.clamp((e.age-.03)/1.18,0,1),R=v>0&&v<1?Math.sin(v*Math.PI)*(i?1.24:s?.98:.72):0,D=s?t*(.72+.28*Math.sin(this.flowPhase*.85))*(i?1.28:.96):0;this.skyMat.uniforms.uPhase.value=this.flowPhase,this.skyMat.uniforms.uAlpha.value=l*(i?1:s?.95:.84),this.skyMat.uniforms.uAspect.value=y/b,this.skyMat.uniforms.uRayBurst.value=R,this.skyMat.uniforms.uRaySway.value=D,this.skyMat.uniforms.uNebulaGain.value=s?Math.max(e.burstEnvelope*1.02,t*1.12):e.burstEnvelope*.72,this.skyMat.uniforms.uTierNorm.value=n;const d=Math.min(2.15,e.visHalfW)/1.52;for(let p=0;p<this.needles.length;p++){const a=this.needles[p];if(e.level<a.minTier){a.mesh.visible=!1;continue}const c=e.age-a.delay;if(c<0){a.mesh.visible=!1;continue}const o=s?Math.floor(c/a.period):0,g=s?c%a.period:c,S=o>=1;if(S&&!a.isBreath){a.mesh.visible=!1;continue}const w=o>0?a.dur*(.84+h(o*7.1+p*2.3)*.34):a.dur;if(g>=w){a.mesh.visible=!1;continue}const L=g/w,_=1-Math.pow(1-L,2.25),C=Math.sin(L*Math.PI)*(S?Math.min(1,t*1.85):1);if(a.mesh.visible=C>.01,!a.mesh.visible)continue;const m=o>0?(h(o*11.3+p*5.7)-.5)*.88:0,T=o>0?(h(o*13.7+p*2.9)-.5)*.68:0,G=o>0?(h(o*17.9+p*3.1)-.5)*.82:0;a.mat.uniforms.uP0.value.set(a.p0[0]*d,a.p0[1]+m+T*.45),a.mat.uniforms.uP1.value.set(a.p1[0]*d,a.p1[1]+m+G),a.mat.uniforms.uP2.value.set(a.p2[0]*d,a.p2[1]+m*.85-T*.45),a.mat.uniforms.uHeadT.value=B.lerp(-.14,1.16+a.tailLen*.58,_),a.mat.uniforms.uPhase.value=this.flowPhase,a.mat.uniforms.uAlpha.value=C*(i?1.14:s?1.02:.88)}const U=i?1:s?.72:.38,H=i?1:0;this.bokeh.setTier(U,H);const W=Math.max(e.burstEnvelope*.96,t*1.16)*(i?1.02:s?.86:.7),N=Math.min(1,e.age/.32);this.bokeh.update(this.flowPhase,W,N,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{oe as VortexDragonVfx};
