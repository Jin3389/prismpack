var v=Object.defineProperty;var h=(l,e,a)=>e in l?v(l,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):l[e]=a;var t=(l,e,a)=>h(l,typeof e!="symbol"?e+"":e,a);import{j as m,d as r,m as p,C as o,aP as f,M as d,P as c,ay as x,aa as M}from"./three-BGhJ2h_g.js";import{R as w,a as A,c as g,b as y}from"./riftboundShared-Dds9g0ti.js";import{al as n}from"./index-DcUPxPqO.js";import"./BgmPlayer-B3KQUpjw.js";const B=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect, uDual;
  uniform vec3 uColA, uColB, uAlloy, uDeepBg, uMaskA, uMaskB;
  varying vec2 vUv;
  ${w}

  float sdHex(vec2 p, float r) {
    const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
    p = abs(p);
    p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
    p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
    return length(p) * sign(p.y);
  }
  float sdTri(vec2 p, float r) {
    const float k = 1.7320508;
    p.x = abs(p.x) - r;
    p.y += r / k;
    if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
    p.x -= clamp(p.x, -2.0 * r, 0.0);
    return -length(p) * sign(p.y);
  }
  float hexSpokes(vec2 p, float rMin, float rMax, float width) {
    float r = length(p);
    float span = smoothstep(rMin - 0.02, rMin + 0.03, r) * (1.0 - smoothstep(rMax - 0.03, rMax + 0.02, r));
    float m = min(abs(p.x), min(abs(dot(p, vec2(0.5, 0.8660254))), abs(dot(p, vec2(-0.5, 0.8660254)))));
    float ratio = m / max(width, 0.002);
    return exp(-(ratio * ratio)) * span;
  }
  vec2 hexVertexJewels(vec2 p, float rad, float pulse, float allMode) {
    float activeSum = 0.0, idleSum = 0.0;
    for (int i = 0; i < 6; i++) {
      float ang = -1.5707963 + float(i) * 1.04719755;
      vec2 vp = p - vec2(cos(ang), sin(ang)) * rad;
      float d = abs(vp.x) * 1.25 + abs(vp.y);
      float ring = abs(length(vp) - 0.044);
      float w = i == 0 ? uMaskA.x : i == 1 ? uMaskA.y : i == 2 ? uMaskA.z
              : i == 3 ? uMaskB.x : i == 4 ? uMaskB.y : uMaskB.z;
      float tw = 0.80 + 0.20 * sin(pulse * 2.2 + float(i) * 1.15);
      activeSum += (exp(-(d * d) / 0.00052) * 1.16 + exp(-dot(vp, vp) / 0.0080) * 0.56 * tw) * w;
      idleSum += exp(-(ring * ring) / 0.000095) * 0.58 * (0.40 + 0.60 * max(w, allMode * 0.65));
    }
    return vec2(activeSum, idleSum);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    vec2 sp = p - vec2(0.0, 0.05);
    float maxR = min(uAspect * 0.94, 0.68);
    float rn = length(sp) / max(maxR, 0.01);
    float isT3 = smoothstep(2.2, 2.8, uLevel);
    float isT4 = smoothstep(3.2, 3.8, uLevel);
    float edgeFade = viewportEdgeFade(vUv);
    float visRamp = clamp(uAlpha / 0.22, 0.0, 1.0);
    float uiClear = smoothstep(0.06, 0.24, vUv.y);
    float veilMask = exp(-rn * rn * 0.72);

    // Scoped strictly to Mind (sapphire-platinum) & Colorless/Hextech (weathered slate-gold)
    vec3 domCol = mix(uColA, uColB, smoothstep(-0.42, 0.42, sp.x * 0.68 - sp.y * 0.52) * (0.42 + 0.58 * uDual));
    vec3 ivory = vec3(0.95, 0.98, 1.0);
    float mist = domainFbm(sp * 1.9 + vec2(uFlow * 0.14, -uFlow * 0.11));
    float sweep = 0.5 + 0.5 * sin((sp.x * 4.5 + sp.y * 3.2) - uFlow * 1.65);
    float energy = 0.70 + 0.44 * uBurst + 0.14 * sweep * uBreath;
    vec3 col = mix(uDeepBg, domCol * 0.26, (0.28 + 0.34 * mist) * veilMask) * (0.76 + 0.24 * isT3);

    float seamD = abs(sp.x * 0.76 - sp.y * 0.65);
    float seamVis = max(uDual * 0.72, isT3 * 0.20) * exp(-rn * rn * 1.25);
    col += mix(domCol, uAlloy, 0.52) * (exp(-(seamD * seamD) / 0.00052) * 0.54 + exp(-(seamD * seamD) / 0.014) * 0.30) * seamVis * energy;

    vec2 ap = rot2(uFlow * 0.12) * (sp / max(maxR, 0.01));
    vec2 bp = rot2(-uFlow * 0.18) * (sp / max(maxR, 0.01));
    float hexOuter = abs(sdHex(ap, 0.86));
    float hexBevel = abs(sdHex(ap, 0.79));
    float hexInner = abs(sdHex(bp, 0.50));
    float ringMain = abs(length(ap) - 0.93);
    float ringInner = abs(length(ap) - 0.58);
    float triA = abs(sdTri(bp, 0.68));
    float triB = abs(sdTri(bp * vec2(1.0, -1.0), 0.68));
    vec2 tp = rot2(uFlow * 0.07) * (sp / max(maxR, 0.01));
    float ticks = hexSpokes(tp, 0.93, 0.99, 0.010) + hexSpokes(rot2(0.5235988) * tp, 0.93, 0.975, 0.007) * 0.7;

    float metalLines = (exp(-(hexOuter * hexOuter) / 0.00018) + exp(-(hexBevel * hexBevel) / 0.00011) * 0.72
      + exp(-(ringMain * ringMain) / 0.00016) * 0.82 + exp(-(ringInner * ringInner) / 0.00012) * 0.44 + ticks * 0.68)
      * (0.16 + 0.70 * isT3 + 0.24 * isT4) * uiClear;
    float opticLines = (exp(-(hexInner * hexInner) / 0.00014) * 0.76
      + (exp(-(triA * triA) / 0.00012) + exp(-(triB * triB) / 0.00012)) * 0.56
      + hexSpokes(ap, 0.50, 0.93, 0.0085) * 0.64) * (0.20 + 0.66 * isT3 + 0.26 * isT4) * uiClear;

    col += domCol * exp(-(hexOuter * hexOuter) / 0.014) * (0.26 + 0.24 * isT3) * energy * 0.76;
    col += mix(uAlloy, ivory, 0.24 + 0.26 * uBurst * isT4) * metalLines * energy * 0.92;
    col += mix(domCol, ivory, 0.28 + 0.26 * uBurst) * opticLines * energy * 0.82;

    float allMode = step(5.5, dot(uMaskA, vec3(1.0)) + dot(uMaskB, vec3(1.0)));
    vec2 jewels = hexVertexJewels(ap, 0.93, uFlow, allMode);
    float jewelGain = (0.14 + 0.64 * isT3 + 0.48 * isT4) * uiClear;
    col += mix(uAlloy, ivory, 0.30) * jewels.y * jewelGain * 0.72;
    col += mix(mix(uColA, uColB, 0.45 * uDual), ivory, 0.44) * jewels.x * jewelGain * (0.94 + 0.42 * uBurst);

    // T4 upper optical archway crown + expanding precision hex wave
    vec2 archP = (sp - vec2(0.0, maxR * 0.88)) / max(maxR, 0.01);
    float archHex = abs(sdHex(archP, 0.46));
    float archTop = smoothstep(-0.08, 0.20, archP.y) * (1.0 - smoothstep(0.46, 0.66, archP.y));
    col += mix(uAlloy, uColA, 0.42) * (exp(-(archHex * archHex) / 0.00024) + exp(-(archHex * archHex) / 0.009) * 0.34) * archTop * isT4 * (0.84 + 0.36 * sweep);

    float waveT = clamp(uAge / 0.72, 0.0, 1.0);
    float waveD = abs(sdHex(sp / max(maxR, 0.01), mix(0.28, 1.75, 1.0 - pow(max(0.0001, 1.0 - waveT), 2.3))));
    float wave = exp(-(waveD * waveD) / 0.0011) * (1.0 - smoothstep(0.26, 0.92, waveT));
    col += mix(uColA, ivory, 0.46) * wave * (0.58 + 0.36 * isT3);

    col = softShoulder(col, 0.46);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float bgOpacity = mix(0.66, 0.90, isT3 * 0.62 + isT4 * 0.38);
    float outAlpha = clamp(bgOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.95);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,b=`
  attribute float aSize, aPhase, aColorMix, aAspect, aFg;
  uniform float uFlow, uLevel, uAlpha, uHalfW, uHalfH, uDpr;
  varying float vColorMix, vAlpha;

  void main() {
    float allowFg = smoothstep(3.2, 3.8, uLevel);
    float density = uLevel >= 3.5 ? 1.0 : (uLevel >= 2.5 ? 0.74 : 0.42);
    float vis = (aFg > 0.5 ? allowFg : step(aPhase, density));
    float t = fract(position.y + uFlow * (0.09 + aAspect * 0.05) + aPhase);
    float sway = sin(uFlow * 1.15 + aPhase * 15.7) * 0.045 * uHalfW;
    vec3 wp = vec3(position.x * uHalfW + sway, (t * 2.04 - 1.02) * uHalfH, position.z);
    float fade = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.80, 1.0, t));
    float twinkle = 0.62 + 0.38 * sin(uFlow * 3.4 + aPhase * 23.0);
    vAlpha = uAlpha * vis * fade * twinkle * (aFg > 0.5 ? 0.86 : 0.74);
    vColorMix = aColorMix;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * uDpr * (4.8 / max(1.6, -mv.z)), 2.5, 30.0) * vis;
  }
`,C=`
  precision mediump float;
  uniform vec3 uColA, uColB, uAlloy;
  varying float vColorMix, vAlpha;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float core = 1.0 - smoothstep(0.18, 0.56, abs(p.x) * 1.28 + abs(p.y));
    float a = (core + exp(-dot(p, p) * 3.8) * 0.46) * vAlpha;
    if (a < 0.01) discard;
    vec3 base = vColorMix < 0.5 ? mix(uColA, uColB, vColorMix * 2.0) : mix(uColB, uAlloy, (vColorMix - 0.5) * 2.0);
    gl_FragColor = vec4(mix(base, vec3(0.96, 0.99, 1.0), core * 0.62), a);
  }
`;class P{constructor(){t(this,"root",new m);t(this,"quadMesh");t(this,"quadMat");t(this,"motePoints");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flow",0);t(this,"hintApplied",!1);this.root.visible=!1;const e=n("","rb_hex");this.quadMat=new r({vertexShader:A,fragmentShader:B,transparent:!0,depthWrite:!1,blending:f,uniforms:{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uDual:{value:0},uColA:{value:new o(e.colA)},uColB:{value:new o(e.colB)},uAlloy:{value:new o(e.alloy)},uDeepBg:{value:new o(e.deepBg)},uMaskA:{value:new p(1,1,1)},uMaskB:{value:new p(1,1,1)}}}),this.quadMesh=new d(new c(1,1),this.quadMat),this.quadMesh.position.z=-.82,this.root.add(this.quadMesh);const a=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;this.moteMat=new r({vertexShader:b,fragmentShader:C,transparent:!0,depthWrite:!1,blending:x,uniforms:{uFlow:{value:0},uLevel:{value:2},uAlpha:{value:0},uHalfW:{value:1.45},uHalfH:{value:3.05},uDpr:{value:a},uColA:{value:new o(e.colA)},uColB:{value:new o(e.colB)},uAlloy:{value:new o(e.alloy)}}}),this.motePoints=new M(g(56,44),this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.motePoints)}resetSubLayers(){this.quadMat.uniforms.uAge.value=0,this.quadMat.uniforms.uAlpha.value=0,this.quadMat.uniforms.uBurst.value=0,this.quadMat.uniforms.uBreath.value=0,this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const a=n(e,"rb_hex");this.quadMat.uniforms.uColA.value.set(a.colA),this.quadMat.uniforms.uColB.value.set(a.colB),this.quadMat.uniforms.uAlloy.value.set(a.alloy),this.quadMat.uniforms.uDeepBg.value.set(a.deepBg),this.moteMat.uniforms.uColA.value.set(a.colA),this.moteMat.uniforms.uColB.value.set(a.colB),this.moteMat.uniforms.uAlloy.value.set(a.alloy),this.quadMat.uniforms.uDual.value=a.isDual?1:0,this.quadMat.uniforms.uMaskA.value.set(a.slots[0],a.slots[1],a.slots[2]),this.quadMat.uniforms.uMaskB.value.set(a.slots[3],a.slots[4],a.slots[5]),this.hintApplied=!0}trigger(e,a,s){if(this.resetSubLayers(),e<=1){this.clear(!0);return}this.hintApplied||this.setPaletteFromHint(a),this.active=!0,this.level=e,this.quadMat.uniforms.uLevel.value=e,this.moteMat.uniforms.uLevel.value=e,this.root.visible=!0}update(e){if(!this.active)return;const a=Math.min(.05,Math.max(0,e.dt));this.flow+=a*(.76+this.level*.14);const s=Math.max(2.4,e.visHalfW*2.48),u=Math.max(4.4,e.visHalfH*2.48);this.quadMesh.scale.set(s,u,1);const i=y(this.level,e.burstEnvelope,e.breathFloor,e.easeRise);this.quadMat.uniforms.uFlow.value=this.flow,this.quadMat.uniforms.uAge.value=e.age,this.quadMat.uniforms.uAlpha.value=i,this.quadMat.uniforms.uBurst.value=e.burstEnvelope,this.quadMat.uniforms.uBreath.value=e.breathBlend,this.quadMat.uniforms.uAspect.value=s/Math.max(.01,u),this.moteMat.uniforms.uFlow.value=this.flow,this.moteMat.uniforms.uAlpha.value=i*(this.level>=3?1:.48),this.moteMat.uniforms.uHalfW.value=e.visHalfW*1.06,this.moteMat.uniforms.uHalfH.value=e.visHalfH*1.04,!e.inBreathMode&&i<=.004&&e.age>.35&&this.clear(!0)}clear(e){this.active=!1,this.hintApplied=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.quadMesh.geometry.dispose(),this.quadMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{P as RiftboundHexVfx};
