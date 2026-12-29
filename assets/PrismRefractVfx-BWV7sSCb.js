var U=Object.defineProperty;var I=(v,e,s)=>e in v?U(v,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):v[e]=s;var u=(v,e,s)=>I(v,typeof e!="symbol"?e+"":e,s);import{j as G,P as k,d as b,D as P,aP as W,M as R,ay as F,V as C,B as q,K as S,aa as O,c as _}from"./three-CmCihHPk.js";import{dH as c}from"./index-CNfaRRBS.js";import"./BgmPlayer-B3KQUpjw.js";const V=18,h=96,E=`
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
  vec3 champagnePearl(float s) {
    vec3 warm = vec3(1.0, 0.94, 0.82);
    vec3 cool = vec3(0.76, 0.92, 1.0);
    vec3 rose = vec3(0.98, 0.90, 0.97);
    float f = fract(s);
    vec3 c = mix(warm, cool, smoothstep(0.0, 0.5, f));
    return mix(c, rose, smoothstep(0.5, 1.0, f) * 0.45);
  }
`,j=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,N=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uRayBurst, uNebulaGain, uRaySway, uAspect;
  varying vec2 vUv;
  ${E}

  void main() {
    float edgeMask = smoothstep(0.0, 0.13, vUv.x) * (1.0 - smoothstep(0.87, 1.0, vUv.x))
      * smoothstep(0.0, 0.09, vUv.y) * (1.0 - smoothstep(0.91, 1.0, vUv.y));
    if (edgeMask < 0.005) discard;

    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.68, 2.68);
    float t = uTime * 0.14;

    // Ultra-smooth low-frequency midnight mist (70% calm dark rest area)
    float mist = fbm3(vec2(p.x * 0.72 - t * 0.22, p.y * 0.68 + t * 0.18));
    float riverDist = p.x * 0.56 - p.y * 0.83 + (mist - 0.5) * 0.34;
    float nebulaSilk = exp(-ppSq(riverDist / 0.66)) * (0.42 + 0.58 * mist) * uNebulaGain;

    // Fanned Celestial Zenith God-Rays (fine optical crystal sheaf from upper-right zenith, smooth radial falloff)
    vec2 fromZenith = p - vec2(1.22, 1.62);
    float zDist = length(fromZenith) + 0.001;
    vec2 zDir = fromZenith / zDist;
    // Directionally continuous angular basis via dot products (zero atan seam!)
    float angA = dot(zDir, vec2(-0.78, -0.62));
    float angB = dot(zDir, vec2( 0.62, -0.78));
    float fanEnv = smoothstep(0.25, 0.96, angA) * (1.0 - smoothstep(0.20, 3.15, zDist));
    float r1 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 14.5 + t * 1.1 + mist * 1.2)), 4.2);
    float r2 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 27.0 - t * 0.85 + 1.7)), 6.0);
    float r3 = pow(max(0.0001, 0.5 + 0.5 * sin(angB * 9.0 + t * 0.55 - 0.9)), 3.2);
    float raySheaf = (r1 * 0.52 + r2 * 0.38 + r3 * 0.34) * fanEnv * (0.28 + uRayBurst * 0.95 + uRaySway * 0.42);

    // Subtle whispering chromatic edge tint inside the optical rays only (never fat separated stripes!)
    vec3 rayCol = mix(vec3(0.78, 0.90, 1.0), vec3(1.0, 0.94, 0.82), smoothstep(-0.35, 0.35, angB));
    rayCol = mix(rayCol, vec3(1.0, 0.99, 0.98), clamp(r2 * 0.72, 0.0, 1.0));

    // Gentle card-cradling pearl halo
    float cardGlow = exp(-dot(p * vec2(0.95, 0.72), p * vec2(0.95, 0.72)) * 1.22) * (0.45 + 0.55 * mist);

    vec3 velvet = vec3(0.016, 0.022, 0.052);
    vec3 mistCol = mix(vec3(0.09, 0.14, 0.28), champagnePearl(mist * 0.55 + p.x * 0.12) * 0.52, 0.42);
    vec3 col = mix(velvet, mistCol, clamp(nebulaSilk * 0.50 + cardGlow * 0.34, 0.0, 0.68));
    col += rayCol * raySheaf * 0.88;

    // 8-bit OLED anti-banding dither (eliminates dark gradient steps on mobile displays!)
    col += (hash21(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5) / 255.0;

    float density = clamp(0.70 + nebulaSilk * 0.14 + cardGlow * 0.10 + raySheaf * 0.20, 0.0, 0.94);
    float alpha = clamp(density * edgeMask * uAlpha * 0.92, 0.0, 0.92);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,K=`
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
    float wProf = mix(1.0, 0.18, smoothstep(0.14, 1.0, uv.x));
    vec2 finalP = pos2 + norm * ((uv.y - 0.5) * 2.0 * uWidth * wProf);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalP, 0.0, 1.0);
  }
`,Z=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uHue, uSeed, uScaleClass;
  varying vec2 vUv;
  ${E}
  void main() {
    float u = vUv.x, vSigned = (vUv.y - 0.5) * 2.0, v = abs(vSigned);
    float boundary = smoothstep(0.0, 0.09, u) * (1.0 - smoothstep(0.76, 1.0, u)) * (1.0 - smoothstep(0.58, 1.0, v));
    if (boundary < 0.004 || uAlpha < 0.008) discard;

    // Smooth continuous silk wave modulation along tail (ZERO blocky grid noise!)
    float t = uTime * 3.2 + uSeed * 6.7;
    float silkWave = 0.84 + 0.16 * sin(u * 14.0 - t) * cos(u * 6.5 + t * 0.45);
    float tailEnv = smoothstep(0.09, 0.17, u) * pow(max(0.0001, 1.0 - smoothstep(0.14, 0.96, u)), 1.35);

    // Lorentzian / Inverse-Square Optical Profile: razor-thin incandescent needle + silky gossamer halo
    float coreW = mix(0.020, 0.036, uScaleClass) * mix(1.0, 1.85, u);
    float needle = (1.0 / (1.0 + ppSq(v / coreW) * 5.2)) * tailEnv * silkWave;
    float haloW = mix(0.12, 0.22, uScaleClass) * mix(0.85, 1.45, u);
    float gossamer = (1.0 / (1.0 + ppSq(v / haloW) * 1.8)) * tailEnv * (0.42 + 0.36 * uScaleClass);

    // Subtle whisper-fine crystal dispersion tint across cross-section (silky, zero harsh split bars)
    vec3 prismCol = mix(vec3(0.72, 0.91, 1.0), vec3(1.0, 0.93, 0.78), smoothstep(-0.28, 0.28, vSigned));
    prismCol = mix(prismCol, champagnePearl(uHue + u * 0.42), 0.35);

    // Cinema Anamorphic Lens-Flare Head (pinpoint Lorentzian diamond + razor thin cross/tangent flare)
    vec2 hp = vec2((u - 0.14) * 10.5, vSigned * 1.95);
    float headCore = 1.0 / (1.0 + dot(hp, hp) * 26.0);
    float headHalo = 1.0 / (1.0 + dot(hp, hp) * 3.8);
    float anamorphic = (1.0 / (1.0 + ppSq(hp.y * 12.0) + ppSq(hp.x * 1.35))) * (0.48 + 0.68 * uScaleClass);
    float crossRay = (1.0 / (1.0 + ppSq(hp.x * 13.0) + ppSq(hp.y * 2.2))) * (0.35 + 0.55 * uScaleClass);

    vec3 col = prismCol * (gossamer * 0.95 + headHalo * 0.65 + anamorphic * 0.45);
    col += vec3(1.0, 0.99, 0.98) * (needle * 1.42 + headCore * 1.85 + anamorphic * 0.85 + crossRay * 0.75);
    float alpha = clamp((gossamer * 0.56 + needle * 1.05 + headCore * 1.55 + headHalo * 0.48 + anamorphic * 0.72 + crossRay * 0.58) * boundary * uAlpha, 0.0, 0.96);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Y=`
  attribute float aSeed, aSize, aTierRank, aIsFg;
  uniform float uTime, uAlpha, uHalfW, uDensityCap, uAllowFg;
  varying float vAlpha, vHue, vIsBokeh;
  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float cyc = fract(aSeed * 3.1 + uTime * (0.070 + fract(aSeed * 5.3) * 0.070));
    vIsBokeh = step(0.72, fract(aSeed * 13.1));
    float side = step(0.5, fract(aSeed * 6.7)) > 0.5 ? 1.0 : -1.0;
    float xFrac = aIsFg > 0.5 ? (0.82 + fract(aSeed * 4.3) * 0.16) : (0.08 + fract(aSeed * 4.3) * 0.90);
    float x = side * xFrac * uHalfW - cyc * 0.30 + sin(uTime * 0.68 + aSeed * 6.283) * 0.16;
    float y = 2.65 - cyc * 5.30, z = aIsFg > 0.5 ? 0.58 : (-0.76 - fract(aSeed * 3.9) * 0.14);
    vAlpha = sin(cyc * 3.14159) * (0.58 + 0.42 * sin(uTime * 3.1 + aSeed * 27.0)) * uAlpha * tierKeep * fgKeep * (vIsBokeh > 0.5 ? 0.54 : 0.96);
    vHue = fract(aSeed * 7.7 + uTime * 0.08);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float baseScale = vIsBokeh > 0.5 ? 350.0 : (aIsFg > 0.5 ? 270.0 : 220.0);
    gl_PointSize = clamp((aSize * baseScale) / max(-mvPos.z, 0.5), 3.2, vIsBokeh > 0.5 ? 28.0 : 18.0);
  }
`,X=`
  precision highp float; float ppSq(float x){return x*x;}
  varying float vAlpha, vHue, vIsBokeh;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float edgeFade = 1.0 - smoothstep(0.68, 1.0, r);
    vec3 tint = mix(vec3(1.0, 0.94, 0.80), vec3(0.76, 0.93, 1.0), vHue);
    if (vIsBokeh > 0.5) {
      float disc = (1.0 - smoothstep(0.42, 1.0, r)) * 0.50;
      float rim = exp(-ppSq((r - 0.74) / 0.14)) * 0.48;
      float alpha = clamp((disc + rim) * vAlpha, 0.0, 0.78);
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(mix(tint, vec3(1.0, 0.99, 0.97), clamp(rim * 0.85, 0.0, 1.0)), alpha);
    } else {
      // Lorentzian optical pinpoint + razor 4-point diamond glint
      float core = (1.0 / (1.0 + r * r * 36.0)) * edgeFade;
      float glintX = (1.0 / (1.0 + ppSq(p.y * 16.0) + ppSq(p.x * 2.1))) * edgeFade;
      float glintY = (1.0 / (1.0 + ppSq(p.x * 16.0) + ppSq(p.y * 2.1))) * edgeFade;
      float alpha = clamp((core * 1.15 + (glintX + glintY) * 0.72) * vAlpha, 0.0, 0.96);
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(mix(tint, vec3(1.0, 0.99, 1.0), clamp(core * 0.92, 0.0, 1.0)), alpha);
    }
  }
`,$=[{p0:[2.25,2.55],p1:[.35,2.35],p2:[-2.35,.55],tailLen:.62,width:.25,delay:.04,dur:1.12,period:2.85,minTier:2,isBreath:!0,scaleClass:1,zLayer:-.84},{p0:[2.3,1.8],p1:[.65,.95],p2:[-2.15,-1.35],tailLen:.48,width:.14,delay:.12,dur:.8,period:2.45,minTier:2,isBreath:!0,scaleClass:.55,zLayer:-.85},{p0:[1.55,2.85],p1:[-.25,2.1],p2:[-2.3,-.35],tailLen:.45,width:.12,delay:.18,dur:.74,period:2.65,minTier:2,isBreath:!0,scaleClass:.5,zLayer:-.86},{p0:[2.25,.95],p1:[.55,-.55],p2:[-1.95,-2.55],tailLen:.36,width:.068,delay:.22,dur:.52,period:2.1,minTier:2,isBreath:!0,scaleClass:.15,zLayer:-.87},{p0:[.95,2.85],p1:[-.85,1.55],p2:[-2.35,-1.15],tailLen:.32,width:.056,delay:.3,dur:.46,period:2.3,minTier:2,isBreath:!0,scaleClass:.1,zLayer:-.87},{p0:[2.35,-.15],p1:[.2,-1.65],p2:[-2.35,-2.55],tailLen:.58,width:.23,delay:.42,dur:1.06,period:3.15,minTier:3,isBreath:!0,scaleClass:.95,zLayer:-.84},{p0:[2.35,2.25],p1:[.95,.65],p2:[-1.45,-2.55],tailLen:.48,width:.14,delay:.48,dur:.78,period:2.75,minTier:3,isBreath:!0,scaleClass:.55,zLayer:-.85},{p0:[1.9,2.75],p1:[.1,1.45],p2:[-2.25,-.85],tailLen:.44,width:.12,delay:.56,dur:.72,period:2.95,minTier:3,isBreath:!0,scaleClass:.45,zLayer:-.86},{p0:[2.3,1.45],p1:[.8,-.15],p2:[-1.65,-2.65],tailLen:.34,width:.064,delay:.52,dur:.48,period:2.25,minTier:3,isBreath:!0,scaleClass:.15,zLayer:-.87},{p0:[1.25,2.85],p1:[-.55,1.85],p2:[-2.35,.05],tailLen:.32,width:.054,delay:.64,dur:.44,period:2.4,minTier:3,isBreath:!0,scaleClass:.1,zLayer:-.88},{p0:[2.3,.4],p1:[.35,-1.1],p2:[-2.2,-2.65],tailLen:.34,width:.06,delay:.72,dur:.48,period:2.6,minTier:3,isBreath:!1,scaleClass:.12,zLayer:-.87},{p0:[.55,2.9],p1:[-1.05,1.4],p2:[-2.35,-1.65],tailLen:.3,width:.052,delay:.8,dur:.42,period:2.5,minTier:3,isBreath:!1,scaleClass:.1,zLayer:-.88},{p0:[2.35,2.65],p1:[-.15,2.85],p2:[-2.35,1.4],tailLen:.52,width:.15,delay:.28,dur:.84,period:2.55,minTier:4,isBreath:!0,scaleClass:.62,zLayer:-.84},{p0:[-2.25,2.55],p1:[-.2,2.75],p2:[2.25,1.35],tailLen:.48,width:.13,delay:.62,dur:.82,period:3.05,minTier:4,isBreath:!0,scaleClass:.52,zLayer:-.85},{p0:[2.35,2.1],p1:[.45,1.25],p2:[-2.3,-.55],tailLen:.36,width:.07,delay:.34,dur:.54,period:1.95,minTier:4,isBreath:!0,scaleClass:.18,zLayer:-.86},{p0:[2.25,.75],p1:[.15,-.75],p2:[-2.3,-2.25],tailLen:.34,width:.062,delay:.5,dur:.48,period:2.05,minTier:4,isBreath:!0,scaleClass:.14,zLayer:-.87},{p0:[1.75,2.85],p1:[-.45,1.55],p2:[-2.35,-1.25],tailLen:.32,width:.056,delay:.7,dur:.45,period:2.15,minTier:4,isBreath:!0,scaleClass:.12,zLayer:-.87},{p0:[2.3,-.65],p1:[.45,-1.95],p2:[-2.15,-2.7],tailLen:.32,width:.058,delay:.86,dur:.46,period:2.35,minTier:4,isBreath:!0,scaleClass:.12,zLayer:-.88}];class te{constructor(){u(this,"root",new G);u(this,"skyMat");u(this,"skyMesh");u(this,"meteors",[]);u(this,"dustMat");u(this,"disposables",[]);u(this,"active",!1);this.root.visible=!1;const e=new k(1,1);this.skyMat=new b({vertexShader:j,fragmentShader:N,uniforms:{uTime:{value:0},uAlpha:{value:0},uAspect:{value:.46},uRayBurst:{value:0},uNebulaGain:{value:0},uRaySway:{value:0}},transparent:!0,blending:W,depthWrite:!1,side:P}),this.skyMesh=new R(e,this.skyMat),this.skyMesh.position.set(0,0,-.96),this.root.add(this.skyMesh),this.disposables.push(e,this.skyMat);const s=new k(1,1,24,1);this.disposables.push(s);for(let t=0;t<V;t++){const i=$[t],f=new b({vertexShader:K,fragmentShader:Z,uniforms:{uP0:{value:new C(i.p0[0],i.p0[1])},uP1:{value:new C(i.p1[0],i.p1[1])},uP2:{value:new C(i.p2[0],i.p2[1])},uHeadT:{value:-.3},uTailLen:{value:i.tailLen},uWidth:{value:i.width},uTime:{value:0},uAlpha:{value:0},uHue:{value:c(t*7.3)},uSeed:{value:t*1.9+.5},uScaleClass:{value:i.scaleClass}},transparent:!0,blending:F,depthWrite:!1,side:P}),n=new R(s,f);n.position.z=i.zLayer,n.frustumCulled=!1,n.visible=!1,this.root.add(n),this.meteors.push({...i,mesh:n,mat:f}),this.disposables.push(f)}const y=new Float32Array(h*3),l=new Float32Array(h),o=new Float32Array(h),g=new Float32Array(h),m=new Float32Array(h);for(let t=0;t<h;t++)l[t]=c(t*11.7+2.3),o[t]=.064+c(t*6.9)*.115,g[t]=t/h,m[t]=t>=Math.floor(h*.78)?1:0;const r=new q;r.setAttribute("position",new S(y,3)),r.setAttribute("aSeed",new S(l,1)),r.setAttribute("aSize",new S(o,1)),r.setAttribute("aTierRank",new S(g,1)),r.setAttribute("aIsFg",new S(m,1)),this.dustMat=new b({vertexShader:Y,fragmentShader:X,uniforms:{uTime:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uDensityCap:{value:1},uAllowFg:{value:0}},transparent:!0,blending:F,depthWrite:!1}),this.root.add(new O(r,this.dustMat)),this.disposables.push(r,this.dustMat)}resetSubLayers(){this.skyMat.uniforms.uAlpha.value=0,this.skyMat.uniforms.uRayBurst.value=0,this.skyMat.uniforms.uRaySway.value=0,this.dustMat.uniforms.uAlpha.value=0;for(const e of this.meteors)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0}trigger(e,s,y){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const s=e.breathFloor*e.breathBlend,y=Math.max(e.burstEnvelope,s*1.18);if(y<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const l=e.level>=3,o=e.level===4,g=Math.min(2.15,e.visHalfW),m=_.clamp((e.age-.04)/1.15,0,1),r=m>0&&m<1?Math.sin(m*Math.PI)*(o?1.18:l?.96:.72):0,t=l?s*(.65+.35*Math.sin(e.elapsed*.9))*(o?1.15:.9):0,i=Math.max(2.4,e.visHalfW*2.48),f=Math.max(4.4,e.visHalfH*2.48);this.skyMesh.scale.set(i,f,1),this.skyMat.uniforms.uAspect.value=i/f,this.skyMat.uniforms.uTime.value=e.elapsed,this.skyMat.uniforms.uAlpha.value=y*(o?1:l?.94:.82),this.skyMat.uniforms.uRayBurst.value=r,this.skyMat.uniforms.uRaySway.value=t,this.skyMat.uniforms.uNebulaGain.value=l?Math.max(e.burstEnvelope*.95,s*.9):e.burstEnvelope*.7;const n=g/1.55;for(let d=0;d<this.meteors.length;d++){const a=this.meteors[d];if(e.level<a.minTier){a.mesh.visible=!1;continue}const w=e.age-a.delay;if(w<0){a.mesh.visible=!1;continue}const p=l?Math.floor(w/a.period):0,M=l?w%a.period:w,x=p>=1;if(x&&!a.isBreath){a.mesh.visible=!1;continue}const A=p>0?a.dur*(.84+c(p*7.1+d*2.3)*.34):a.dur;if(M>=A){a.mesh.visible=!1;continue}const L=M/A,H=1-Math.pow(1-L,2.25),B=Math.sin(L*Math.PI)*(x?Math.min(1,s*1.48):1);if(a.mesh.visible=B>.01,!a.mesh.visible)continue;const T=p>0?(c(p*11.3+d*5.7)-.5)*.92:0,z=p>0?(c(p*13.7+d*2.9)-.5)*.72:0,D=p>0?(c(p*17.9+d*3.1)-.5)*.85:0;a.mat.uniforms.uP0.value.set(a.p0[0]*n,a.p0[1]+T+z*.45),a.mat.uniforms.uP1.value.set(a.p1[0]*n,a.p1[1]+T+D),a.mat.uniforms.uP2.value.set(a.p2[0]*n,a.p2[1]+T*.85-z*.45),a.mat.uniforms.uHeadT.value=_.lerp(-.14,1.16+a.tailLen*.58,H),a.mat.uniforms.uTime.value=e.elapsed,a.mat.uniforms.uAlpha.value=B*(o?1.08:l?.98:.88)}this.dustMat.uniforms.uTime.value=e.elapsed,this.dustMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.98,s*.92)*(o?1.02:l?.88:.72),this.dustMat.uniforms.uHalfW.value=g,this.dustMat.uniforms.uDensityCap.value=o?1:l?.72:.38,this.dustMat.uniforms.uAllowFg.value=o?1:0}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{te as PrismRefractVfx};
