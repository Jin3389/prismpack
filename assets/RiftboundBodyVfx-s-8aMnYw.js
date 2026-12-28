var h=Object.defineProperty;var n=(o,e,a)=>e in o?h(o,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):o[e]=a;var t=(o,e,a)=>n(o,typeof e!="symbol"?e+"":e,a);import{j as p,d as r,C as l,aP as f,M as d,P as m,ay as c,aa as g}from"./three-CmCihHPk.js";import{R as A,a as M,c as w,b as y}from"./riftboundShared-BCKj5_S4.js";import{ak as v}from"./index-tS4_NvON.js";import"./BgmPlayer-B3KQUpjw.js";const C=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${A}

  float dryFissure(vec2 p, vec2 root, float angle, float reach, float seed) {
    vec2 q = rot2(angle) * (p - root);
    float step1 = smoothNoise(vec2(q.y * 6.4 + seed, 1.3));
    float step2 = smoothNoise(vec2(q.y * 14.5 - seed, 4.7));
    float offset = (step1 - 0.5) * 0.14 + (step2 - 0.5) * 0.055;
    float d = abs(q.x - offset);
    float span = smoothstep(-0.02, 0.06, q.y) * (1.0 - smoothstep(reach * 0.42, reach, q.y));
    float core = exp(-(d * d) / 0.000085);
    float mineralBed = exp(-(d * d) / 0.0028) * 0.36;
    return (core + mineralBed) * span;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.04, 0.18, vUv.y);

    // Strictly MATTE charred-basalt & dry ochre horizon dust haze (zero glossy wet specular)
    float horizon = 1.0 - smoothstep(0.0, 0.72, vUv.y);
    float gustL = domainFbm(vec2(p.x * 1.9 + uFlow * 0.24, vUv.y * 2.5 - uFlow * 0.16));
    float gustR = domainFbm(vec2(p.x * 2.6 - uFlow * 0.20, vUv.y * 3.1 - uFlow * 0.22));
    float dustPlume = clamp(gustL * 0.56 + gustR * 0.44, 0.0, 1.0) * horizon;
    vec3 dryCharcoal = vec3(0.045, 0.028, 0.016);
    vec3 col = mix(uDeepBg, dryCharcoal + uColA * 0.13, dustPlume * (0.72 + 0.22 * isT3));

    // Asynchronous upward martial ki pressure bands along outer flanks
    float flank = smoothstep(0.18, 0.68, abs(p.x) / max(0.32, uAspect));
    float riseWave = pow(max(0.0001, 0.5 + 0.5 * sin(vUv.y * 6.2 - uFlow * 1.75 + gustL * 2.8)), 2.4);
    vec3 auraCol = mix(uColA, uColB, smoothstep(0.35, 0.78, vUv.y) * (0.36 + 0.50 * uDual));
    col += auraCol * flank * dustPlume * (0.30 + 0.34 * uBurst + 0.18 * riseWave * uBreath) * (0.65 + 0.40 * isT3);

    // Grounded dry self-illuminated magma-bronze tectonic fissures radiating up from bottom flanks
    float crackRev = smoothstep(0.04, 0.28, uAge);
    float pulseGlow = 0.62 + 0.58 * exp(-uAge * 1.9) + 0.20 * riseWave * uBreath;
    float edgeX = max(0.28, uAspect * 0.64);
    float f1 = dryFissure(p, vec2(-edgeX * 0.62, -0.96), -0.34, 0.76 * crackRev, 2.1);
    float f2 = dryFissure(p, vec2(edgeX * 0.64, -0.96), 0.36, 0.78 * crackRev, 5.8);
    float f3 = dryFissure(p, vec2(-edgeX * 0.24, -0.98), -0.14, 0.56 * crackRev, 9.4) * isT3;
    float f4 = dryFissure(p, vec2(edgeX * 0.26, -0.98), 0.18, 0.58 * crackRev, 13.2) * isT3;
    float fTop = (dryFissure(p, vec2(-edgeX * 0.96, -0.18), -0.82, 0.52 * crackRev, 17.1)
                + dryFissure(p, vec2(edgeX * 0.96, -0.14), 0.80, 0.52 * crackRev, 21.4)) * isT4;

    vec3 dryAmber = vec3(0.99, 0.87, 0.62);
    col += mix(uColA, dryAmber, 0.42) * (f1 + f4) * pulseGlow * 0.82 * uiClear;
    col += mix(uColB, dryAmber, 0.36 - 0.16 * uDual) * (f2 + f3) * pulseGlow * (0.76 + 0.22 * uDual) * uiClear;
    col += mix(uColA, uColB, 0.5) * fTop * pulseGlow * 0.74 * uiClear;

    // Open broken lateral shockwave bracket arcs (0.10s heavy suction -> explosive punch, no closed ring)
    vec2 sp = (p - vec2(0.0, 0.02)) * vec2(1.0, 0.82);
    float r = length(sp);
    float punchT = clamp((uAge - 0.06) / 0.58, 0.0, 1.0);
    float shockR1 = mix(0.20, 1.18, 1.0 - pow(max(0.0001, 1.0 - punchT), 2.8));
    float sideMask = smoothstep(0.28, 0.72, abs(sp.x) / max(0.08, r));
    float rough = (gustR - 0.5) * 0.045;
    float wd1 = r - shockR1 + rough;
    float wave1 = exp(-(wd1 * wd1) / 0.0015) * sideMask * (1.0 - smoothstep(0.28, 0.66, punchT));
    float punchT2 = clamp((uAge - 0.16) / 0.64, 0.0, 1.0);
    float shockR2 = mix(0.22, 1.32, 1.0 - pow(max(0.0001, 1.0 - punchT2), 2.5));
    float wd2 = r - shockR2 - rough;
    float wave2 = exp(-(wd2 * wd2) / 0.0019) * sideMask * (1.0 - smoothstep(0.32, 0.72, punchT2)) * isT3;

    col += mix(uColA, dryAmber, 0.45) * wave1 * (0.86 + 0.28 * isT4);
    col += mix(uColB, dryAmber, 0.35) * wave2 * 0.72;

    col = softShoulder(col, 0.48);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.68, 0.91, isT3 * 0.62 + isT4 * 0.38);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.95);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,b=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha, vAngle;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.72 : 0.40);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float speed = 0.12 + aAspect * 0.09;
    float linT = fract(position.y + uFlow * speed + aPhase);
    // Heavy drag deceleration curve evoking basalt mineral flakes lifted by a tremor
    float t = 1.0 - pow(max(0.0001, 1.0 - linT), 1.65);
    float spread = sign(position.x + 0.001) * t * 0.18 * uHalfW;
    vec3 wp = vec3(
      position.x * uHalfW + spread,
      (t * 1.98 - 1.02) * uHalfH,
      position.z
    );
    float fade = smoothstep(0.0, 0.12, linT) * (1.0 - smoothstep(0.72, 1.0, linT));
    float glow = 0.66 + 0.34 * sin(uFlow * 3.1 + aPhase * 19.2);
    vAlpha = uAlpha * vis * fade * glow * (aFg > 0.5 ? 0.84 : 0.74);
    vColorMix = aColorMix;
    vAngle = aPhase * 6.28318 + uFlow * (0.45 + aAspect * 0.35);
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (0.76 + 0.34 * aAspect) * (4.8 / max(1.6, -mv.z)), 2.5, 30.0) * vis;
  }
`,B=`
  precision mediump float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha, vAngle;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float c = cos(vAngle), s = sin(vAngle);
    vec2 q = abs(mat2(c, -s, s, c) * p);
    // Chunky beveled mineral/mica flake silhouette (dry bronze spark)
    float oct = max(max(q.x * 1.25, q.y * 1.55), (q.x + q.y) * 0.96);
    float chip = 1.0 - smoothstep(0.42, 0.66, oct);
    float rim = exp(-dot(p, p) * 4.4) * 0.32;
    float a = (chip * 0.88 + rim) * vAlpha;
    if (a < 0.01) discard;
    vec3 tint = mix(uColA, uColB, smoothstep(0.34 - 0.16 * uDual, 0.78, vColorMix));
    gl_FragColor = vec4(mix(tint, vec3(0.99, 0.90, 0.70), chip * 0.38), a);
  }
`;class k{constructor(){t(this,"root",new p);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const e=v("","rb_body");this.quadMat=new r({vertexShader:M,fragmentShader:C,transparent:!0,depthWrite:!1,blending:f,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new l(e.colA)},uColB:{value:new l(e.colB)},uDeepBg:{value:new l(e.deepBg)}}}),this.quadMesh=new d(new m(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new r({vertexShader:b,fragmentShader:B,transparent:!0,depthWrite:!1,blending:c,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uDual:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:a},uColA:{value:new l(e.colA)},uColB:{value:new l(e.colB)}}}),this.motePoints=new g(w(54,42),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const a=v(e,"rb_body");this.quadMat.uniforms.uColA.value.set(a.colA),this.quadMat.uniforms.uColB.value.set(a.colB),this.quadMat.uniforms.uDeepBg.value.set(a.deepBg),this.moteMat.uniforms.uColA.value.set(a.colA),this.moteMat.uniforms.uColB.value.set(a.colB);const s=a.isDual?1:0;this.quadMat.uniforms.uDual.value=s,this.moteMat.uniforms.uDual.value=s,this.hintApplied=!0}trigger(e,a,s){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(a),this.active=!0,this.level=e,this.quadMat.uniforms.uLevel.value=e,this.moteMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt));this.flow+=a*(.68+this.level*.12);const s=Math.max(2.4,e.visHalfW*2.48),i=Math.max(4.4,e.visHalfH*2.48);this.quadMesh.scale.set(s,i,1);const u=y(this.level,e.burstEnvelope,e.breathFloor,e.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=e.age,this.quadMat.uniforms.uAlpha.value=u,this.quadMat.uniforms.uBurst.value=e.burstEnvelope,this.quadMat.uniforms.uBreath.value=e.breathBlend,this.quadMat.uniforms.uAspect.value=s/Math.max(.01,i),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=u*(this.level>=3?1:.54),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.04,!e.inBreathMode&&u<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{k as RiftboundBodyVfx};
