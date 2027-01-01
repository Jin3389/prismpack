var p=Object.defineProperty;var d=(s,a,e)=>a in s?p(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var t=(s,a,e)=>d(s,typeof a!="symbol"?a+"":a,e);import{j as f,d as r,D as h,aP as v,C as i,M as c,P as m,ay as M,aa as A}from"./three-BEmFrNu2.js";import{R as w,a as g,c as x,b as C}from"./riftboundShared-DpyhBpv-.js";import{al as n}from"./index-B2hwL0yk.js";import"./BgmPlayer-B3KQUpjw.js";const b=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uDeepBg;
  varying vec2 vUv;
  ${w}

  float partialArc(vec2 p, vec2 center, float radius, float tilt, float width, float speed) {
    vec2 ap = rot2(tilt + sin(uFlow * speed) * 0.08) * (p - center);
    float d = abs(length(ap) - radius);
    float upperMask = smoothstep(-0.12 * radius, 0.48 * radius, ap.y);
    float tipFade = 1.0 - smoothstep(0.58 * radius, 0.98 * radius, abs(ap.x));
    float hair = exp(-(d * d) / max(0.000024, width * width));
    float halo = exp(-(d * d) / max(0.0008, width * width * 34.0)) * 0.28;
    float pulse = 0.62 + 0.38 * sin(ap.x * 7.2 - uFlow * (1.8 + speed));
    return (hair * 0.96 + halo) * upperMask * tipFade * pulse;
  }

  float starGlint(vec2 p, vec2 center, float size, float phase) {
    vec2 d = p - center;
    float pulse = 0.42 + 0.58 * (0.5 + 0.5 * sin(uFlow * 2.1 + phase));
    float core = exp(-dot(d, d) / max(0.00004, size * size * 0.16));
    float crossX = exp(-abs(d.y) / (size * 0.09)) * exp(-abs(d.x) / (size * 1.45));
    float crossY = exp(-abs(d.x) / (size * 0.09)) * exp(-abs(d.y) / (size * 1.75));
    return (core + (crossX + crossY) * 0.46) * pulse;
  }

  void main() {
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    if (edgeFade < 0.004 || visRamp < 0.004) discard;

    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float uiClear = smoothstep(0.06, 0.23, vUv.y);

    // Deep sapphire-obsidian observatory cavity (OLED darkness scales up T2 -> T4)
    vec3 abyssBg = mix(uDeepBg * 1.18, vec3(0.006, 0.015, 0.032), isT3 * 0.45 + isT4 * 0.55);
    float zenithGrad = smoothstep(-0.65, 1.05, p.y);
    float nebula = domainFbm(vec2(p.x * 1.75 + uFlow * 0.09, p.y * 1.25 - uFlow * 0.11));
    vec3 iceWhite = vec3(0.90, 0.97, 1.00);
    vec3 col = mix(abyssBg, uColA * 0.19, zenithGrad * (0.42 + 0.42 * nebula));

    // Upper-zenith refractive prism aurora curtain fanning softly downward (no atan)
    vec2 apex = vec2(0.0, 1.24);
    vec2 fromApex = p - apex;
    float distApex = max(0.28, length(fromApex));
    float fanCoord = fromApex.x / distApex;
    float curtainWave = sin(fanCoord * 13.5 + uFlow * 0.85 + nebula * 2.2) * 0.5
                      + sin(fanCoord * 23.0 - uFlow * 0.58) * 0.28
                      + cos(fanCoord * 8.0 + uFlow * 0.36) * 0.22;
    float curtainSharp = pow(max(0.0001, curtainWave * 0.5 + 0.5), 2.3);
    float fanEnvelope = (1.0 - smoothstep(0.32, 0.92, abs(fanCoord)))
                      * smoothstep(0.22, 0.72, distApex)
                      * (1.0 - smoothstep(1.22, 2.18, distApex));
    float curtainPower = curtainSharp * fanEnvelope * (0.46 + 0.26 * isT3 + 0.22 * isT4) * (0.76 + 0.34 * uBurst);
    col += mix(uColA, uColB, smoothstep(-0.35, 0.45, fanCoord) * (0.38 + 0.42 * uDual)) * curtainPower * uiClear;

    // Fine vertical refractive glass caustic drapes along outer flanks
    float flank = smoothstep(uAspect * 0.28, uAspect * 0.90, abs(p.x)) * uiClear;
    float drape = pow(max(0.0001, sin(p.x * 18.0 - sign(p.x) * uFlow * 0.95 + nebula * 1.8) * 0.5 + 0.5), 3.4);
    col += mix(uColB, iceWhite, 0.32) * drape * flank * (0.20 + 0.24 * isT3 + 0.18 * isT4) * (0.75 + 0.25 * uBurst);

    // Offset interlocking hair-fine optical astrolabe partial arcs (dissolving ends, zero closed ring)
    float rMain = min(uAspect * 0.95, 0.68);
    float arc1 = partialArc(p, vec2(-0.04, 0.11), rMain, 0.28, 0.0056, 0.32);
    float arc2 = partialArc(p, vec2(0.05, 0.02), rMain * 0.80, -2.55, 0.0052, 0.27) * (0.32 + 0.68 * isT3);
    float arc3 = partialArc(p, vec2(0.0, 0.16), rMain * 1.12, -0.44, 0.0044, 0.22) * isT4;
    col += mix(uColA, iceWhite, 0.52) * arc1 * (0.38 + 0.44 * isT3 + 0.28 * isT4);
    col += mix(uColB, iceWhite, 0.38 - 0.12 * uDual) * arc2 * (0.48 + 0.28 * uDual) * uiClear;
    col += iceWhite * arc3 * 0.54;

    // Quiet outer-flank diamond synaptic starlight nodes (clear of hero card artwork center)
    float sx = min(uAspect * 0.72, 0.52);
    float nodes = starGlint(p, vec2(-sx, 0.48), 0.055, 0.4)
                + starGlint(p, vec2(sx * 0.94, 0.36), 0.050, 2.3)
                + starGlint(p, vec2(-sx * 0.88, -0.30), 0.044, 4.1) * isT3
                + starGlint(p, vec2(sx * 0.90, -0.22), 0.048, 5.7) * isT4;
    col += mix(uColB, iceWhite, 0.55) * nodes * (0.34 + 0.34 * isT3 + 0.26 * isT4) * uiClear;

    // Reveal zenith diamond focus wave collapsing softly outward across first 0.8s
    float waveT = clamp(uAge / 0.80, 0.0, 1.0);
    float waveSpan = mix(0.12, 1.24, 1.0 - pow(max(0.0001, 1.0 - waveT), 2.5));
    float diamondD = abs((abs(p.x) * 1.18 + abs(p.y - 0.06) * 0.82) - waveSpan);
    float focusWave = exp(-(diamondD * diamondD) / 0.0012) * (1.0 - smoothstep(0.24, 0.80, uAge));
    col += mix(uColA, iceWhite, 0.48) * focusWave * (0.56 + 0.34 * isT3 + 0.18 * isT4);

    col = softShoulder(col, 0.40);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.70, 0.94, isT3 * 0.60 + isT4 * 0.40);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.96);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,B=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.72 : 0.40);
    float vis = aFg > 0.5 ? allowFg : step(aPhase, density);
    float speed = 0.055 + aAspect * 0.045;
    float t = fract(position.y + uFlow * speed + aPhase);
    float xBase = position.x * (aFg > 0.5 ? 1.02 : 0.96);
    float drift = sin(uFlow * 0.9 + aPhase * 12.56) * 0.06;
    vec3 wp = vec3((xBase + drift) * uHalfW, (t * 2.08 - 1.04) * uHalfH, position.z);
    float fade = smoothstep(0.0, 0.18, t) * (1.0 - smoothstep(0.78, 1.0, t));
    float twinkle = 0.54 + 0.46 * sin(uFlow * 2.8 + aPhase * 24.0);
    vAlpha = uAlpha * vis * fade * twinkle * (aFg > 0.5 ? 0.80 : 0.72);
    vColorMix = aColorMix;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_PointSize = clamp(aSize * uDpr * (6.4 / max(1.6, -mv.z)), 1.6, aFg > 0.5 ? 20.0 : 12.0);
    gl_Position = projectionMatrix * mv;
  }
`,F=`
  precision highp float;
  uniform vec3 uColA, uColB;
  uniform float uDual;
  varying float vColorMix, vAlpha;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 c = abs(gl_PointCoord - 0.5) * 2.0;
    float diamond = c.x + c.y;
    if (diamond > 1.0) discard;
    float core = exp(-diamond * diamond * 5.2);
    vec3 tint = mix(uColA, uColB, vColorMix * (0.45 + 0.50 * uDual));
    vec3 col = mix(tint, vec3(0.94, 0.99, 1.0), core * 0.65);
    gl_FragColor = vec4(col, vAlpha * core);
  }
`;class H{constructor(){t(this,"root",new f);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.name="RiftboundMindVfx";const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1,e=n("","rb_mind");this.quadMat=new r({vertexShader:g,fragmentShader:b,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new i(e.colA)},uColB:{value:new i(e.colB)},uDeepBg:{value:new i(e.deepBg)}},transparent:!0,blending:v,depthWrite:!1,side:h}),this.quadMesh=new c(new m(1,1),this.quadMat),this.quadMesh.position.set(0,0,-.94);const o=x(58,49);this.moteMat=new r({vertexShader:B,fragmentShader:F,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uHalfW:{value:2},uHalfH:{value:3.6},uDpr:{value:a},uDual:{value:0},uColA:{value:new i(e.colA)},uColB:{value:new i(e.colB)}},transparent:!0,blending:M,depthWrite:!1}),this.motePoints=new A(o,this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.quadMesh,this.motePoints),this.root.visible=!1}resetSubLayers(){this.flow=0,this.quadMat.uniforms.uFlow.value=0,this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(a=""){const e=n(a,"rb_mind");this.quadMat.uniforms.uColA.value.set(e.colA),this.quadMat.uniforms.uColB.value.set(e.colB),this.quadMat.uniforms.uDeepBg.value.set(e.deepBg),this.moteMat.uniforms.uColA.value.set(e.colA),this.moteMat.uniforms.uColB.value.set(e.colB);const o=e.isDual?1:0;this.quadMat.uniforms.uDual.value=o,this.moteMat.uniforms.uDual.value=o,this.hintApplied=!0}trigger(a,e,o){if(this.resetSubLayers(),a<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(e),this.active=!0,this.level=a,this.quadMat.uniforms.uLevel.value=a,this.moteMat.uniforms.uLevel.value=a,this.root.visible=!0}update(a){if(!this.active)return;const e=Math.min(.05,Math.max(0,a.dt));this.flow+=e*(.58+this.level*.09);const o=Math.max(2.4,a.visHalfW*2.48),u=Math.max(4.4,a.visHalfH*2.48);this.quadMesh.scale.set(o,u,1);const l=C(this.level,a.burstEnvelope,a.breathFloor,a.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=a.age,this.quadMat.uniforms.uAlpha.value=l,this.quadMat.uniforms.uBurst.value=a.burstEnvelope,this.quadMat.uniforms.uBreath.value=a.breathBlend,this.quadMat.uniforms.uAspect.value=o/Math.max(.01,u),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=l*(this.level>=3?1:.52),this.moteMat.uniforms.uHalfW.value=a.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=a.visHalfH*1.04,!a.inBreathMode&&l<=.004&&a.age>.35&&this.clear(!0)}clear(a){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{H as RiftboundMindVfx};
