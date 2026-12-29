var p=Object.defineProperty;var n=(i,e,a)=>e in i?p(i,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):i[e]=a;var t=(i,e,a)=>n(i,typeof e!="symbol"?e+"":e,a);import{j as m,d as r,C as o,aP as v,M as f,P as d,ay as c,aa as g}from"./three-CmCihHPk.js";import{R as A,a as w,c as M,b}from"./riftboundShared-aLY72Q4q.js";import{al as h}from"./index-BI8kUDR1.js";import"./BgmPlayer-B3KQUpjw.js";const x=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${A}

  float silkRibbon(vec2 p, float phase, float freq, float amp, float width, float yShift, float shimmer) {
    float curve = p.y - yShift + p.x * 0.42 - sin(p.x * freq + phase) * amp - cos(p.x * freq * 1.7 - phase * 0.65) * amp * 0.34;
    float fold = exp(-(curve * curve) / max(0.0004, width * width));
    float ridge = exp(-(curve * curve) / max(0.00005, width * width * 0.09)) * 0.62;
    float travel = 0.62 + 0.38 * sin(p.x * 3.4 - uFlow * 1.25 + shimmer);
    return (fold * 0.56 + ridge) * travel;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.06, 0.24, vUv.y);

    // Serene celadon-obsidian sanctuary with gentle watercolor mist wash (OLED black escalation)
    vec2 mistUv = vec2(p.x * 1.55 - uFlow * 0.14, p.y * 1.35 + uFlow * 0.08);
    float m1 = domainFbm(mistUv);
    float m2 = domainFbm(mistUv * 1.9 + vec2(m1 * 0.9, -m1 * 0.6));
    float vignette = 1.0 - smoothstep(0.18, 1.28, length(p * vec2(0.95 / max(0.35, uAspect), 0.85)));
    vec3 deepTone = mix(uDeepBg * 1.15, vec3(0.008, 0.024, 0.019), isT4 * 0.55);
    vec3 col = mix(deepTone, uColA * 0.17, m2 * vignette * (0.48 + 0.16 * isT3));

    // Upper-left to lower-right flowing spirit-mist silk ribbons
    float r1 = silkRibbon(p, uFlow * 0.72, 2.35, 0.17, 0.095, 0.28, 0.0);
    float r2 = silkRibbon(p, uFlow * 0.58 + 2.1, 2.05, 0.21, 0.115, -0.18, 2.4) * (0.35 + 0.65 * isT3);
    float r3 = silkRibbon(p, uFlow * 0.86 + 4.3, 2.85, 0.14, 0.062, 0.06, 4.7) * isT4;
    float breathGlow = 0.72 + 0.36 * uBurst + 0.12 * uBreath;

    vec3 mistWhite = vec3(0.92, 0.99, 0.96);
    col += mix(uColA, mistWhite, 0.22) * r1 * 0.44 * breathGlow * uiClear;
    col += mix(uColB, mistWhite, 0.26 - 0.10 * uDual) * r2 * (0.38 + 0.18 * uDual) * breathGlow * uiClear;
    col += mix(mix(uColA, uColB, 0.55), mistWhite, 0.36) * r3 * 0.52 * breathGlow * uiClear;

    // Hair-fine partial jade wind-crescent arc dissolving softly at both tips (no closed LED ring)
    float arcR = min(uAspect * 0.92, 0.66);
    vec2 ap = rot2(-0.48 + sin(uFlow * 0.35) * 0.06) * (p - vec2(0.0, 0.07));
    float dRing = abs(length(ap) - arcR);
    float topHalf = smoothstep(-0.18 * arcR, 0.46 * arcR, ap.y);
    float sideFade = 1.0 - smoothstep(0.62 * arcR, 0.98 * arcR, abs(ap.x));
    float hairArc = exp(-(dRing * dRing) / 0.000042) * topHalf * sideFade;
    float arcHalo = exp(-(dRing * dRing) / 0.0018) * topHalf * sideFade * 0.32;
    float waveShimmer = 0.70 + 0.30 * sin(ap.x * 8.0 - uFlow * 1.9);
    col += mix(uColA, mistWhite, 0.48) * (hairArc * 0.92 + arcHalo) * waveShimmer * (0.28 + 0.58 * isT3 + 0.34 * isT4);

    // Opposite subtle counter-arc for T4 / dual-domain yin-yang balance
    float botHalf = smoothstep(-0.14 * arcR, 0.44 * arcR, -ap.y);
    float hairArc2 = exp(-(dRing * dRing) / 0.000048) * botHalf * sideFade * max(isT4, uDual * isT3 * 0.75);
    col += mix(uColB, mistWhite, 0.40) * hairArc2 * 0.78 * waveShimmer * uiClear;

    // Opening ink-ripple wave expanding gently across the veil
    float rippleR = mix(0.14, 1.38, 1.0 - pow(max(0.0001, 1.0 - clamp(uAge / 0.85, 0.0, 1.0)), 2.2));
    float dRip = abs(length(p - vec2(0.0, 0.06)) - rippleR);
    float ripple = exp(-(dRip * dRip) / 0.0014) * (1.0 - smoothstep(0.25, 0.86, uAge));
    col += mix(uColA, uColB, 0.35 * uDual) * ripple * (0.50 + 0.32 * isT3);

    col = softShoulder(col, 0.42);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.68, 0.93, isT3 * 0.62 + isT4 * 0.38);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.96);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,C=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha, vAngle, vAspect;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.72 : 0.40);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float speed = 0.09 + aAspect * 0.06;
    float t = fract(position.y - uFlow * speed + aPhase);
    float driftX = fract((position.x * 0.5 + 0.5) + uFlow * (0.06 + aPhase * 0.05) + sin(uFlow * 1.15 + aPhase * 12.56) * 0.09);
    vec3 wp = vec3(
      (driftX * 2.12 - 1.06) * uHalfW,
      (t * 2.08 - 1.04) * uHalfH,
      position.z
    );
    float fade = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.80, 1.0, t));
    float glint = 0.68 + 0.32 * sin(uFlow * 2.4 + aPhase * 21.0);
    vAlpha = uAlpha * vis * fade * glint * (aFg > 0.5 ? 0.84 : 0.70);
    vColorMix = aColorMix;
    vAngle = aPhase * 6.28318 + sin(uFlow * 1.4 + aPhase * 9.0) * 0.95;
    vAspect = 1.45 + aAspect * 1.05;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (0.85 + 0.25 * aAspect) * (4.8 / max(1.6, -mv.z)), 3.0, 36.0) * vis;
  }
`,F=`
  precision mediump float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha, vAngle, vAspect;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float c = cos(vAngle), s = sin(vAngle);
    vec2 q = mat2(c, -s, s, c) * p;
    // Soft tapered willow-leaf / spirit-petal silhouette with individual aspect
    float curve = q.y - 0.22 * q.x * q.x;
    float width = (1.0 - q.x * q.x) * (0.48 / max(1.0, vAspect));
    float leaf = (1.0 - smoothstep(max(0.02, width * 0.45), max(0.08, width + 0.14), abs(curve)))
               * (1.0 - smoothstep(0.55, 0.96, abs(q.x)));
    float midrib = exp(-curve * curve * 48.0) * leaf * 0.45;
    float halo = exp(-dot(p, p) * 4.2) * 0.26;
    float a = (leaf * 0.82 + halo) * vAlpha;
    if (a < 0.01) discard;
    vec3 tint = mix(uColA, uColB, smoothstep(0.36 - 0.16 * uDual, 0.80, vColorMix));
    gl_FragColor = vec4(mix(tint, vec3(0.94, 1.0, 0.97), midrib + 0.16), a);
  }
`;class P{constructor(){t(this,"root",new m);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const e=h("","rb_calm");this.quadMat=new r({vertexShader:w,fragmentShader:x,transparent:!0,depthWrite:!1,blending:v,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new o(e.colA)},uColB:{value:new o(e.colB)},uDeepBg:{value:new o(e.deepBg)}}}),this.quadMesh=new f(new d(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new r({vertexShader:C,fragmentShader:F,transparent:!0,depthWrite:!1,blending:c,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uDual:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:a},uColA:{value:new o(e.colA)},uColB:{value:new o(e.colB)}}}),this.motePoints=new g(M(52,40),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const a=h(e,"rb_calm");this.quadMat.uniforms.uColA.value.set(a.colA),this.quadMat.uniforms.uColB.value.set(a.colB),this.quadMat.uniforms.uDeepBg.value.set(a.deepBg),this.moteMat.uniforms.uColA.value.set(a.colA),this.moteMat.uniforms.uColB.value.set(a.colB);const l=a.isDual?1:0;this.quadMat.uniforms.uDual.value=l,this.moteMat.uniforms.uDual.value=l,this.hintApplied=!0}trigger(e,a,l){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(a),this.active=!0,this.level=e,this.quadMat.uniforms.uLevel.value=e,this.moteMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt));this.flow+=a*(.62+this.level*.1);const l=Math.max(2.4,e.visHalfW*2.48),u=Math.max(4.4,e.visHalfH*2.48);this.quadMesh.scale.set(l,u,1);const s=b(this.level,e.burstEnvelope,e.breathFloor,e.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=e.age,this.quadMat.uniforms.uAlpha.value=s,this.quadMat.uniforms.uBurst.value=e.burstEnvelope,this.quadMat.uniforms.uBreath.value=e.breathBlend,this.quadMat.uniforms.uAspect.value=l/Math.max(.01,u),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=s*(this.level>=3?1:.52),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.04,!e.inBreathMode&&s<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{P as RiftboundCalmVfx};
