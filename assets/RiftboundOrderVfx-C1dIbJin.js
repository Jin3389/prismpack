var n=Object.defineProperty;var h=(o,a,e)=>a in o?n(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var t=(o,a,e)=>h(o,typeof a!="symbol"?a+"":a,e);import{j as d,d as r,C as s,aP as f,M as v,P as m,ay as c,aa as x}from"./three-BGhJ2h_g.js";import{R as M,a as A,c as g,b as w}from"./riftboundShared-C5d4jhMN.js";import{al as p}from"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";const y=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${M}

  float tyndallBeam(vec2 p, vec2 apex, float slope, float width, float phase) {
    float drop = max(0.05, apex.y - p.y);
    float fanX = (p.x - apex.x) / (0.55 + drop * 0.85) - slope;
    float spread = width * (0.65 + drop * 0.55);
    float beam = exp(-(fanX * fanX) / max(0.0008, spread * spread));
    float vert = (1.0 - smoothstep(apex.y - 0.16, apex.y + 0.08, p.y)) * smoothstep(-1.02, 0.35, p.y);
    float sway = 0.72 + 0.28 * sin(uFlow * 0.95 + phase + drop * 2.2);
    return beam * vert * sway;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.06, 0.22, vUv.y);

    // Warm ivory-obsidian cathedral velvet sky with calm upper zenith bloom
    vec2 apex = vec2(0.0, 1.18);
    float distZenith = length((p - vec2(0.0, 0.82)) * vec2(0.9 / max(0.35, uAspect), 1.0));
    float dustCloud = domainFbm(vec2(p.x * 1.8, p.y * 1.4 + uFlow * 0.11));
    vec3 col = mix(uDeepBg, uColA * 0.22, exp(-distZenith * distZenith * 1.8) * (0.62 + 0.24 * isT3));
    col += uColA * dustCloud * exp(-distZenith * distZenith * 1.3) * 0.10;

    // Asymmetric fanned Tyndall cathedral light columns flanking the portrait card
    float bL1 = tyndallBeam(p, apex, -0.34, 0.11, 0.4);
    float bL2 = tyndallBeam(p, apex, -0.17, 0.075, 1.9) * (0.38 + 0.62 * isT3);
    float bR1 = tyndallBeam(p, apex, 0.32, 0.115, 3.1);
    float bR2 = tyndallBeam(p, apex, 0.16, 0.072, 4.6) * (0.38 + 0.62 * isT3);
    float bOuter = (tyndallBeam(p, apex, -0.52, 0.085, 5.4) + tyndallBeam(p, apex, 0.50, 0.085, 2.7)) * isT4;

    float lift = 0.68 + 0.46 * uBurst + 0.14 * uBreath;
    vec3 ivory = vec3(1.0, 0.97, 0.88);
    float dustGrain = 0.78 + 0.22 * dustCloud;
    col += mix(uColA, ivory, 0.34) * (bL1 + bR2) * 0.46 * lift * dustGrain * uiClear;
    col += mix(uColB, ivory, 0.38 - 0.18 * uDual) * (bR1 + bL2) * (0.40 + 0.16 * uDual) * lift * dustGrain * uiClear;
    col += mix(mix(uColA, uColB, 0.5), ivory, 0.48) * bOuter * 0.48 * lift * uiClear;

    // Crisp soaring pointed lancet archway crown hovering delicately above the card top margin
    float maxR = min(uAspect * 0.86, 0.60);
    vec2 cp = (p - vec2(0.0, 0.62)) / max(0.05, maxR);
    float lancetY = 0.44 - abs(cp.x) * 0.92 - cp.x * cp.x * 0.22;
    float dLancet = abs(cp.y - lancetY);
    float lancetSpan = 1.0 - smoothstep(0.46, 0.86, abs(cp.x));
    float lancetLine = exp(-(dLancet * dLancet) / 0.00022) * lancetSpan;
    float lancetGlow = exp(-(dLancet * dLancet) / 0.0045) * lancetSpan * 0.34;
    float crownVis = 0.22 + 0.62 * isT3 + 0.38 * isT4;
    col += mix(uColA, ivory, 0.54) * (lancetLine + lancetGlow) * crownVis * lift;

    // T4 secondary nested inner sovereign diamond spire
    float spireD = abs(abs(cp.x) * 1.55 + abs(cp.y - 0.18) - 0.22);
    float spire = (exp(-(spireD * spireD) / 0.00018) + exp(-(spireD * spireD) / 0.0038) * 0.30) * isT4;
    col += mix(uColB, ivory, 0.58) * spire * 0.92 * lift;

    // Hair-fine partial zenith corona arc (open bottom so zero LED ring feel)
    vec2 hp = p - vec2(0.0, 0.08);
    float dCorona = abs(length(hp) - maxR * 1.08);
    float upperMask = smoothstep(0.06, 0.56, hp.y / max(0.08, maxR));
    float shimmer = 0.74 + 0.26 * sin(hp.x * 9.0 + uFlow * 1.4);
    col += mix(uColA, ivory, 0.46) * exp(-(dCorona * dCorona) / 0.000046) * upperMask * shimmer * (0.20 + 0.56 * isT3 + 0.35 * isT4);

    // Majestic downward curtain pulse on reveal
    float sweepY = mix(1.05, -0.92, clamp(uAge / 0.56, 0.0, 1.0));
    float sweepD = p.y - sweepY;
    float curtain = exp(-(sweepD * sweepD) / 0.036) * (1.0 - smoothstep(0.24, 0.62, uAge));
    col += mix(uColA, ivory, 0.56) * curtain * (0.36 + 0.30 * isT3) * uiClear;

    col = softShoulder(col, 0.46);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.64, 0.89, isT3 * 0.62 + isT4 * 0.38);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.95);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,C=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha, vIsStar;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.74 : 0.40);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float speed = 0.055 + aAspect * 0.045;
    float t = fract(position.y - uFlow * speed + aPhase);
    float sway = sin(uFlow * 0.85 + aPhase * 15.7) * 0.04 * uHalfW;
    vec3 wp = vec3(
      position.x * uHalfW + sway,
      (t * 2.06 - 1.03) * uHalfH,
      position.z
    );
    // Brighten motes passing inside sunlit lateral corridors
    float beamCoupled = 0.52 + 0.48 * smoothstep(0.18, 0.72, abs(position.x));
    float fade = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.84, 1.0, t));
    float twinkle = 0.58 + 0.42 * sin(uFlow * 3.8 + aPhase * 27.3);
    vAlpha = uAlpha * vis * fade * twinkle * beamCoupled * (aFg > 0.5 ? 0.88 : 0.76);
    vColorMix = aColorMix;
    vIsStar = step(0.62, aPhase);
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (vIsStar > 0.5 ? 1.15 : 0.74) * (4.8 / max(1.6, -mv.z)), 2.5, 30.0) * vis;
  }
`,b=`
  precision mediump float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha, vIsStar;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
    float star = exp(-(p.x * 7.2 + p.y * 1.4)) + exp(-(p.y * 7.2 + p.x * 1.4));
    float bokeh = 1.0 - smoothstep(0.18, 0.76, length(p));
    float shape = mix(bokeh * 0.78, star * 0.72, vIsStar) + exp(-dot(p, p) * 4.5) * 0.36;
    float a = shape * vAlpha;
    if (a < 0.01) discard;
    vec3 tint = mix(uColA, uColB, smoothstep(0.38 - 0.18 * uDual, 0.82, vColorMix));
    gl_FragColor = vec4(mix(tint, vec3(1.0, 0.98, 0.91), 0.52), a);
  }
`;class q{constructor(){t(this,"root",new d);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const a=p("","rb_order");this.quadMat=new r({vertexShader:A,fragmentShader:y,transparent:!0,depthWrite:!1,blending:f,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new s(a.colA)},uColB:{value:new s(a.colB)},uDeepBg:{value:new s(a.deepBg)}}}),this.quadMesh=new v(new m(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const e=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new r({vertexShader:C,fragmentShader:b,transparent:!0,depthWrite:!1,blending:c,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uDual:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:e},uColA:{value:new s(a.colA)},uColB:{value:new s(a.colB)}}}),this.motePoints=new x(g(56,44),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(a=""){const e=p(a,"rb_order");this.quadMat.uniforms.uColA.value.set(e.colA),this.quadMat.uniforms.uColB.value.set(e.colB),this.quadMat.uniforms.uDeepBg.value.set(e.deepBg),this.moteMat.uniforms.uColA.value.set(e.colA),this.moteMat.uniforms.uColB.value.set(e.colB);const l=e.isDual?1:0;this.quadMat.uniforms.uDual.value=l,this.moteMat.uniforms.uDual.value=l,this.hintApplied=!0}trigger(a,e,l){if(this.resetSubLayers(),a<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(e),this.active=!0,this.level=a,this.quadMat.uniforms.uLevel.value=a,this.moteMat.uniforms.uLevel.value=a,this.root.visible=!0}update(a){if(!this.active)return;const e=Math.min(.05,Math.max(0,a.dt));this.flow+=e*(.58+this.level*.09);const l=Math.max(2.4,a.visHalfW*2.48),u=Math.max(4.4,a.visHalfH*2.48);this.quadMesh.scale.set(l,u,1);const i=w(this.level,a.burstEnvelope,a.breathFloor,a.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=a.age,this.quadMat.uniforms.uAlpha.value=i,this.quadMat.uniforms.uBurst.value=a.burstEnvelope,this.quadMat.uniforms.uBreath.value=a.breathBlend,this.quadMat.uniforms.uAspect.value=l/Math.max(.01,u),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=i*(this.level>=3?1:.54),this.moteMat.uniforms.uHalfW.value=a.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=a.visHalfH*1.04,!a.inBreathMode&&i<=.004&&a.age>.35&&this.clear(!0)}clear(a){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{q as RiftboundOrderVfx};
