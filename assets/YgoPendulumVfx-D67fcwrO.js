var h=Object.defineProperty;var c=(o,e,a)=>e in o?h(o,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):o[e]=a;var t=(o,e,a)=>c(o,typeof e!="symbol"?e+"":e,a);import{j as p,d as m,ay as f,aa as v,c as r,aP as d}from"./three-BEmFrNu2.js";import{c as g,a as b,s as w,b as A,e as M}from"./vfxGlslShared-B9Rh2gUt.js";import"./index-C6zrtPyH.js";import"./BgmPlayer-B3KQUpjw.js";const x=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uSwing;
  varying vec2 vUv;
  ${M}

  float swingBeam(vec2 rel, float dist, float angle, float width) {
    vec2 axis = vec2(sin(angle), -cos(angle));
    vec2 dir = rel / max(0.08, dist);
    float perp = abs(dir.x * axis.y - dir.y * axis.x);
    float forward = smoothstep(0.15, 0.65, dot(dir, axis));
    float core = exp(-sq(perp / width));
    float sheath = exp(-sq(perp / (width * 4.4))) * 0.34;
    float reach = smoothstep(0.18, 0.68, dist) * (1.0 - smoothstep(1.62, 2.58, dist));
    return (core * 1.15 + sheath) * forward * reach;
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x))
      * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    float visRamp = clamp(uAlpha / 0.20, 0.0, 1.0);
    if (edgeFade < 0.004 || visRamp < 0.004) discard;

    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float uiClear = smoothstep(0.06, 0.24, vUv.y);

    // Dual-tone vertical gradient mirroring the iconic Yu-Gi-Oh! Pendulum frame (amber-bronze crown -> emerald-teal abyss)
    float splitY = smoothstep(-0.34, 0.42, p.y);
    float mist = fbm3(vec2(p.x * 1.65 - uFlow * 0.08, p.y * 1.35 + uFlow * 0.14));
    vec3 deepJade = mix(vec3(0.010, 0.044, 0.040), vec3(0.004, 0.018, 0.017), isT3 * 0.45 + isT4 * 0.55);
    vec3 deepBronze = mix(vec3(0.046, 0.030, 0.014), vec3(0.018, 0.011, 0.006), isT3 * 0.45 + isT4 * 0.55);
    vec3 jadeGlow = vec3(0.18, 0.88, 0.72);
    vec3 amberGold = vec3(0.96, 0.72, 0.34);
    vec3 blueScale = vec3(0.28, 0.64, 1.00);
    vec3 redScale = vec3(1.00, 0.44, 0.36);
    vec3 prismWhite = vec3(0.95, 1.00, 0.98);

    vec3 col = mix(deepJade, deepBronze, splitY);
    col += mix(jadeGlow, amberGold, splitY) * mist * 0.11 * (0.72 + 0.35 * isT3);

    // High off-frame pivot swinging dual counter-phase pendulum light curtains (zero atan())
    vec2 pivot = vec2(0.0, 1.48);
    vec2 rel = p - pivot;
    float dist = length(rel);
    float maxAngle = clamp(uAspect * 0.62, 0.26, 0.48);
    float angMain = sin(uSwing) * maxAngle;
    float angCounter = -angMain * 0.84;

    float bMain = swingBeam(rel, dist, angMain, 0.022 + 0.012 * uBurst);
    float bEcho = swingBeam(rel, dist, angMain - cos(uSwing) * 0.11, 0.056) * 0.48;
    float bCounter = swingBeam(rel, dist, angCounter, 0.024) * (0.28 + 0.72 * isT3);
    float beamGain = 0.58 + 0.46 * uBurst + 0.10 * uBreath;

    vec3 mainTint = mix(jadeGlow, prismWhite, 0.28 + 0.22 * uBurst);
    vec3 counterTint = mix(amberGold, prismWhite, 0.24);
    col += mainTint * (bMain * 0.76 + bEcho * 0.46) * beamGain * uiClear;
    col += counterTint * bCounter * 0.52 * beamGain * uiClear;

    // Hair-fine sweeping pendulum harmonic arc anchored to the same off-frame pivot
    float arcR = 1.44;
    float dArc = abs(dist - arcR);
    float dirX = rel.x / max(0.08, dist);
    float arcSpan = (1.0 - smoothstep(maxAngle * 0.82, maxAngle * 1.24, abs(dirX))) * step(rel.y, 0.0);
    float hairArc = exp(-sq(dArc / 0.0046)) * arcSpan;
    float arcAura = exp(-sq(dArc / 0.032)) * arcSpan * 0.28;
    float crossing = exp(-sq((dirX - sin(angMain)) / 0.12)) * 0.95 + exp(-sq((dirX - sin(angCounter)) / 0.14)) * 0.55 * isT3;
    col += mix(jadeGlow, prismWhite, clamp(crossing * 0.58, 0.0, 1.0)) * (hairArc * (0.48 + crossing) + arcAura) * (0.42 + 0.40 * isT3 + 0.26 * isT4);

    // Secondary lower resonance arc unlocked on T4 chases
    float dArc2 = abs(dist - 1.92);
    float hairArc2 = exp(-sq(dArc2 / 0.0042)) * arcSpan * isT4 * uiClear;
    col += mix(amberGold, jadeGlow, 0.55) * hairArc2 * (0.34 + crossing * 0.52);

    // Atmospheric twin Scale edge blooms (left Blue Scale, right Red-Amber Scale) + vertical light filaments
    float sx = min(uAspect * 0.82, 0.58);
    float leftBloom = exp(-sq((p.x + sx) / 0.24) - sq((p.y + 0.10) / 0.56));
    float rightBloom = exp(-sq((p.x - sx) / 0.24) - sq((p.y + 0.10) / 0.56));
    float leftThread = exp(-sq((p.x + sx * 0.94) / 0.009)) * exp(-sq((p.y + 0.08) / 0.72));
    float rightThread = exp(-sq((p.x - sx * 0.94) / 0.009)) * exp(-sq((p.y + 0.08) / 0.72));
    float scalePulse = 0.72 + 0.28 * sin(uSwing * 2.0);
    float scaleGain = (0.30 + 0.30 * isT3 + 0.20 * isT4) * scalePulse * uiClear;
    col += blueScale * (leftBloom * 0.44 + leftThread * 0.78) * scaleGain;
    col += redScale * (rightBloom * 0.42 + rightThread * 0.76) * scaleGain;

    // Brief summon arc burst on initial flip
    float openT = clamp(uAge / 0.68, 0.0, 1.0);
    float openR = mix(0.95, 2.28, 1.0 - pow(max(0.0001, 1.0 - openT), 2.6));
    float openWave = exp(-sq((dist - openR) / 0.036)) * arcSpan * (1.0 - smoothstep(0.18, 0.68, uAge));
    col += mix(jadeGlow, prismWhite, 0.62) * openWave * (0.72 + 0.36 * isT3);

    col = softShoulder(col, 0.42);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.68, 0.93, isT3 * 0.58 + isT4 * 0.42);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.96);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,B=`
  attribute float aSeed, aSize, aTierRank, aIsFg;
  uniform float uFlowPhase, uAlpha, uHalfW, uHalfH, uDensityCap, uAllowFg, uDpr;
  varying float vAlpha, vBand;
  void main() {
    float vis = aIsFg > 0.5 ? uAllowFg : step(aTierRank, uDensityCap);
    float t = fract(aSeed + uFlowPhase * (0.075 + fract(aSeed * 6.1) * 0.06));
    float lane = (fract(aSeed * 13.3) * 2.0 - 1.0) * (aIsFg > 0.5 ? 1.04 : 0.98);
    if (aIsFg > 0.5 && abs(lane) < 0.62) lane = sign(lane == 0.0 ? 1.0 : lane) * (0.66 + fract(aSeed * 5.7) * 0.36);
    float sway = sin(uFlowPhase * 1.3 + aSeed * 15.7) * 0.09;
    vec3 wp = vec3((lane + sway) * uHalfW, (t * 2.08 - 1.04) * uHalfH, aIsFg > 0.5 ? 0.58 : -0.82);
    float fade = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.80, 1.0, t));
    float glint = 0.62 + 0.38 * sin(uFlowPhase * 2.9 + aSeed * 21.0);
    vAlpha = uAlpha * vis * fade * glint * (aIsFg > 0.5 ? 0.80 : 0.74);
    vBand = lane;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_PointSize = clamp(aSize * uDpr * (6.2 / max(1.5, -mv.z)), 1.5, aIsFg > 0.5 ? 20.0 : 12.0);
    gl_Position = projectionMatrix * mv;
  }
`,T=`
  precision highp float;
  varying float vAlpha, vBand;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c) * 2.0;
    if (r > 1.0) discard;
    float glow = exp(-r * r * 5.0);
    vec3 leftCol = vec3(0.36, 0.74, 1.00);
    vec3 midCol = vec3(0.32, 0.95, 0.78);
    vec3 rightCol = vec3(1.00, 0.64, 0.42);
    vec3 col = vBand < 0.0
      ? mix(midCol, leftCol, smoothstep(0.15, 0.90, -vBand))
      : mix(midCol, rightCol, smoothstep(0.15, 0.90, vBand));
    col = mix(col, vec3(0.96, 1.0, 0.98), glow * 0.48);
    gl_FragColor = vec4(col, vAlpha * glow);
  }
`,S=64,F=10;class q{constructor(){t(this,"root",new p);t(this,"disposables",[]);t(this,"bgMesh");t(this,"bgMat");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flowPhase",0);t(this,"swingPhase",0);this.root.name="YgoPendulumVfx";const e=g(this.root,this.disposables,x,{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uSwing:{value:-1.1}},-.93,d);this.bgMesh=e.mesh,this.bgMat=e.mat;const a=b(S,F,23.1,4.7,11.3,10.5,8.5,7.9,4.4,6.8);this.moteMat=new m({vertexShader:B,fragmentShader:T,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:2},uHalfH:{value:3.6},uDensityCap:{value:.72},uAllowFg:{value:0},uDpr:{value:1}},transparent:!0,blending:f,depthWrite:!1});const s=new v(a,this.moteMat);s.frustumCulled=!1,this.root.add(s),this.disposables.push(a,this.moteMat),this.root.visible=!1}resetSubLayers(){this.flowPhase=0,this.swingPhase=-1.1,this.bgMat.uniforms.uFlow.value=0,this.bgMat.uniforms.uAge.value=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uBreath.value=0,this.bgMat.uniforms.uSwing.value=-1.1,this.moteMat.uniforms.uAlpha.value=0}trigger(e,a,s){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.active=!0,this.level=e,this.bgMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt)),s=this.level>=4,i=this.level>=3;this.flowPhase+=a*r.lerp(1.12,.58,e.breathBlend),this.swingPhase+=a*r.lerp(2.45,1.08,e.breathBlend),w(this.bgMesh,this.bgMat,e);const n=(s?Math.max(e.breathFloor,.48):i?Math.max(e.breathFloor,.34):0)*e.breathBlend*(.93+.07*Math.sin(this.flowPhase*1.2)),u=e.burstEnvelope*e.easeRise*(s?1:i?.95:.74),l=Math.max(u,n*(e.inBreathMode?1:e.nonKeeperFade));this.bgMat.uniforms.uFlow.value=this.flowPhase,this.bgMat.uniforms.uAge.value=e.age,this.bgMat.uniforms.uAlpha.value=l,this.bgMat.uniforms.uBurst.value=e.burstEnvelope,this.bgMat.uniforms.uBreath.value=e.breathBlend,this.bgMat.uniforms.uSwing.value=this.swingPhase,A(this.moteMat,this.flowPhase,l,e,1.04,s,i,.44),!e.inBreathMode&&l<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.disposables.forEach(e=>e.dispose())}}export{q as YgoPendulumVfx};
