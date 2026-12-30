var f=Object.defineProperty;var p=(o,e,a)=>e in o?f(o,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):o[e]=a;var t=(o,e,a)=>p(o,typeof e!="symbol"?e+"":e,a);import{j as n,d as v,C as s,aP as c,M as m,P as d,ay as g,aa as A}from"./three-Dt-ddIHR.js";import{R as M,a as w,c as C,b}from"./riftboundShared-DNXFzyWk.js";import{al as h}from"./index-BZtfIRdb.js";import"./BgmPlayer-B3KQUpjw.js";const B=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${M}

  float bladeArc(vec2 p, vec2 center, float angle, float bend, float span, float width, float reveal) {
    vec2 q = rot2(angle) * (p - center);
    float curve = q.y - bend * q.x * q.x;
    float halfSpan = max(0.08, span * reveal);
    float taper = 1.0 - smoothstep(halfSpan * 0.18, halfSpan, abs(q.x));
    float w = max(0.0025, width * (0.28 + 0.72 * taper));
    float core = exp(-(curve * curve) / (w * w));
    float halo = exp(-(curve * curve) / (w * w * 18.0)) * 0.42;
    return (core + halo) * taper;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.05, 0.22, vUv.y);

    // Lower-left to upper-right forged furnace thermal draft
    vec2 draftUv = vec2(p.x * 2.1 - vUv.y * 0.9, vUv.y * 2.4 - uFlow * 0.46);
    float w1 = domainFbm(draftUv);
    float w2 = domainFbm(draftUv * 2.15 + vec2(w1 * 1.1, -uFlow * 0.32));
    float furnaceLift = (1.0 - smoothstep(0.02, 0.86, vUv.y)) * (0.48 + 0.52 * w2);
    float emberWave = pow(max(0.0001, 0.5 + 0.5 * sin(vUv.y * 7.5 - uFlow * 2.1 + w1 * 3.8)), 2.8);

    float diagMix = smoothstep(-0.38, 0.44, p.x * 0.72 + p.y * 0.48);
    vec3 heatTone = mix(uColA, uColB, diagMix * (0.34 + 0.48 * uDual));
    vec3 emberDeep = mix(uDeepBg, uColA * 0.24, furnaceLift * (0.58 + 0.26 * isT3));
    vec3 col = emberDeep * (0.78 + 0.20 * isT4);
    col += heatTone * furnaceLift * (0.20 + 0.26 * uBurst + 0.14 * emberWave * uBreath) * (0.65 + 0.45 * isT3);

    // Forged heat-shear haze streaks flanking card center (keep center 70% readable)
    float flank = smoothstep(0.16, 0.62, abs(p.x) / max(0.32, uAspect));
    float ribs = pow(max(0.0001, w2), 2.4) * flank * (0.26 + 0.48 * uBurst + 0.22 * emberWave);
    col += mix(uColA, uColB, 0.42 + 0.36 * uDual) * ribs * 0.48 * uiClear;

    // Asymmetric diagonal blade-cleave shock arcs (T2: 1 slash, T3: crossing twin, T4: triple forge climax)
    float s1Rev = smoothstep(0.0, 0.22, uAge);
    float s2Rev = smoothstep(0.07, 0.30, uAge);
    float s3Rev = smoothstep(0.14, 0.38, uAge);
    float impact = exp(-uAge * 2.65) * 1.18 + (0.14 + 0.08 * emberWave) * uBreath * isT3;
    float scaleX = max(0.46, uAspect * 1.16);
    vec2 sp = p - vec2(0.0, 0.06);
    float jitter1 = (w1 - 0.5) * 0.032;

    float arc1 = bladeArc(sp + vec2(0.0, jitter1), vec2(-0.02, -0.02), -0.62, 0.44, scaleX * 1.38, 0.011 + 0.005 * isT4, s1Rev);
    float arc2 = bladeArc(sp - vec2(0.0, jitter1), vec2(0.04, 0.10), 0.58, -0.38, scaleX * 1.24, 0.010, s2Rev) * isT3;
    float arc3 = bladeArc(sp + vec2(jitter1, 0.0), vec2(0.0, -0.14), -0.24, 0.56, scaleX * 1.44, 0.0085, s3Rev) * isT4;

    // T4 upper blazing crescent forge-flare crest
    vec2 cp = sp - vec2(0.0, 0.56);
    float crest = bladeArc(cp + vec2(0.0, jitter1 * 0.7), vec2(0.0, 0.0), 0.0, -1.05, scaleX * 0.92, 0.0075, s3Rev) * isT4;

    vec3 hotCore = vec3(1.0, 0.95, 0.84);
    col += mix(uColA, hotCore, clamp(arc1 * 0.52, 0.0, 0.85)) * arc1 * impact * 0.96 * uiClear;
    col += mix(uColB, hotCore, clamp(arc2 * 0.46, 0.0, 0.80)) * arc2 * impact * (0.78 + 0.28 * uDual) * uiClear;
    col += mix(mix(uColA, uColB, 0.5), hotCore, 0.42) * (arc3 * 0.82 + crest * 0.95) * (impact * 0.95 + 0.18 * emberWave * uBreath) * uiClear;

    // Brief sweeping diagonal anvil flash right at ignition
    float flashPos = mix(-1.2, 1.35, clamp(uAge / 0.42, 0.0, 1.0));
    float flashD = (sp.x * 0.78 - sp.y * 0.62) - flashPos;
    float flashBand = exp(-(flashD * flashD) / 0.042) * (1.0 - smoothstep(0.18, 0.48, uAge));
    col += mix(uColA, hotCore, 0.45) * flashBand * (0.48 + 0.42 * isT3);

    col = softShoulder(col, 0.48);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.66, 0.90, isT3 * 0.65 + isT4 * 0.35);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.95);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,x=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha, vStretch;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.74 : 0.42);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float speed = 0.28 + aAspect * 0.22;
    float t = fract(position.y + uFlow * speed + aPhase);
    float sway = sin(uFlow * 2.8 + aPhase * 18.85) * 0.065 * uHalfW;
    float diag = (t - 0.45) * 0.34 * uHalfW;
    vec3 wp = vec3(
      position.x * uHalfW + diag + sway,
      (t * 2.08 - 1.04) * uHalfH,
      position.z
    );
    float fade = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.68, 1.0, t));
    float flicker = 0.64 + 0.36 * sin(uFlow * 9.5 + aPhase * 31.4);
    vAlpha = uAlpha * vis * fade * flicker * (aFg > 0.5 ? 0.88 : 0.76);
    vColorMix = aColorMix;
    vStretch = 1.6 + aAspect * 1.4;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (0.72 + 0.38 * (1.0 - t)) * (4.8 / max(1.6, -mv.z)), 2.0, 34.0) * vis;
  }
`,F=`
  precision mediump float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha, vStretch;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    // Tilt sparks slightly right to follow upward-diagonal blast vector
    mat2 r = mat2(0.94, 0.34, -0.34, 0.94);
    p = r * p;
    vec2 q = vec2(p.x * vStretch, p.y);
    float d2 = dot(q, q);
    float core = exp(-d2 * 8.5);
    float halo = exp(-dot(p, p) * 3.6) * 0.42;
    float a = (core + halo) * vAlpha;
    if (a < 0.01) discard;
    vec3 tint = mix(uColA, uColB, smoothstep(0.32 - 0.14 * uDual, 0.78, vColorMix));
    vec3 hot = vec3(1.0, 0.95, 0.82);
    gl_FragColor = vec4(mix(tint, hot, core * 0.72), a);
  }
`;class T{constructor(){t(this,"root",new n);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const e=h("","rb_fury");this.quadMat=new v({vertexShader:w,fragmentShader:B,transparent:!0,depthWrite:!1,blending:c,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new s(e.colA)},uColB:{value:new s(e.colB)},uDeepBg:{value:new s(e.deepBg)}}}),this.quadMesh=new m(new d(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new v({vertexShader:x,fragmentShader:F,transparent:!0,depthWrite:!1,blending:g,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uDual:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:a},uColA:{value:new s(e.colA)},uColB:{value:new s(e.colB)}}}),this.motePoints=new A(C(60,48),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const a=h(e,"rb_fury");this.quadMat.uniforms.uColA.value.set(a.colA),this.quadMat.uniforms.uColB.value.set(a.colB),this.quadMat.uniforms.uDeepBg.value.set(a.deepBg),this.moteMat.uniforms.uColA.value.set(a.colA),this.moteMat.uniforms.uColB.value.set(a.colB);const l=a.isDual?1:0;this.quadMat.uniforms.uDual.value=l,this.moteMat.uniforms.uDual.value=l,this.hintApplied=!0}trigger(e,a,l){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(a),this.active=!0,this.level=e,this.quadMat.uniforms.uLevel.value=e,this.moteMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt)),l=.88+this.level*.14+Math.max(0,.45-e.age)*1.1;this.flow+=a*l;const u=Math.max(2.4,e.visHalfW*2.48),r=Math.max(4.4,e.visHalfH*2.48);this.quadMesh.scale.set(u,r,1);const i=b(this.level,e.burstEnvelope,e.breathFloor,e.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=e.age,this.quadMat.uniforms.uAlpha.value=i,this.quadMat.uniforms.uBurst.value=e.burstEnvelope,this.quadMat.uniforms.uBreath.value=e.breathBlend,this.quadMat.uniforms.uAspect.value=u/Math.max(.01,r),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=i*(this.level>=3?1:.56),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.08,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.06,!e.inBreathMode&&i<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{T as RiftboundFuryVfx};
