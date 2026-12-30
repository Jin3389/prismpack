var U=Object.defineProperty;var _=(l,e,a)=>e in l?U(l,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):l[e]=a;var o=(l,e,a)=>_(l,typeof e!="symbol"?e+"":e,a);import{A as W}from"./fields-CgeMxL5l.js";import{j as E,P as x,d,D as k,aP as z,M as y,ay as P,B as I,J as g,aa as L,c as h}from"./three-Dt-ddIHR.js";import{dH as T}from"./index-CmYpL1P1.js";import"./BgmPlayer-B3KQUpjw.js";const v=78,C=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.04 + vec2(4.9, 8.7); a *= 0.5; }
    return v;
  }
`,w=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,D=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uAspect, uGather, uImpactSnap, uTearProg, uTearStr, uKiGain, uSurgeStr, uSurgeSide;
  varying vec2 vUv;
  ${C}
  ${W}

  void main() {
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.72, 2.72);
    float edgeMask = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x))
      * smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
    if (edgeMask < 0.005) discard;

    float r = length(p * vec2(1.08, 0.86)), t = uTime * 0.62;
    vec2 dir = p / max(r, 0.03);
    // Diagonal 36-deg punch vector breaks geometric circular symmetry completely
    vec2 punchAxis = normalize(vec2(0.81, 0.59));
    vec2 perpAxis = vec2(-punchAxis.y, punchAxis.x);
    float alongPunch = dot(p, punchAxis);
    float acrossPunch = dot(p, perpAxis);
    float axisAlign = abs(dot(dir, punchAxis));

    // Heated Martial Arena Clouds (rich crimson-terracotta atmosphere filling flanks, top & horizon)
    vec2 heatUv = vec2(p.x * 1.45, p.y * 1.15 - t * 0.42);
    float c1 = fbm(heatUv * 1.55 + vec2(t * 0.12, -t * 0.28));
    float c2 = fbm(heatUv * 3.10 + c1 * 1.35 + vec2(-t * 0.15, -t * 0.52));
    float arenaClouds = smoothstep(0.18, 0.86, c1 * 0.52 + c2 * 0.48);
    float horizonGlow = (1.0 - smoothstep(-1.15, 0.85, p.y)) * (0.55 + 0.45 * c2);

    // Living Rising Martial Ki Currents (high-contrast burnt-copper & amber-gold heat ribbons)
    vec2 kp = vec2(p.x * 2.45, p.y * 1.25 - t * 1.75);
    vec2 kq = vec2(fbm(kp + vec2(0.0, -t * 0.78)), fbm(kp + vec2(3.7, -t * 1.02)));
    float kiFlow = fbm(kp * 1.50 + 1.75 * kq);
    float kiRibbons = smoothstep(0.46, 0.84, kiFlow) * (1.0 - smoothstep(0.78, 0.96, kiFlow));
    float flankEnv = smoothstep(0.16, 0.42, abs(p.x)) * (1.0 - smoothstep(0.76, 1.14, abs(p.x)));
    float kiMask = (arenaClouds * 0.48 + kiRibbons * (flankEnv * 1.35 + 0.42)) * uKiGain;

    // Beat 1 (0..0.14s): Violent anticipation suction & edge-darkening tension
    float gatherDark = sin(uGather * 3.14159) * 0.52;
    float suctionLines = pow(max(0.0001, smoothstep(0.50, 0.92, fbm(dir * 11.0 + vec2(uGather * 4.5, -uGather * 3.2)))), 2.2);
    float gatherFlash = suctionLines * smoothstep(0.18, 0.95, r) * sin(uGather * 3.14159) * 0.85;

    // Beat 2 (0.14..0.28s): High-Contrast Anime Hit-Frame Snap (hard-edged variable-width speed-lines!)
    float rayCoarse = pow(max(0.0001, smoothstep(0.44, 0.82, fbm(dir * 7.5 + vec2(2.1, -1.8)))), 1.9);
    float rayRazor = pow(max(0.0001, smoothstep(0.56, 0.88, fbm(dir * 19.5 - vec2(3.3, 1.4)))), 2.6);
    float speedLines = (rayCoarse * 0.82 + rayRazor * 1.12) * smoothstep(0.12, 0.78, r) * (0.55 + 0.75 * axisAlign);
    float hitCore = (exp(-ppSq(acrossPunch / 0.24)) * exp(-ppSq(alongPunch / 1.35)) * 1.35 + speedLines * 1.15) * uImpactSnap;

    // Beat 3 (0.15..0.92s): Broken, Asymmetric, Jagged-Torn Air-Shock (ZERO smooth concentric circle!)
    vec2 pressure=airTear(dir,r,axisAlign,uTearProg,uTearStr,c2);
    float tearFront=pressure.x, tearWake=pressure.y;
    float tearRays = speedLines * uTearStr * 0.68;

    // Breath-Mode Concrete Residual Anchor: Crisp asymmetric flank wind-pressure micro-surge (zero radar ring!)
    float sideMask = smoothstep(-0.15, 0.55, p.x * uSurgeSide);
    float surgeLine = exp(-ppSq((acrossPunch - uSurgeSide * 0.36 + (c2 - 0.5) * 0.16) / 0.085)) * sideMask;
    float surgeFlash = (surgeLine * 1.10 + rayRazor * sideMask * smoothstep(0.24, 0.95, r) * 0.72) * uSurgeStr;

    // Bold Martial Arts Palette: Deep Crimson-Terracotta -> Burnt Copper -> Martial Amber -> Crisp White Impact
    vec3 deepCrimson = vec3(0.12, 0.028, 0.022);
    vec3 terracotta = vec3(0.46, 0.11, 0.042);
    vec3 burntCopper = vec3(0.92, 0.32, 0.07);
    vec3 martialGold = vec3(1.0, 0.76, 0.24);
    vec3 impactWhite = vec3(1.0, 0.96, 0.88);

    vec3 col = mix(deepCrimson, terracotta, clamp(arenaClouds * 0.78 + horizonGlow * 0.45, 0.0, 1.0));
    col *= (1.0 - gatherDark);
    col += mix(burntCopper, martialGold, clamp(kiRibbons * 1.35, 0.0, 1.0)) * kiMask * 0.96;
    col += mix(burntCopper, martialGold, 0.58) * (tearWake * 1.05 + tearRays * 0.92 + gatherFlash * 0.85);
    col += mix(martialGold, impactWhite, 0.76) * (tearFront * 1.38 + surgeFlash * 1.15);
    col += mix(martialGold, impactWhite, clamp(hitCore * 0.82, 0.0, 1.0)) * hitCore * 1.45;

    float density = clamp(0.64 + arenaClouds * 0.24 + kiMask * 0.52 + tearFront * 0.88 + tearWake * 0.55 + hitCore * 0.96 + surgeFlash * 0.72, 0.0, 0.96);
    float alpha = clamp(density * edgeMask * uAlpha * 0.94, 0.0, 0.95);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,K=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uAlpha, uProg, uTime, uBoost;
  varying vec2 vUv;
  ${C}
  void main() {
    float qEdge = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x))
      * smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.88, 1.0, vUv.y));
    if (qEdge < 0.006 || uAlpha < 0.008) discard;
    vec2 p = (vUv - 0.5) * 2.36;
    // Rotate into 36-deg punch strike frame
    vec2 q = vec2(p.x * 0.81 + p.y * 0.59, -p.x * 0.59 + p.y * 0.81);
    float r = length(p);
    vec2 dir = p / max(r, 0.04);

    // Explosive jagged air-wedges tearing forward & backward along the punch strike axis
    float jag = (fbm(vec2(q.y * 9.5, q.x * 2.2 - uProg * 4.5)) - 0.5) * 0.34;
    float frontPos = mix(0.18, 1.12, uProg);
    float wedgeA = exp(-ppSq((abs(q.x) - frontPos + abs(q.y) * 0.42 + jag) / 0.055)) * (1.0 - smoothstep(0.25, 1.08, abs(q.y)));
    float streakCore = exp(-ppSq((q.y + jag * 0.45) / (0.042 + 0.06 * (1.0 - uProg)))) * smoothstep(0.10, 0.38, abs(q.x)) * (1.0 - smoothstep(frontPos + 0.12, frontPos + 0.48, abs(q.x)));
    float radialShards = pow(max(0.0001, smoothstep(0.58, 0.90, fbm(dir * 14.0 + vec2(uTime * 0.5, -uProg * 3.0)))), 2.4) * smoothstep(0.20, 0.86, r) * (1.0 - smoothstep(0.88, 1.18, r));

    float shape = (wedgeA * 1.25 + streakCore * 1.15 + radialShards * 0.85 * uBoost);
    vec3 col = mix(vec3(0.98, 0.44, 0.10), vec3(1.0, 0.97, 0.88), clamp(shape * 0.82, 0.0, 1.0));
    float alpha = clamp(shape * qEdge * uAlpha, 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,j=`
  attribute float aSeed, aSize;
  uniform float uTime, uAlpha, uHalfW, uSpeed;
  varying float vAlpha, vHot;
  void main() {
    float cyc = fract(aSeed * 3.1 + uTime * (0.20 + fract(aSeed * 5.7) * 0.20) * uSpeed);
    float side = step(0.5, fract(aSeed * 8.3)) > 0.5 ? 1.0 : -1.0;
    float isFg = step(0.76, fract(aSeed * 9.7));
    float xFrac = isFg > 0.5 ? (0.82 + fract(aSeed * 6.9) * 0.16) : (0.10 + fract(aSeed * 6.9) * 0.86);
    float x = side * xFrac * uHalfW + sin(uTime * 1.4 + aSeed * 6.283) * 0.11;
    float y = -2.65 + cyc * 5.45, z = isFg > 0.5 ? 0.58 : (-0.76 - fract(aSeed * 4.3) * 0.14);
    vHot = fract(aSeed * 11.3);
    vAlpha = sin(cyc * 3.14159) * (0.68 + 0.32 * sin(uTime * 3.6 + aSeed * 21.0)) * uAlpha * (isFg > 0.5 ? 0.90 : 1.0);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * (isFg > 0.5 ? 265.0 : 225.0)) / max(-mvPos.z, 0.5), 3.0, 17.0);
  }
`,V=`
  precision highp float;
  varying float vAlpha, vHot;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float streak = exp(-dot(p * vec2(2.45, 0.68), p * vec2(2.45, 0.68)) * 4.4);
    float alpha = clamp(streak * vAlpha, 0.0, 0.96);
    if (alpha < 0.01) discard;
    vec3 col = mix(mix(vec3(0.98, 0.38, 0.08), vec3(1.0, 0.82, 0.28), vHot), vec3(1.0, 0.97, 0.88), clamp(streak * 0.78, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
  }
`;class Z{constructor(){o(this,"root",new E);o(this,"bgMat");o(this,"shredMesh");o(this,"bgMesh");o(this,"shredMat");o(this,"sparkMat");o(this,"disposables",[]);o(this,"active",!1);this.root.visible=!1;const e=new x(1,1);this.bgMat=new d({vertexShader:w,fragmentShader:D,uniforms:{uTime:{value:0},uAlpha:{value:0},uAspect:{value:.46},uGather:{value:0},uImpactSnap:{value:0},uTearProg:{value:0},uTearStr:{value:0},uKiGain:{value:0},uSurgeStr:{value:0},uSurgeSide:{value:1}},transparent:!0,blending:z,depthWrite:!1,side:k}),this.bgMesh=new y(e,this.bgMat),this.bgMesh.position.set(0,0,-.96),this.root.add(this.bgMesh),this.disposables.push(e,this.bgMat);const a=new x(1,1);this.shredMat=new d({vertexShader:w,fragmentShader:K,uniforms:{uAlpha:{value:0},uProg:{value:0},uTime:{value:0},uBoost:{value:1}},transparent:!0,blending:P,depthWrite:!1,side:k}),this.shredMesh=new y(a,this.shredMat),this.shredMesh.position.set(0,.04,-.86),this.shredMesh.visible=!1,this.root.add(this.shredMesh),this.disposables.push(a,this.shredMat);const p=new Float32Array(v*3),t=new Float32Array(v),s=new Float32Array(v);for(let r=0;r<v;r++)t[r]=T(r*13.7+1.9),s[r]=.08+T(r*6.3)*.14;const i=new I;i.setAttribute("position",new g(p,3)),i.setAttribute("aSeed",new g(t,1)),i.setAttribute("aSize",new g(s,1)),this.sparkMat=new d({vertexShader:j,fragmentShader:V,uniforms:{uTime:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uSpeed:{value:1}},transparent:!0,blending:P,depthWrite:!1}),this.root.add(new L(i,this.sparkMat)),this.disposables.push(i,this.sparkMat)}resetSubLayers(){this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uImpactSnap.value=0,this.bgMat.uniforms.uTearStr.value=0,this.bgMat.uniforms.uSurgeStr.value=0,this.shredMesh.visible=!1,this.shredMat.uniforms.uAlpha.value=0,this.sparkMat.uniforms.uAlpha.value=0}trigger(e,a,p){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const a=e.breathFloor*e.breathBlend,p=Math.max(e.burstEnvelope,a*1.18);if(p<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const t=e.level>=3,s=e.level===4,i=Math.max(2.4,e.visHalfW*2.48),r=Math.max(4.4,e.visHalfH*2.48);this.bgMesh.scale.set(i,r,1),this.bgMat.uniforms.uAspect.value=i/r;const F=Math.min(2.15,e.visHalfW),G=t?h.clamp(e.age/.14,0,1):0,m=t?.14:.04,f=h.clamp((e.age-m)/.13,0,1),R=f>0&&f<1?Math.pow(Math.sin(f*Math.PI),.72)*(s?1.32:t?1.15:.85):0,n=h.clamp((e.age-(m+.01))/.78,0,1),q=1-Math.pow(1-n,4.2),B=n>0&&n<1?Math.sin(n*Math.PI)*(1-n*.25)*(s?1.24:t?1.08:.82):0;let b=0,M=1;if(t&&e.age>1.85){const u=e.age-1.85,H=Math.floor(u/2.55),A=u%2.55/.46;M=H%2===0?1:-1,A<1&&(b=Math.sin(A*Math.PI)*a*(s?1.05:.9))}this.bgMat.uniforms.uTime.value=e.elapsed,this.bgMat.uniforms.uAlpha.value=p*(s?1:t?.96:.88),this.bgMat.uniforms.uGather.value=G,this.bgMat.uniforms.uImpactSnap.value=R,this.bgMat.uniforms.uTearProg.value=q,this.bgMat.uniforms.uTearStr.value=B,this.bgMat.uniforms.uKiGain.value=t?Math.max(e.burstEnvelope*1.1,a*1.02):e.burstEnvelope*.65,this.bgMat.uniforms.uSurgeStr.value=b,this.bgMat.uniforms.uSurgeSide.value=M;const c=h.clamp((e.age-(m+.01))/.66,0,1),S=c>0&&c<1?Math.pow(Math.sin(c*Math.PI),.85)*(s?1.15:t?1.02:.78):0;if(this.shredMesh.visible=S>.01,this.shredMesh.visible){const u=h.clamp(Math.min(e.visHalfW*2.92,e.visHalfH*1.96),3.4,8.2);this.shredMesh.scale.set(u,u,1),this.shredMat.uniforms.uProg.value=1-Math.pow(1-c,3.8),this.shredMat.uniforms.uAlpha.value=S,this.shredMat.uniforms.uTime.value=e.elapsed,this.shredMat.uniforms.uBoost.value=s?1.15:t?.95:.55}this.sparkMat.uniforms.uTime.value=e.elapsed,this.sparkMat.uniforms.uSpeed.value=h.lerp(1.55,.72,e.breathBlend),this.sparkMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.98,a*.92)*(s?1:.92),this.sparkMat.uniforms.uHalfW.value=F}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{Z as FightingAuraVfx};
