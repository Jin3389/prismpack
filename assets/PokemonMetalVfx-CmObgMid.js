var _=Object.defineProperty;var z=(r,e,t)=>e in r?_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var o=(r,e,t)=>z(r,typeof e!="symbol"?e+"":e,t);import{j as C,P as W,d as M,D as G,aP as E,M as T,B as A,K as p,ay as y,aa as H,c as n}from"./three-CmCihHPk.js";import{dH as d}from"./index-BJeV-Blh.js";import"./BgmPlayer-B3KQUpjw.js";const m=16,S=74,q=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float sq(float x) { return x * x; }
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.04 + vec2(5.1, 8.3); a *= 0.5; }
    return v;
  }
`,U=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,L=`
  precision highp float;
  uniform float uFlowPhase, uAlpha, uAspect, uSweepPos, uSweepStr, uRippleRad, uRippleStr, uFlowGain, uBreathPos, uBreathStr;
  varying vec2 vUv;
  ${q}

  float mercuryHeight(vec2 p, float t, float ripRad, float ripStr) {
    float r = length(p * vec2(1.06, 0.84));
    vec2 q = vec2(fbm(p * 1.65 + vec2(t * 0.20, -t * 0.14)), fbm(p * 1.65 + vec2(-t * 0.16 + 3.7, t * 0.22 + 2.1)));
    float swell = fbm(p * 2.05 + 1.85 * q);
    float dr = r - ripRad;
    float ripWave = sin(dr * 28.0) * exp(-sq(dr / 0.20)) * ripStr;
    return swell * 0.78 + ripWave * 0.62;
  }

  void main() {
    float qEdge = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (qEdge < 0.005) discard;

    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.72, 2.72);
    float r = length(p * vec2(1.06, 0.84));
    float t = uFlowPhase * 0.48;

    float h0 = mercuryHeight(p, t, uRippleRad, uRippleStr);
    float eps = 0.009;
    float hx = mercuryHeight(p + vec2(eps, 0.0), t, uRippleRad, uRippleStr);
    float hy = mercuryHeight(p + vec2(0.0, eps), t, uRippleRad, uRippleStr);
    vec3 N = normalize(vec3(-(hx - h0) * 32.0, -(hy - h0) * 32.0, 1.0));
    vec3 V = vec3(0.0, 0.0, 1.0);

    // Pure Cartesian anisotropic Sunburst Watch-Dial bowtie sheen (ZERO atan() branch cut!)
    vec2 dir = p / max(length(p), 0.03);
    float c2 = dir.x * dir.x - dir.y * dir.y;
    float s2 = 2.0 * dir.x * dir.y;
    float c4 = c2 * c2 - s2 * s2;
    float s4 = 2.0 * c2 * s2;
    float radialGrain = 0.86 + 0.14 * noise(vec2(c4 * 7.5 + dir.x * 26.0, s4 * 7.5 + dir.y * 26.0));
    float phi = -0.52 + sin(t * 0.55) * 0.34;
    float cos2Shift = c2 * cos(phi) - s2 * sin(phi);
    float dialBowtie = pow(max(0.0001, abs(cos2Shift)), 3.4)
      * smoothstep(0.18, 0.68, r) * (1.0 - smoothstep(1.18, 1.66, r));

    vec3 L1 = normalize(vec3(-0.52 + sin(t * 0.35) * 0.18, 0.72, 0.45));
    vec3 L2 = normalize(vec3( 0.64, -0.44 + cos(t * 0.28) * 0.14, 0.62));
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float specSharp = pow(max(dot(N, H1), 0.0001), 76.0);
    float specShoulder = pow(max(dot(N, H1), 0.0001), 16.0);
    float specRim = pow(max(dot(N, H2), 0.0001), 34.0);
    float fresnel = pow(max(0.0001, 1.0 - max(dot(N, V), 0.0)), 2.8);

    float filmPhase = fresnel * 2.4 + h0 * 1.4 + t * 0.12;
    vec3 titaniumFilm = 0.5 + 0.5 * cos(6.28318 * (filmPhase * 0.28 + vec3(0.56, 0.62, 0.72)));
    titaniumFilm = mix(vec3(0.68, 0.84, 1.0), titaniumFilm, 0.45);

    float diag = p.x * 0.65 + p.y * 0.76 + (h0 - 0.5) * 0.24;
    float sweepBroad = exp(-sq((diag - uSweepPos) / 0.085)) * uSweepStr * (0.55 + 0.50 * radialGrain);
    float sweepKnife = exp(-sq((diag - uSweepPos) / 0.022)) * uSweepStr * (0.72 + 0.35 * fresnel);
    float breathBroad = exp(-sq((diag - uBreathPos) / 0.072)) * uBreathStr * (0.50 + 0.52 * fresnel);
    float breathKnife = exp(-sq((diag - uBreathPos) / 0.020)) * uBreathStr;
    float ripShoulder = exp(-sq((r - uRippleRad) / 0.075)) * uRippleStr * (0.68 + 0.72 * fresnel);

    vec3 graphite = vec3(0.024, 0.032, 0.048);
    vec3 brushedTitanium = vec3(0.20, 0.26, 0.35);
    vec3 mirrorSilver = vec3(0.86, 0.91, 0.97);
    vec3 razorWhite = vec3(0.98, 0.99, 1.0);

    float swellContrast = smoothstep(0.24, 0.80, h0);
    vec3 col = mix(graphite, brushedTitanium * radialGrain, clamp(swellContrast * 0.82 + dialBowtie * 0.55, 0.0, 0.92));
    col += mirrorSilver * (specShoulder * 0.78 + dialBowtie * (0.48 + uSweepStr * 0.58) * radialGrain) * (0.55 + 0.45 * uFlowGain);
    col += titaniumFilm * (fresnel * 0.64 + specRim * 0.52) * (0.48 + 0.52 * uFlowGain);
    col += mix(titaniumFilm, mirrorSilver, 0.70) * (sweepBroad * 0.48 + ripShoulder * 0.64 + breathBroad * 0.42);
    col += razorWhite * (specSharp * 1.05 + sweepKnife * 0.62 + breathKnife * 0.46 + sq(ripShoulder) * 0.52);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.58);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float density = clamp(0.68 + swellContrast * 0.26 + dialBowtie * 0.28 + fresnel * 0.38 + sweepBroad * 0.82 + ripShoulder * 0.84 + breathBroad * 0.60, 0.0, 0.98);
    float alpha = clamp(density * qEdge * visRamp * 0.96, 0.0, 0.97);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,V=`
  attribute float aSeed, aSize;
  uniform float uFlowPhase, uAlpha, uHalfW, uHalfH, uAllowFg, uSweepPos, uSweepStr, uBreathPos, uBreathStr;
  varying float vAlpha, vCool;
  float sq(float x) { return x * x; }
  void main() {
    float side = step(0.5, fract(aSeed * 7.3)) > 0.5 ? 1.0 : -1.0;
    float isFg = step(0.68, fract(aSeed * 9.1));
    float keep = mix(1.0, uAllowFg, isFg);
    float x = side * (isFg > 0.5 ? (0.86 + fract(aSeed * 5.9) * 0.13) : (0.56 + fract(aSeed * 5.9) * 0.42)) * uHalfW;
    float y = (fract(aSeed * 13.7) - 0.5) * uHalfH * 1.86;
    float z = isFg > 0.5 ? 0.58 : -0.82;
    float diag = (x / max(uHalfW, 1.0)) * 0.65 + (y / max(uHalfH * 0.86, 1.0)) * 0.76;
    float hitBurst = exp(-sq((diag - uSweepPos) / 0.34)) * uSweepStr;
    float hitBreath = exp(-sq((diag - uBreathPos) / 0.34)) * uBreathStr;
    float naturalTwinkle = pow(max(0.0001, sin(uFlowPhase * (1.8 + fract(aSeed * 4.3) * 1.4) + aSeed * 19.0) * 0.5 + 0.5), 7.0);
    float glint = clamp(hitBurst * 1.35 + hitBreath * 1.15 + naturalTwinkle * 0.72, 0.0, 1.35);
    vAlpha = glint * uAlpha * keep;
    vCool = fract(aSeed * 11.7);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = keep > 0.01 ? clamp((aSize * (220.0 + glint * 175.0)) / max(-mvPos.z, 0.5), 6.0, 44.0) : 0.0;
  }
`,D=`
  precision highp float;
  varying float vAlpha, vCool;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float core = exp(-dot(p, p) * 18.0);
    float crossMain = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 2.4) + exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 2.4);
    vec2 d = vec2(p.x + p.y, p.x - p.y) * 0.7071;
    float crossDiag = (exp(-abs(d.x) * 26.0) * exp(-abs(d.y) * 4.2) + exp(-abs(d.y) * 26.0) * exp(-abs(d.x) * 4.2)) * 0.42;
    float alpha = clamp((core * 1.15 + crossMain * 0.95 + crossDiag) * vAlpha, 0.0, 0.98);
    if (alpha < 0.01) discard;
    vec3 tint = mix(vec3(0.74, 0.88, 1.0), vec3(0.95, 0.97, 1.0), vCool);
    gl_FragColor = vec4(mix(tint, vec3(1.0), clamp(core + crossMain * 0.65, 0.0, 1.0)), alpha);
  }
`,k=`
  attribute float aSeed, aSize;
  uniform float uFlowPhase, uAlpha, uHalfW, uHalfH, uAllowFg;
  varying float vAlpha, vCool;
  void main() {
    float cyc = fract(aSeed * 3.1 + uFlowPhase * (0.10 + fract(aSeed * 5.7) * 0.10));
    float side = step(0.5, fract(aSeed * 8.3)) > 0.5 ? 1.0 : -1.0;
    float isFg = step(0.78, fract(aSeed * 9.7));
    float keep = mix(1.0, uAllowFg, isFg);
    float xFrac = isFg > 0.5 ? (0.85 + fract(aSeed * 6.9) * 0.14) : (0.16 + fract(aSeed * 6.9) * 0.82);
    float x = side * xFrac * uHalfW + sin(cyc * 3.14159) * side * 0.20;
    float y = (cyc - 0.5) * uHalfH * 2.12;
    float z = isFg > 0.5 ? 0.58 : (-0.80 - fract(aSeed * 4.3) * 0.14);
    vCool = fract(aSeed * 11.3);
    vAlpha = sin(cyc * 3.14159) * (0.55 + 0.45 * sin(uFlowPhase * 3.0 + aSeed * 21.0)) * uAlpha * keep * (isFg > 0.5 ? 0.86 : 1.0);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = keep > 0.01 ? clamp((aSize * (isFg > 0.5 ? 210.0 : 175.0)) / max(-mvPos.z, 0.5), 2.5, 11.5) : 0.0;
  }
`,N=`
  precision highp float;
  varying float vAlpha, vCool;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float core = exp(-dot(p, p) * 10.0);
    float glint = exp(-abs(p.x) * 16.0) * exp(-abs(p.y) * 3.2) + exp(-abs(p.y) * 16.0) * exp(-abs(p.x) * 3.2);
    float alpha = clamp((core * 0.85 + glint * 0.55) * vAlpha, 0.0, 0.92);
    if (alpha < 0.01) discard;
    vec3 tint = mix(vec3(0.72, 0.86, 1.0), vec3(0.95, 0.98, 1.0), vCool);
    gl_FragColor = vec4(mix(tint, vec3(1.0), clamp(core * 0.85, 0.0, 1.0)), alpha);
  }
`;class Q{constructor(){o(this,"root",new C);o(this,"fieldMesh");o(this,"fieldMat");o(this,"flareMat");o(this,"dustMat");o(this,"disposables",[]);o(this,"active",!1);o(this,"flowPhase",0);this.root.visible=!1;const e=new W(1,1);this.fieldMat=new M({vertexShader:U,fragmentShader:L,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uSweepPos:{value:-2.2},uSweepStr:{value:0},uRippleRad:{value:.1},uRippleStr:{value:0},uFlowGain:{value:0},uBreathPos:{value:-2.4},uBreathStr:{value:0}},transparent:!0,blending:E,depthWrite:!1,side:G}),this.fieldMesh=new T(e,this.fieldMat),this.fieldMesh.position.set(0,0,-.96),this.root.add(this.fieldMesh),this.disposables.push(e,this.fieldMat);const t=new Float32Array(m*3),u=new Float32Array(m),v=new Float32Array(m);for(let a=0;a<m;a++)u[a]=d(a*19.7+3.1),v[a]=.14+d(a*8.3)*.16;const i=new A;i.setAttribute("position",new p(t,3)),i.setAttribute("aSeed",new p(u,1)),i.setAttribute("aSize",new p(v,1)),this.flareMat=new M({vertexShader:V,fragmentShader:D,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uHalfH:{value:2.85},uAllowFg:{value:0},uSweepPos:{value:-2.2},uSweepStr:{value:0},uBreathPos:{value:-2.4},uBreathStr:{value:0}},transparent:!0,blending:y,depthWrite:!1}),this.root.add(new H(i,this.flareMat)),this.disposables.push(i,this.flareMat);const s=new Float32Array(S*3),f=new Float32Array(S),h=new Float32Array(S);for(let a=0;a<S;a++)f[a]=d(a*15.1+2.3),h[a]=.065+d(a*7.1)*.11;const l=new A;l.setAttribute("position",new p(s,3)),l.setAttribute("aSeed",new p(f,1)),l.setAttribute("aSize",new p(h,1)),this.dustMat=new M({vertexShader:k,fragmentShader:N,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uHalfH:{value:2.85},uAllowFg:{value:0}},transparent:!0,blending:y,depthWrite:!1}),this.root.add(new H(l,this.dustMat)),this.disposables.push(l,this.dustMat)}resetSubLayers(){this.flowPhase=0,this.fieldMat.uniforms.uAlpha.value=0,this.fieldMat.uniforms.uSweepStr.value=0,this.fieldMat.uniforms.uRippleStr.value=0,this.fieldMat.uniforms.uBreathStr.value=0,this.flareMat.uniforms.uAlpha.value=0,this.dustMat.uniforms.uAlpha.value=0}trigger(e,t,u){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,u=Math.max(e.burstEnvelope,t*1.18);if(u<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const v=Math.min(Math.max(e.dt,0),.05);this.flowPhase+=v*n.lerp(1.42,.68,e.breathBlend);const i=e.level>=3,s=e.level===4,f=Math.max(2.4,e.visHalfW*2.48),h=Math.max(4.4,e.visHalfH*2.48);this.fieldMesh.scale.set(f,h,1);const l=n.clamp((e.age-.06)/.8,0,1),a=n.lerp(-2.25,2.25,1-Math.pow(1-l,2.2)),P=l>0&&l<1?Math.sin(l*Math.PI)*(s?.92:i?.84:.76):0,c=n.clamp((e.age-.12)/.96,0,1),B=1-Math.pow(1-c,2.7),R=c>0&&c<1?Math.sin(c*Math.PI)*(s?1.2:i?1.05:.9):0;let w=-2.4,g=0;if(i&&e.age>1.95){const x=(e.age-1.95)%2.65/.78;x<1&&(w=n.lerp(-2.25,2.25,x),g=Math.sin(x*Math.PI)*t*(s?1.08:.94))}this.fieldMat.uniforms.uFlowPhase.value=this.flowPhase,this.fieldMat.uniforms.uAlpha.value=u*(s?1:i?.96:.92),this.fieldMat.uniforms.uAspect.value=f/h,this.fieldMat.uniforms.uSweepPos.value=a,this.fieldMat.uniforms.uSweepStr.value=P,this.fieldMat.uniforms.uRippleRad.value=.14+B*1.92,this.fieldMat.uniforms.uRippleStr.value=R,this.fieldMat.uniforms.uFlowGain.value=i?Math.max(e.burstEnvelope*1.02,t*.96):e.burstEnvelope*.85,this.fieldMat.uniforms.uBreathPos.value=w,this.fieldMat.uniforms.uBreathStr.value=g;const b=Math.min(2.15,e.visHalfW),F=s?1:0;this.flareMat.uniforms.uFlowPhase.value=this.flowPhase,this.flareMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.98,t*.92)*(s?1:.94),this.flareMat.uniforms.uHalfW.value=b,this.flareMat.uniforms.uHalfH.value=e.visHalfH,this.flareMat.uniforms.uAllowFg.value=F,this.flareMat.uniforms.uSweepPos.value=a,this.flareMat.uniforms.uSweepStr.value=P,this.flareMat.uniforms.uBreathPos.value=w,this.flareMat.uniforms.uBreathStr.value=g,this.dustMat.uniforms.uFlowPhase.value=this.flowPhase,this.dustMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.92,t*.84)*(s?1:.88),this.dustMat.uniforms.uHalfW.value=b,this.dustMat.uniforms.uHalfH.value=e.visHalfH,this.dustMat.uniforms.uAllowFg.value=F}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{Q as PokemonMetalVfx};
