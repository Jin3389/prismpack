var F=Object.defineProperty;var R=(h,e,t)=>e in h?F(h,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):h[e]=t;var u=(h,e,t)=>R(h,typeof e!="symbol"?e+"":e,t);import{b as C}from"./bookShoulder-CxTiE6y0.js";import{j as O,P as T,d as b,aP as E,M as P,ay as y,B,J as f,aa as _,c as A}from"./three-BEmFrNu2.js";import{dH as i}from"./index-CFIlgG70.js";import"./Museum-BPfblZbb.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-GOPfVuUR.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-D0FU5uqu.js";import"./ProofRedraw-DtKgzPQi.js";const p=96,S=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = ROT * p * 2.02 + vec2(4.1, 6.7); a *= 0.5; }
    return v;
  }
`,k=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,j=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uArcX, uFlowPhase, uAlpha, uEclipseOpen, uAnticipate, uSurge, uOverdrive, uTier, uAspect, uSpell, uPage;
  varying vec2 vUv;
  ${S}

  vec3 softShoulder(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b)) * 0.42); }

  void main() {
    if (uAlpha < 0.006) discard;
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);

    // Progressive Tier Blackness: T2 (0.0) deep twilight indigo -> T3 (0.55) midnight ink -> T4 (1.0) absolute OLED pitch black!
    vec3 lowT2 = vec3(0.018, 0.012, 0.042), hiT2 = vec3(0.038, 0.025, 0.078);
    vec3 lowT3 = vec3(0.005, 0.004, 0.012), hiT3 = vec3(0.013, 0.009, 0.028);
    vec3 lowT4 = vec3(0.0004, 0.0004, 0.0012), hiT4 = vec3(0.0015, 0.0012, 0.0040);
    float tMid = smoothstep(0.0, 0.55, uTier);
    float tTop = smoothstep(0.55, 1.0, uTier);
    vec3 skyLow = mix(mix(lowT2, lowT3, tMid), lowT4, tTop);
    vec3 skyHi  = mix(mix(hiT2, hiT3, tMid), hiT4, tTop);
    vec3 skyCol = mix(skyLow, skyHi, smoothstep(-0.9, 1.0, p.y) * (0.72 - 0.22 * uTier));
    skyCol *= (1.0 - uAnticipate * 0.45);

    // Monumental eclipsed celestial disc centered behind card (wider than card, 100% inside portrait screen)
    float beat = uFlowPhase * 1.82;
    // The time spell pauses, then catches up along the limb. Keep the
    // original unbroken silver shoulder for The Dark.
    float tick = beat - 0.85*sin(beat*3.0)/3.0;
    vec2 moonCenter = vec2(0.0, 0.08);
    if (uSpell > 1.5) moonCenter.x += 0.095*sin(beat*0.54);
    vec2 d = p - moonCenter;
    float r = length(d);
    vec2 dir = d / max(0.001, r);
    float R = min(uAspect * 0.80, 0.45);

    // TRUE PARTIAL CRESCENT ARC: ONLY upper-left ~130 deg catches razor silver moonlight; opposite side dissolves to 0.0 pure black!
    vec2 lightDir = normalize(vec2(-uArcX, 0.73));
    if (uSpell == 1.0) {
      lightDir = vec2(-cos(tick),uPage*sin(tick));
      R *= 1.05;
    }
    float facing = dot(dir, lightDir);
    float arcMask = pow(smoothstep(-0.14, 0.92, facing), 2.15);
    float oppArc = pow(smoothstep(0.64, 0.98, dot(dir, -lightDir)), 3.4) * (0.10 + 0.24 * uOverdrive);
    float totalArc = clamp(arcMask + oppArc, 0.0, 1.0);

    float breathPulse = 0.80 + 0.20 * sin(uFlowPhase * 1.10);

    // Hair-fine razor silver lunar limb + delicate outer indigo penumbra
    float limb = exp(-ppSq((r - R) / 0.0052)) * totalArc * uEclipseOpen * breathPulse;
    float penumbra = exp(-ppSq((r - R - 0.008) / 0.022)) * arcMask * uEclipseOpen * breathPulse;

    // Restrained wispy dark-indigo corona plumes drifting ONLY off the lit crescent arc into pure black
    float outerBand = smoothstep(R - 0.012, R + 0.010, r) * exp(-max(0.0, r - R) * (6.8 - 0.9 * uTier));
    float plumeA = fbm3(dir * 4.2 + vec2(uFlowPhase * 0.08, -uFlowPhase * 0.06));
    float plumeB = fbm3(dir * 8.0 - vec2(uFlowPhase * 0.06, uFlowPhase * 0.09) + vec2(3.4, 1.9));
    float corona = outerBand * (0.34 + 0.88 * (plumeA * 0.62 + plumeB * 0.38)) * arcMask * uEclipseOpen * breathPulse;

    // Pitch-black lunar umbra disc deepens with tier
    float umbra = 1.0 - smoothstep(R - 0.016, R + 0.002, r);
    vec3 umbraCol = mix(vec3(0.006, 0.004, 0.016), vec3(0.0002, 0.0002, 0.0006), uTier);
    vec3 col = mix(skyCol, umbraCol, umbra * (0.86 + 0.13 * uTier));

    vec3 coronaCol = mix(vec3(0.14, 0.10, 0.38), vec3(0.60, 0.70, 0.96), smoothstep(0.24, 0.84, plumeA));
    col += coronaCol * (corona * (0.56 + 0.44 * uTier) + penumbra * (0.34 + 0.18 * uTier))
      + vec3(0.88, 0.94, 1.00) * limb * (0.88 + 0.56 * uTier + 0.32 * uSurge);

    // Crisp, tiny diamond-ring glint on upper-left crescent shoulder (sharper & more iconic on T3/T4)
    vec2 jewel = d - lightDir * R;
    float jr = length(jewel);
    float jCore = 1.0 / (1.0 + ppSq(jr / 0.015) * 5.2);
    float jStreak = (1.0 / (1.0 + ppSq(jewel.y / 0.0052) * 6.0)) * exp(-abs(jewel.x) / (0.12 + 0.14 * uSurge + 0.09 * uOverdrive));
    float jVert = (1.0 / (1.0 + ppSq(jewel.x / 0.0052) * 6.0)) * exp(-abs(jewel.y) / (0.08 + 0.08 * uSurge));
    col += vec3(0.94, 0.97, 1.00) * (jCore * 1.15 + jStreak * 0.62 + jVert * 0.36) * uEclipseOpen * (0.34 + 0.48 * uTier + 0.42 * uSurge);

    if (uSpell == 1.0) {
      float lag = tick-0.48;
      float echo = max(0.0,dot(dir,vec2(-cos(lag),uPage*sin(lag))));
      vec3 metal = uPage > 0.0 ? vec3(1.0,0.60,0.76) : vec3(1.0,0.71,0.25);
      col += metal*uEclipseOpen*(0.64*exp(-ppSq((r-R-0.034)/0.007))
        +0.44*exp(-abs(r-R-0.018)*22.0))*echo*echo*echo;
    } else if (uSpell > 1.5) {
      float wave = sin(5.0*p.y+beat)*0.034;
      col += vec3(0.46,0.28,0.69)*exp(-abs(r-R-wave-0.036)*35.0)*arcMask*uEclipseOpen;
    }
    col = softShoulder(col) + (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    // Higher tiers lock deeper blackness in breathing state (T2 ~0.78 -> T3 ~0.93 -> T4 ~0.995!)
    float alpha = clamp((0.86 + 0.14 * uTier) * uAlpha, 0.0, 0.995);
    gl_FragColor = vec4(col, alpha);
  }
`,I=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase, uAlpha, uSurge, uTier, uAspect;
  varying vec2 vUv;
  ${S}
  void main() {
    if (uAlpha < 0.005) discard;
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float lowerZone = 1.0 - smoothstep(-0.85, -0.08, p.y);
    vec2 q = vec2(p.x * 2.2, p.y * 1.6 - uFlowPhase * 0.14);
    float w1 = fbm3(q + vec2(uFlowPhase * 0.08, 0.0));
    float w2 = fbm3(q * 1.9 - vec2(uFlowPhase * 0.06, uFlowPhase * 0.05) + vec2(w1 * 0.85));
    float body = smoothstep(0.38, 0.82, w1 * 0.55 + w2 * 0.45) * lowerZone;
    float rim = exp(-ppSq((w2 - 0.66) / 0.09)) * lowerZone * smoothstep(0.32, 0.62, w1);

    // T4 mist stays even darker & sleeker so pure-black stillness is never muddied
    vec3 col = vec3(0.04, 0.03, 0.11) * body * (1.0 - 0.45 * uTier) + vec3(0.46, 0.54, 0.86) * rim * (0.36 + 0.26 * uTier);
    float a = (body * 0.14 + rim * 0.26) * (0.80 + 0.35 * uTier + 0.35 * uSurge) * uAlpha;
    gl_FragColor = vec4(col, clamp(a, 0.0, 0.42));
  }
`,D=`
  attribute float aPhase; attribute float aSize; attribute float aTierRank; attribute float aIsFg; attribute float aIsBokeh;
  uniform float uFlowPhase, uAlpha, uHalfW, uDensityCap, uAllowFg;
  varying float vAlpha; varying float vIsBokeh; varying float vTint;
  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    vec3 pos = position;
    float t = uFlowPhase * (0.18 + 0.10 * fract(aPhase * 1.7)) + aPhase;
    pos.y = mod(pos.y + t * 0.28 + 3.6, 7.2) - 3.6;
    pos.x += sin(t * 0.82 + aPhase * 2.9) * 0.10;
    if (aIsFg > 0.5) { float side = pos.x < 0.0 ? -1.0 : 1.0; pos.x = side * max(uHalfW + 0.18, abs(pos.x)); }
    float twinkle = 0.28 + 0.72 * pow(max(0.0001, 0.5 + 0.5 * sin(uFlowPhase * 2.8 + aPhase * 6.7)), 3.0);
    float yEnv = smoothstep(-3.55, -2.5, pos.y) * (1.0 - smoothstep(2.5, 3.55, pos.y));
    vAlpha = yEnv * twinkle * uAlpha * tierKeep * mix(1.0, uAllowFg, aIsFg);
    vIsBokeh = aIsBokeh; vTint = fract(aPhase * 3.9);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * (285.0 / max(1.0, -mvPos.z)), 2.2, 24.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,q=`
  precision highp float; float ppSq(float x){return x*x;}
  varying float vAlpha; varying float vIsBokeh; varying float vTint;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 uv = gl_PointCoord * 2.0 - 1.0; float r = length(uv); if (r > 1.0) discard;
    float bokeh = (1.0 - smoothstep(0.36, 1.0, r)) * 0.42 + exp(-ppSq((r - 0.68) / 0.16)) * 0.22;
    float star = exp(-abs(uv.x) * 16.0) * exp(-abs(uv.y) * 2.8) + exp(-abs(uv.y) * 16.0) * exp(-abs(uv.x) * 2.8);
    vec3 col = mix(vec3(0.56, 0.64, 0.98), vec3(0.96, 0.98, 1.00), vTint);
    gl_FragColor = vec4(col, mix(star * 0.85 + exp(-r * 7.2) * 1.18, bokeh, vIsBokeh) * vAlpha);
  }
`;class Z{constructor(){u(this,"root",new O);u(this,"active",!1);u(this,"flowPhase",0);u(this,"skyMesh");u(this,"eclipseMat");u(this,"mistMesh");u(this,"mistMat");u(this,"starMat");u(this,"disposables",[]);this.root.name="SakuraDarkVfx",this.root.visible=!1;const e=new T(1,1);this.eclipseMat=new b({vertexShader:k,fragmentShader:j,uniforms:{uArcX:{value:.68},uFlowPhase:{value:0},uAlpha:{value:0},uSpell:{value:0},uPage:{value:1},uEclipseOpen:{value:0},uAnticipate:{value:0},uSurge:{value:0},uOverdrive:{value:0},uTier:{value:0},uAspect:{value:.48}},transparent:!0,depthWrite:!1,blending:E}),this.skyMesh=new P(e,this.eclipseMat),this.skyMesh.position.set(0,0,-.94),this.skyMesh.renderOrder=-6,this.root.add(this.skyMesh);const t=new T(1,1);this.mistMat=new b({vertexShader:k,fragmentShader:I,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uSurge:{value:0},uTier:{value:0},uAspect:{value:.48}},transparent:!0,depthWrite:!1,blending:y}),this.mistMesh=new P(t,this.mistMat),this.mistMesh.position.set(0,0,-.87),this.mistMesh.renderOrder=-4,this.root.add(this.mistMesh);const n=new Float32Array(p*3),c=new Float32Array(p),v=new Float32Array(p),m=new Float32Array(p),o=new Float32Array(p),s=new Float32Array(p);for(let a=0;a<p;a++){const l=a>=Math.floor(p*.8),M=a%2===0?-1:1;n[a*3]=l?M*(1.28+i(a*13+1)*.58):(i(a*13+2)-.5)*3.8,n[a*3+1]=(i(a*13+3)-.5)*6.8,n[a*3+2]=l?.58+i(a*13+4)*.16:-.86-i(a*13+5)*.06,c[a]=i(a*17+6)*6.283;const g=i(a*19+8)>.82;v[a]=g?l?.18+i(a*17+7)*.12:.13+i(a*17+9)*.12:l?.11+i(a*17+7)*.08:.065+i(a*17+9)*.095,m[a]=a/p,o[a]=l?1:0,s[a]=g?1:0}const r=new B;r.setAttribute("position",new f(n,3)),r.setAttribute("aPhase",new f(c,1)),r.setAttribute("aSize",new f(v,1)),r.setAttribute("aTierRank",new f(m,1)),r.setAttribute("aIsFg",new f(o,1)),r.setAttribute("aIsBokeh",new f(s,1)),this.starMat=new b({vertexShader:D,fragmentShader:q,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.38},uDensityCap:{value:.42},uAllowFg:{value:0}},transparent:!0,depthWrite:!1,blending:y});const d=new _(r,this.starMat);d.renderOrder=4,this.root.add(d),this.disposables.push(e,this.eclipseMat,t,this.mistMat,r,this.starMat),this.resetSubLayers()}fitBook(e,t){this.eclipseMat.uniforms.uArcX.value=C(e.aspect,e.fov,t)}resetSubLayers(){this.eclipseMat.uniforms.uArcX.value=.68,this.flowPhase=0,this.eclipseMat.uniforms.uFlowPhase.value=0,this.eclipseMat.uniforms.uAlpha.value=0,this.eclipseMat.uniforms.uEclipseOpen.value=0,this.eclipseMat.uniforms.uAnticipate.value=0,this.eclipseMat.uniforms.uSurge.value=0,this.eclipseMat.uniforms.uOverdrive.value=0,this.mistMat.uniforms.uFlowPhase.value=0,this.mistMat.uniforms.uAlpha.value=0,this.mistMat.uniforms.uSurge.value=0,this.starMat.uniforms.uFlowPhase.value=0,this.starMat.uniforms.uAlpha.value=0,this.starMat.uniforms.uAllowFg.value=0}trigger(e,t,n){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,n=Math.max(e.burstEnvelope,t*1.18);if(n<=.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const c=Math.max(2.4,e.visHalfW*2.48),v=Math.max(4.4,e.visHalfH*2.48),m=c/Math.max(.01,v);this.skyMesh.scale.set(c,v,1),this.mistMesh.scale.set(c,v,1);const o=e.level>=3,s=e.level===4,r=Math.min(2.15,e.visHalfW),d=s?1:o?.55:0,a=A.clamp(n/.22,0,1),l=Math.max(0,1-Math.min(e.age/.92,1));this.flowPhase+=Math.min(e.dt,.05)*(.56+l*(s?.74:o?.54:.36));const M=Math.sin(A.clamp(e.age/.075,0,1)*Math.PI),g=A.clamp((e.age-.05)/.52,0,1),x=(1-Math.pow(1-g,3.8))*(s?1.08:o?.94:.74);this.eclipseMat.uniforms.uFlowPhase.value=this.flowPhase,this.eclipseMat.uniforms.uAlpha.value=a*(s?.995:o?.94:.8),this.eclipseMat.uniforms.uEclipseOpen.value=x,this.eclipseMat.uniforms.uAnticipate.value=M,this.eclipseMat.uniforms.uSurge.value=l,this.eclipseMat.uniforms.uOverdrive.value=s?.52+l*.55:0,this.eclipseMat.uniforms.uTier.value=d,this.eclipseMat.uniforms.uAspect.value=m;const w=e.profile?.subject;this.eclipseMat.uniforms.uSpell.value=w==="time"?1:w==="dream"||w==="illusion"||w==="sleep"?2:0,this.eclipseMat.uniforms.uPage.value=e.profile?.series==="sakura"?-1:1,this.mistMat.uniforms.uFlowPhase.value=this.flowPhase,this.mistMat.uniforms.uAlpha.value=a*(s?.96:o?.86:.68),this.mistMat.uniforms.uSurge.value=l,this.mistMat.uniforms.uTier.value=d,this.mistMat.uniforms.uAspect.value=m,this.starMat.uniforms.uFlowPhase.value=this.flowPhase,this.starMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.94,a*.88)*(s?1:o?.88:.64),this.starMat.uniforms.uHalfW.value=r,this.starMat.uniforms.uDensityCap.value=s?1:o?.74:.36,this.starMat.uniforms.uAllowFg.value=s?1:0}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{Z as SakuraDarkVfx};
