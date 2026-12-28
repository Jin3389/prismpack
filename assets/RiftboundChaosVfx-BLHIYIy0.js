var f=Object.defineProperty;var h=(o,e,a)=>e in o?f(o,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):o[e]=a;var t=(o,e,a)=>h(o,typeof e!="symbol"?e+"":e,a);import{j as p,d as r,C as s,aP as v,M as m,P as d,ay as c,aa as g}from"./three-CmCihHPk.js";import{R as A,a as M,c as w,b as C}from"./riftboundShared-DwLUQsvm.js";import{ak as n}from"./index-CLr32AHj.js";import"./BgmPlayer-B3KQUpjw.js";const b=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${A}

  float jaggedRift(vec2 p, vec2 origin, float angle, float len, float warpAmt, float seed, float openT) {
    vec2 q = rot2(angle) * (p - origin);
    float n1 = smoothNoise(vec2(q.y * 5.2 + seed, uFlow * 0.42));
    float n2 = smoothNoise(vec2(q.y * 12.8 - seed * 1.7, -uFlow * 0.78));
    float kink = (n1 - 0.5) * warpAmt + (n2 - 0.5) * warpAmt * 0.38;
    float d = abs(q.x - kink);
    float halfLen = max(0.08, len * openT);
    float span = 1.0 - smoothstep(halfLen * 0.25, halfLen, abs(q.y));
    float w = max(0.0022, (0.009 + 0.008 * uBurst) * span);
    float core = exp(-(d * d) / (w * w));
    float shearGlow = exp(-(d * d) / (w * w * 24.0)) * 0.48;
    return (core + shearGlow) * span;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    vec2 sp = p - vec2(0.04, 0.06);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.06, 0.22, vUv.y);

    // Zero-atan algebraic rotational shear creating subtle deep-void vortex tendrils
    float r = length(sp);
    vec2 swirlP = rot2(1.45 / (0.58 + r * 1.55) - uFlow * 0.32) * sp;
    float f1 = domainFbm(swirlP * 2.4 + vec2(uFlow * 0.18, -uFlow * 0.14));
    float f2 = domainFbm(swirlP * 4.3 + vec2(-f1 * 1.45, f1 * 1.15));
    float tendril = pow(max(0.0001, abs(f1 - f2) * 2.15), 1.85) * smoothstep(0.10, 0.48, r) * (1.0 - smoothstep(0.68, 1.32, r));

    // Escalating OLED pure abyssal violet-black across T2 -> T3 -> T4
    vec3 abyss = mix(uDeepBg, vec3(0.010, 0.002, 0.020), isT3 * 0.5 + isT4 * 0.42);
    vec3 col = abyss + uColA * f2 * (1.0 - smoothstep(0.15, 1.18, r)) * 0.10;
    float pulseWave = 0.68 + 0.32 * sin(r * 11.0 - uFlow * 2.6 + f1 * 4.2);
    col += mix(uColA, uColB, smoothstep(0.28, 0.78, f1)) * tendril * (0.48 + 0.55 * uBurst + 0.20 * pulseWave * uBreath) * (0.55 + 0.55 * isT3) * uiClear;

    // Asymmetric fractured reality rifts tearing upper-right -> lower-left
    float open1 = smoothstep(0.0, 0.24, uAge);
    float open2 = smoothstep(0.08, 0.34, uAge);
    float riftEnergy = 0.48 + 0.92 * exp(-uAge * 2.1) + 0.22 * pulseWave * uBreath * isT3;

    float mainRift = jaggedRift(sp, vec2(0.06, 0.04), -0.44, 0.96, 0.19, 1.7, open1);
    float mainShift = jaggedRift(sp + vec2(0.022, -0.010), vec2(0.06, 0.04), -0.44, 0.92, 0.19, 1.7, open1);
    float branchRift = jaggedRift(sp, vec2(-0.18, 0.20), 0.38, 0.62, 0.15, 6.3, open2) * isT3;
    float counterRift = jaggedRift(sp, vec2(0.20, -0.18), 0.74, 0.68, 0.17, 11.4, open2) * isT4;

    // Subtle prismatic aberration split along outer shear edge (magenta/violet or dual-domain uColB)
    vec3 prismSplit = mix(vec3(0.95, 0.38, 0.88), uColB, 0.55 + 0.40 * uDual);
    vec3 paleCore = vec3(0.97, 0.92, 1.0);
    col += mix(uColA, paleCore, clamp(mainRift * 0.58, 0.0, 0.86)) * mainRift * riftEnergy * 0.86 * uiClear;
    col += prismSplit * max(0.0, mainShift - mainRift * 0.45) * riftEnergy * 0.78 * uiClear;
    col += mix(uColB, paleCore, 0.34) * branchRift * riftEnergy * (0.68 + 0.26 * uDual) * uiClear;
    col += mix(uColA, uColB, 0.62) * counterRift * riftEnergy * 0.84 * uiClear;

    // Sharp implosion halo snap at start of T3/T4 reveal
    float snapR = mix(0.92, 0.22, smoothstep(0.0, 0.22, uAge)) + smoothstep(0.22, 0.72, uAge) * 0.88;
    float dSnap = abs(r - snapR + (f1 - 0.5) * 0.14);
    float snap = exp(-(dSnap * dSnap) / 0.00065) * (1.0 - smoothstep(0.30, 0.74, uAge)) * (0.45 + 0.55 * isT3);
    col += mix(uColB, paleCore, 0.42) * snap * 0.72;

    col = softShoulder(col, 0.46);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.76, 0.97, isT3 * 0.58 + isT4 * 0.42);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.98);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,B=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha, vAngle;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.76 : 0.44);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float orbit = aPhase * 6.28318 + uFlow * (0.42 + aAspect * 0.34) * (mod(floor(aPhase * 100.0), 2.0) < 0.5 ? 1.0 : -1.0);
    float radialCycle = fract(position.y - uFlow * 0.14 + aPhase);
    float rad = aFg > 0.5 ? (0.76 + aPhase * 0.24) : (0.28 + radialCycle * 0.86);
    float jitter = sin(uFlow * 7.8 + aPhase * 43.0) * 0.045;
    vec3 wp = vec3(
      (cos(orbit) * rad + jitter) * uHalfW,
      (sin(orbit) * rad * 0.88 - jitter) * uHalfH + 0.06,
      position.z
    );
    float fade = aFg > 0.5 ? 0.86 : smoothstep(0.0, 0.16, radialCycle) * (1.0 - smoothstep(0.78, 1.0, radialCycle));
    float glitchFlicker = 0.45 + 0.55 * step(0.18, fract(sin(floor(uFlow * 5.0 + aPhase * 23.0) * 78.233) * 43758.545));
    vAlpha = uAlpha * vis * fade * (0.65 + 0.35 * glitchFlicker);
    vColorMix = aColorMix;
    vAngle = orbit * 1.7 + aPhase * 5.0;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (0.66 + 0.44 * aAspect) * (4.8 / max(1.6, -mv.z)), 2.5, 32.0) * vis;
  }
`,y=`
  precision mediump float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha, vAngle;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float c = cos(vAngle), s = sin(vAngle);
    vec2 q = mat2(c, -s, s, c) * p;
    // Asymmetric razor shard wedge silhouette
    float d = max(abs(q.x) * 1.95 + q.y * 0.65, -q.y * 1.45 + abs(q.x) * 0.42);
    float shard = 1.0 - smoothstep(0.28, 0.62, d);
    float glow = exp(-dot(p, p) * 4.0) * 0.38;
    float a = (shard * 0.90 + glow) * vAlpha;
    if (a < 0.01) discard;
    vec3 tint = mix(uColA, uColB, smoothstep(0.30 - 0.14 * uDual, 0.74, vColorMix));
    gl_FragColor = vec4(mix(tint, vec3(0.98, 0.91, 1.0), shard * 0.45), a);
  }
`;class S{constructor(){t(this,"root",new p);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const e=n("","rb_chaos");this.quadMat=new r({vertexShader:M,fragmentShader:b,transparent:!0,depthWrite:!1,blending:v,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new s(e.colA)},uColB:{value:new s(e.colB)},uDeepBg:{value:new s(e.deepBg)}}}),this.quadMesh=new m(new d(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new r({vertexShader:B,fragmentShader:y,transparent:!0,depthWrite:!1,blending:c,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uDual:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:a},uColA:{value:new s(e.colA)},uColB:{value:new s(e.colB)}}}),this.motePoints=new g(w(58,46),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const a=n(e,"rb_chaos");this.quadMat.uniforms.uColA.value.set(a.colA),this.quadMat.uniforms.uColB.value.set(a.colB),this.quadMat.uniforms.uDeepBg.value.set(a.deepBg),this.moteMat.uniforms.uColA.value.set(a.colA),this.moteMat.uniforms.uColB.value.set(a.colB);const l=a.isDual?1:0;this.quadMat.uniforms.uDual.value=l,this.moteMat.uniforms.uDual.value=l,this.hintApplied=!0}trigger(e,a,l){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(a),this.active=!0,this.level=e,this.quadMat.uniforms.uLevel.value=e,this.moteMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt));this.flow+=a*(.82+this.level*.14);const l=Math.max(2.4,e.visHalfW*2.48),u=Math.max(4.4,e.visHalfH*2.48);this.quadMesh.scale.set(l,u,1);const i=C(this.level,e.burstEnvelope,e.breathFloor,e.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=e.age,this.quadMat.uniforms.uAlpha.value=i,this.quadMat.uniforms.uBurst.value=e.burstEnvelope,this.quadMat.uniforms.uBreath.value=e.breathBlend,this.quadMat.uniforms.uAspect.value=l/Math.max(.01,u),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=i*(this.level>=3?1:.56),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.08,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.05,!e.inBreathMode&&i<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{S as RiftboundChaosVfx};
