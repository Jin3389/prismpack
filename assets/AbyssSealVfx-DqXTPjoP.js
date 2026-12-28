var _=Object.defineProperty;var z=(l,e,t)=>e in l?_(l,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[e]=t;var i=(l,e,t)=>z(l,typeof e!="symbol"?e+"":e,t);import{j as V,P as x,d as A,D as G,aP as R,M as C,c as h}from"./three-CmCihHPk.js";import{Y as I,c as Y}from"./ygoBokehShared-CIkliHxx.js";import"./index-CrnFIstF.js";import"./BgmPlayer-B3KQUpjw.js";const W=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.04 + vec2(5.3, 9.1); a *= 0.5; }
    return v;
  }
  mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
  vec3 softShoulder(vec3 c, float k) {
    float m = max(max(c.r, c.g), c.b);
    return c / (1.0 + m * k);
  }
`,k=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,j=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uAspect, uPulseRad, uPulseStrength, uGather, uFlameGain, uTierNorm;
  varying vec2 vUv;
  ${W}

  void main() {
    float edgeMask = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeMask < 0.005) discard;

    // 1:1 portrait-calibrated coordinates: x in [-uAspect, +uAspect], y in [-1, +1]
    vec2 p = vec2((vUv.x - 0.5) * 2.0 * uAspect, (vUv.y - 0.5) * 2.0);
    // Card-frame normalized radial distance so shadow flames hug the portrait card flanks cleanly!
    vec2 pCard = vec2(p.x / max(0.32, uAspect * 0.92), p.y * 0.92);
    float r = length(pCard);
    float t = uPhase * 0.28;

    vec2 pSwirl = rot2(r * 0.28 - t * 0.32) * pCard;
    vec2 q = vec2(fbm(pSwirl * 1.45 + vec2(t * 0.28, -t * 0.22)), fbm(pSwirl * 1.45 + vec2(-t * 0.24 + 3.1, t * 0.28 + 2.4)));
    float mist = fbm(pSwirl * 1.80 + 1.75 * q);
    float cornerShadow = smoothstep(0.35, 1.38, r) * (0.66 + 0.40 * mist);

    // Rising curl-warped royal-violet & crimson-amethyst shadow-flame silk along portrait flanks
    vec2 fp = vec2(pCard.x * 1.85, pCard.y * 1.35 - t * 1.42);
    vec2 fq = vec2(fbm(fp + vec2(0.0, -t * 0.65)), fbm(fp + vec2(4.1, -t * 0.85)));
    float flameBody = fbm(fp * 1.45 + 1.68 * fq);
    float fineSilk = fbm(fp * 3.05 + 1.40 * fq - vec2(0.0, t * 1.15));
    float filament = smoothstep(0.46, 0.80, flameBody) * (1.0 - smoothstep(0.74, 0.94, flameBody)) * (0.68 + 0.52 * fineSilk);
    float frameRing = smoothstep(0.28, 0.58, r) * (1.0 - smoothstep(0.96, 1.48, r));
    // Asynchronous predatory breathing sweep gliding up the flanks
    float asyncSweep = 0.72 + 0.28 * sin(pCard.y * 2.6 - t * 1.9 + mist * 2.4);
    float shadowFlames = (smoothstep(0.36, 0.84, flameBody) * 0.66 + filament * 1.65) * frameRing * uFlameGain * asyncSweep;

    float gatherWave = exp(-ppSq((r - mix(1.25, 0.24, uGather)) * 7.5)) * sin(uGather * 3.14159) * (0.55 + 0.55 * mist) * 0.78;

    float rWarp = r + (mist - 0.5) * 0.22 + (q.x - 0.5) * 0.10;
    float dPulse = abs(rWarp - uPulseRad);
    float pulseVis = (1.0 - smoothstep(0.18, 2.15, uPulseRad)) * step(0.04, uPulseRad) * uPulseStrength;
    float pulseDark = exp(-ppSq(dPulse / 0.12)) * pulseVis;
    float pulseRim = exp(-ppSq(abs(dPulse - 0.09) / 0.044)) * (0.58 + 0.62 * mist) * pulseVis;

    // Deep escalating OLED obsidian -> royal violet -> crimson edge
    vec3 obsidian = mix(vec3(0.014, 0.006, 0.032), vec3(0.005, 0.002, 0.014), uTierNorm);
    vec3 royalViolet = vec3(0.44, 0.08, 0.88);
    vec3 crimsonEdge = vec3(0.98, 0.14, 0.46);

    vec3 col = mix(obsidian, royalViolet, smoothstep(0.26, 0.82, mist) * 0.44 + cornerShadow * 0.14);
    col = mix(col, obsidian, clamp(pulseDark * 0.88, 0.0, 0.88));
    col += mix(royalViolet, crimsonEdge, clamp(filament * 1.60, 0.0, 1.0)) * shadowFlames * 1.04;
    col += vec3(1.0, 0.84, 0.96) * pow(max(0.0001, filament * frameRing * uFlameGain), 2.15) * 0.50;
    col += mix(royalViolet, crimsonEdge, clamp((pulseRim + gatherWave) * 0.85, 0.0, 1.0)) * (pulseRim * 1.02 + gatherWave * 0.88);
    col += vec3(0.98, 0.88, 1.0) * pow(max(0.0001, pulseRim), 2.4) * 0.40;
    col = softShoulder(col, 0.28);

    // 8-bit OLED anti-banding dither
    col += (hash21(gl_FragCoord.xy + fract(uPhase) * 23.0) - 0.5) / 255.0;

    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float baseDark = mix(0.80, 0.97, uTierNorm);
    float density = clamp(baseDark + shadowFlames * 0.18 + pulseRim * 0.16, 0.0, 0.985);
    float alpha = clamp(density * edgeMask * visRamp, 0.0, 0.98);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,J=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uPhase, uAlpha, uSwipe, uHeal, uOuterGain, uWidthGain, uMicroMode, uMicroSide;
  varying vec2 vUv;
  ${W}

  vec4 evalTalonRift(vec2 sp, float yOff, float arch, float headPos, float tailPos, float heal, float widthMul, float seed) {
    float u = sp.x;
    float uC = clamp(u, 0.0, 1.0);
    float inSpan = smoothstep(0.02, 0.09, u) * (1.0 - smoothstep(0.91, 0.98, u));
    if (inSpan < 0.002) return vec4(0.0);

    float curve = sin(uC * 3.14159) * arch;
    float microJag = (noise(vec2(u * 28.0, seed * 4.7)) - 0.5) * 0.014 + (noise(vec2(u * 64.0, seed * 9.3)) - 0.5) * 0.006;
    float yDist = abs(sp.y - yOff - curve - microJag);
    float taper = pow(max(0.0001, sin(uC * 3.14159)), 1.50);
    float shred = fbm(vec2(u * 22.0 - uPhase * 0.85, sp.y * 10.0 + seed));

    float inArc = (1.0 - smoothstep(max(0.0, headPos - 0.032), headPos + 0.018, u)) * smoothstep(tailPos - 0.04, tailPos + 0.14, u) * inSpan;
    float blade = exp(-ppSq(yDist / max(0.004, 0.016 * taper * widthMul))) * inArc;
    vec2 tipP = vec2((u - headPos) * 14.0, (sp.y - yOff - curve) * 30.0);
    float tip = exp(-dot(tipP, tipP) * 2.4) * step(0.03, headPos) * step(headPos, 1.02);

    float passed = (1.0 - smoothstep(max(0.0, headPos - 0.05), headPos + 0.006, u)) * inSpan;
    float healGate = smoothstep(heal * 1.15, heal * 1.15 + 0.24, taper * 0.72 + shred * 0.36);
    float tearLife = passed * healGate * (1.0 - heal * 0.86);

    float cutW = (0.003 + 0.026 * taper * widthMul * (0.78 + 0.42 * shred)) * tearLife;
    float safeW = max(0.0035, cutW);
    float riftCore = (1.0 - smoothstep(safeW * 0.56, safeW, yDist)) * smoothstep(0.0035, 0.010, cutW);
    float razorLip = exp(-ppSq(abs(yDist - cutW) / max(0.0032, 0.0065 * taper * widthMul))) * (0.86 + 0.45 * shred) * smoothstep(0.02, 0.16, tearLife);
    float softAura = exp(-ppSq(abs(yDist - cutW) / max(0.016, 0.032 * taper * widthMul))) * 0.36 * tearLife;
    return vec4(blade, tip, riftCore, razorLip + softAura);
  }

  void main() {
    float qEdge = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x))
      * smoothstep(0.0, 0.10, vUv.y) * (1.0 - smoothstep(0.90, 1.0, vUv.y));
    if (qEdge < 0.006 || uAlpha < 0.008) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 rp = rot2(uMicroMode > 0.5 ? (0.86 * uMicroSide) : 0.86) * p;
    vec2 sp = vec2(rp.x * 0.72 + 0.5, rp.y);

    float hMid = uSwipe, tMid = max(0.0, uSwipe - 0.38);
    vec4 res;
    if (uMicroMode > 0.5) {
      res = evalTalonRift(sp, 0.42 * uMicroSide, 0.14 * uMicroSide, hMid, tMid, uHeal, 0.62, 3.19 + uMicroSide);
    } else {
      res = evalTalonRift(sp, 0.02, 0.14, hMid, tMid, uHeal, 1.12 * uWidthGain, 2.71);
      vec4 tUp = evalTalonRift(sp, 0.34, 0.18, max(0.0, hMid - 0.06), max(0.0, tMid - 0.06), uHeal, 0.92 * uWidthGain, 1.13) * uOuterGain;
      vec4 tDn = evalTalonRift(sp, -0.33, -0.14, max(0.0, hMid - 0.10), max(0.0, tMid - 0.10), uHeal, 0.94 * uWidthGain, 4.37) * uOuterGain;
      res = max(res, max(tUp, tDn));
    }

    float blade = res.x, tip = res.y, riftCore = res.z, razorEdge = res.w;

    float voidNebA = fbm(p * 7.2 + vec2(uPhase * 0.45, -uPhase * 0.35));
    float voidNebB = fbm(p * 13.5 - vec2(uPhase * 0.30, uPhase * 0.25));
    float voidStars = pow(max(0.0001, noise(p * 46.0 + vec2(uPhase * 0.22, 0.0))), 7.0) * 3.4;
    vec3 abyssInterior = vec3(0.010, 0.003, 0.038)
      + vec3(0.48, 0.09, 0.88) * smoothstep(0.40, 0.84, voidNebA) * 0.70
      + vec3(0.95, 0.15, 0.50) * smoothstep(0.54, 0.88, voidNebB) * 0.42
      + vec3(1.0, 0.82, 0.98) * voidStars;

    vec3 edgeCol = mix(vec3(0.62, 0.12, 1.0), vec3(1.0, 0.16, 0.48), clamp((blade + razorEdge) * 1.18, 0.0, 1.0));
    edgeCol = mix(edgeCol, vec3(1.0, 0.96, 1.0), clamp(blade * 0.95 + tip * 1.70 + pow(max(0.0001, razorEdge), 1.85) * 0.75, 0.0, 1.0));

    vec3 col = mix(edgeCol, abyssInterior + edgeCol * 0.26, clamp(riftCore * (1.0 - blade * 0.85), 0.0, 0.96));
    col = softShoulder(col, 0.16);

    float rawA = clamp(blade * 1.32 + tip * 1.50 + riftCore * 0.96 + razorEdge * 1.14, 0.0, 0.96);
    float alpha = clamp(rawA * qEdge * uAlpha, 0.0, 0.96);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;class ee{constructor(){i(this,"root",new V);i(this,"nightMesh");i(this,"nightMat");i(this,"clawMesh");i(this,"clawMat");i(this,"bokeh");i(this,"disposables",[]);i(this,"active",!1);i(this,"flowPhase",0);this.root.visible=!1;const e=new x(1,1);this.nightMat=new A({vertexShader:k,fragmentShader:j,uniforms:{uPhase:{value:0},uAlpha:{value:0},uAspect:{value:.48},uPulseRad:{value:0},uPulseStrength:{value:0},uGather:{value:0},uFlameGain:{value:0},uTierNorm:{value:.5}},transparent:!0,blending:R,depthWrite:!1,side:G}),this.nightMesh=new C(e,this.nightMat),this.nightMesh.position.set(0,0,-.96),this.root.add(this.nightMesh),this.disposables.push(e,this.nightMat);const t=new x(1,1);this.clawMat=new A({vertexShader:k,fragmentShader:J,uniforms:{uPhase:{value:0},uAlpha:{value:0},uSwipe:{value:0},uHeal:{value:0},uOuterGain:{value:1},uWidthGain:{value:1},uMicroMode:{value:0},uMicroSide:{value:1}},transparent:!0,blending:R,depthWrite:!1,side:G}),this.clawMesh=new C(t,this.clawMat),this.clawMesh.position.set(0,.04,-.83),this.clawMesh.visible=!1,this.root.add(this.clawMesh),this.disposables.push(t,this.clawMat),this.bokeh=new I({count:80,fgCount:16,motion:"rise",style:"ember",primaryColor:[.68,.2,1],secondaryColor:[1,.2,.52],coreColor:[1,.9,.98],baseSize:.112,speedScale:.96,seedOffset:73.4,atlas:Y()}),this.root.add(this.bokeh.mesh)}resetSubLayers(){this.flowPhase=0,this.nightMat.uniforms.uAlpha.value=0,this.clawMesh.visible=!1,this.clawMat.uniforms.uAlpha.value=0,this.clawMat.uniforms.uSwipe.value=0,this.clawMat.uniforms.uMicroMode.value=0,this.bokeh.reset()}trigger(e,t,c){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const t=e.breathFloor*e.breathBlend,c=Math.max(e.burstEnvelope,t*1.24);if(c<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const a=e.level>=3,s=e.level===4,T=s?1:a?.55:0,E=Math.min(e.dt,.05),U=1+1.2*Math.exp(-e.age*1.5);this.flowPhase+=E*U;const w=Math.max(2.4,e.visHalfW*2.48),b=Math.max(4.4,e.visHalfH*2.48);this.nightMesh.scale.set(w,b,1);const H=a?h.clamp(e.age/.22,0,1):0,q=a?.32:.14,f=Math.max(0,e.age-q),m=a&&e.age>3?(e.age-3)%4.2/1.85:9;let v=0,d=0;if(f>0&&f<1.45){const o=f/1.45;v=.14+(1-Math.pow(1-o,2.2))*1.95,d=Math.sin(o*Math.PI)*Math.max(e.burstEnvelope,.58)*(s?1.06:a?.9:.64)}else m<1&&(v=.16+m*1.88,d=Math.sin(m*Math.PI)*t*(s?.72:.54));this.nightMat.uniforms.uPhase.value=this.flowPhase,this.nightMat.uniforms.uAlpha.value=c*(s?1:a?.95:.84),this.nightMat.uniforms.uAspect.value=w/b,this.nightMat.uniforms.uPulseRad.value=v,this.nightMat.uniforms.uPulseStrength.value=d,this.nightMat.uniforms.uGather.value=H,this.nightMat.uniforms.uFlameGain.value=s?Math.max(e.burstEnvelope*1.18,t*1.28):a?Math.max(e.burstEnvelope*.92,t*.96):e.burstEnvelope*.42,this.nightMat.uniforms.uTierNorm.value=T;const D=a?.18:.08,p=e.age-D,u=s?3.35:a?2.7:1.55;let n=0,M=0,r=0,S=0,y=1;if(p>=0&&p<u){M=h.clamp(p/.36,0,1.5);const o=s?1.48:a?1.12:.58;r=h.clamp((p-o)/(u-o),0,1),n=(s?1.02:a?.92:.68)*(1-Math.pow(r,1.95))}else if(a&&e.age>u+.45){const o=e.age-(u+.45),P=2.45,N=Math.floor(o/P),g=o%P;g<.84&&(S=1,y=N%2===0?1:-1,M=h.clamp(g/.36,0,1.5),r=h.clamp((g-.26)/.58,0,1),n=(s?1.05:.84)*Math.min(1,t*1.55)*(1-Math.pow(r,1.6)))}if(this.clawMesh.visible=n>.008,this.clawMesh.visible){const o=Math.max(4.4,Math.min(e.visHalfW*3.15,e.visHalfH*2.15));this.clawMesh.scale.set(o,o,1),this.clawMat.uniforms.uPhase.value=this.flowPhase,this.clawMat.uniforms.uAlpha.value=n,this.clawMat.uniforms.uSwipe.value=M,this.clawMat.uniforms.uHeal.value=r,this.clawMat.uniforms.uOuterGain.value=s?1:a?.84:0,this.clawMat.uniforms.uWidthGain.value=s?1.14:a?.96:.7,this.clawMat.uniforms.uMicroMode.value=S,this.clawMat.uniforms.uMicroSide.value=y}const F=s?1:a?.72:.38,L=s?1:0;this.bokeh.setTier(F,L);const B=Math.max(e.burstEnvelope*.98,t*1.2)*(s?1.04:a?.88:.72),O=Math.min(1,e.age/.3);this.bokeh.update(this.flowPhase,B,O,e.visHalfW,e.visHalfH)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.bokeh.dispose();for(const e of this.disposables)e.dispose()}}export{ee as AbyssSealVfx};
