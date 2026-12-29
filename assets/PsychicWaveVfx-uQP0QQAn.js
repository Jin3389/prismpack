var G=Object.defineProperty;var L=(p,e,s)=>e in p?G(p,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[e]=s;var n=(p,e,s)=>L(p,typeof e!="symbol"?e+"":e,s);import{j as B,P as S,d as x,D as M,aP as H,M as b,ay as A,B as z,H as R,aa as O,c as f}from"./three-BGhJ2h_g.js";import{dH as W}from"./index-DfrEm_h6.js";import"./BgmPlayer-B3KQUpjw.js";const V=`
    if (uFairy > 0.5) {
      // Pearlescent caustics unfold from the upper corners. No iris or blink.
      float x = p.x, t = uTime * 0.54;
      float y = p.y + 0.19 - 0.24*x*x - 0.13*sin(x*2.7+t);
      vec3 c = vec3(0.0);
      for (int j=0; j<3; ++j) {
        float k = float(j);
        float d = y + 0.135*k + 0.11*sin(x*(3.8+k)+t*(1.0+0.24*k)+k*1.9);
        float glint = 0.5 + 0.5*cos(x*4.7 - t*2.9 + 1.7*k);
        float silk = exp(-abs(d)*6.4) * (0.32+0.30*glint);
        float sheen = exp(-ppSq(d*39.0)) * (0.12+0.56*glint);
        c += vec3(1.0,0.42,0.72)*silk + mix(vec3(1.0,0.88,0.62),vec3(0.72,1.0,0.97),glint)*sheen;
      }
      gl_FragColor = vec4(c / (0.84 + 0.43*c.r), qEdge * uAlpha * uOpen * smoothstep(0.02,0.60,c.r));
      return;
    }
`,w=56,N=p=>/(?:^|·\s*)fairy(?:\s*·|$)|\bfairy energy\b|妖精/i.test(p),F=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.03 + vec2(4.7, 8.3); a *= 0.5; }
    return v;
  }
  mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
`,U=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,D=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uAspect, uPulseRadius, uPulseStrength, uLensPower, uFairy;
  varying vec2 vUv;
  ${F}
  float starLayer(vec2 uv, float scale, float t, float thresh) {
    vec2 g = uv * scale, id = floor(g), f = fract(g) - 0.5;
    float h = hash21(id);
    if (h < thresh) return 0.0;
    vec2 d = f - (vec2(hash21(id + 11.3), hash21(id + 27.9)) - 0.5) * 0.56;
    float r = length(d), twinkle = 0.52 + 0.48 * sin(t * (2.2 + h * 4.8) + h * 62.8);
    float glint = exp(-abs(d.x) * 38.0) * exp(-abs(d.y) * 9.0) + exp(-abs(d.y) * 38.0) * exp(-abs(d.x) * 9.0);
    return (exp(-r * r * 175.0) + glint * 0.30) * twinkle * smoothstep(thresh, 0.99, h);
  }
  void main() {
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.68, 2.68);
    float edgeMask = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x)) * smoothstep(0.0, 0.10, vUv.y) * (1.0 - smoothstep(0.90, 1.0, vUv.y));
    float r = length(p * vec2(1.0, 0.84)), t = uTime * 0.22;
    float waveDist = r - uPulseRadius;
    vec2 pLensed = p * (1.0 - clamp(uLensPower / (r * r + 0.24), 0.0, 0.42) + exp(-waveDist * waveDist * 28.0) * 0.14 * uPulseStrength);
    vec2 pSwirl = rot2(r * 0.42 - t * 0.50) * pLensed;
    vec2 q = vec2(fbm(pSwirl * 1.45 + vec2(t * 0.58, -t * 0.38)), fbm(pSwirl * 1.45 + vec2(-t * 0.44 + 3.7, t * 0.52 + 1.9)));
    float neb = fbm(pSwirl * 1.85 + 1.90 * q + vec2(0.0, -t * 0.32));
    float filament = pow(max(0.0001, smoothstep(0.34, 0.86, neb)), 1.35);
    float crownBias = smoothstep(0.18, 1.38, abs(p.y)) * 0.48 + 0.52;
    float ringR = exp(-ppSq((r - (uPulseRadius + 0.042)) * 12.5));
    float ringG = exp(-ppSq((r - uPulseRadius) * 15.0));
    float ringB = exp(-ppSq((r - (uPulseRadius - 0.042)) * 12.5));
    vec3 shockCol = mix(vec3(ringR * 1.08, ringG * 0.78, ringB * 1.22), vec3(ringR * 1.24, ringG * 0.86, ringB * 1.06), uFairy) * uPulseStrength * (1.0 - smoothstep(0.12, 2.2, r));
    float stars = starLayer(pLensed + q * 0.05, 5.0, uTime, 0.80) * 0.95
      + starLayer(pLensed * 1.42 - q * 0.03, 9.5, uTime * 1.15, 0.82) * 0.65
      + starLayer(pLensed * 2.15 + q * 0.02, 14.5, uTime * 0.9, 0.86) * 0.42;
    vec3 deepVelvet = mix(vec3(0.024, 0.008, 0.072), vec3(0.062, 0.014, 0.046), uFairy);
    vec3 nebCol = mix(deepVelvet, mix(vec3(0.58, 0.14, 0.92), vec3(1.0, 0.44, 0.78), uFairy), clamp(filament * 1.25, 0.0, 1.0));
    nebCol = mix(nebCol, mix(vec3(0.28, 0.88, 1.0), vec3(1.0, 0.88, 0.95), uFairy), smoothstep(0.58, 0.88, q.y) * filament * 0.68);
    float radialAura = exp(-r * r * 0.68) * 0.72 + 0.14;
    vec3 col = mix(deepVelvet, nebCol * (0.55 + filament * 0.95), clamp(radialAura * crownBias, 0.0, 1.0))
      + shockCol * 0.92 + mix(mix(vec3(0.88, 0.76, 1.0), vec3(1.0, 0.82, 0.94), uFairy), mix(vec3(0.72, 0.98, 1.0), vec3(0.82, 1.0, 0.94), uFairy), q.x) * stars * 1.35;
    float density = clamp((filament * 0.56 + radialAura * 0.28) * crownBias + (ringR + ringG + ringB) * 0.28 * uPulseStrength + stars * 0.78, 0.0, 0.94);
    float alpha = clamp(density * edgeMask * uAlpha * 0.86, 0.0, 0.88);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,I=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uOpen, uFlash, uFairy;
  varying vec2 vUv;
  ${F}
  void main() {
    float qEdge = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x)) * smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.84, 1.0, vUv.y));
    if (qEdge < 0.006) discard;
    vec2 p = (vUv - 0.5) * vec2(3.4, 2.1);
    ${V}
    float open = clamp(uOpen, 0.02, 1.0), xN = abs(p.x) / 1.06;
    float lidCurve = max(0.0, 1.0 - xN * xN);
    float lidH = pow(max(0.0001, lidCurve), 1.32) * 0.42 * open;
    float insideEye = (1.0 - smoothstep(lidH - 0.026, lidH + 0.018, abs(p.y))) * step(xN, 1.04);
    float lidGlow = exp(-ppSq(abs(abs(p.y) - lidH) / (0.022 + 0.022 * uFlash))) * (1.0 - smoothstep(0.84, 1.12, xN));
    float outerArc = exp(-ppSq(abs(abs(p.y) - (lidH + 0.13 * pow(max(0.0001, lidCurve), 0.9))) / 0.018)) * (1.0 - smoothstep(0.35, 0.90, xN)) * 0.52;
    float meridianGlint = exp(-abs(p.x) * 18.0) * exp(-abs(abs(p.y) - (lidH + 0.17)) * 6.0) * (0.62 + 0.55 * uFlash);
    float slitFlash = exp(-abs(p.y) * 24.0) * exp(-xN * xN * 1.6) * uFlash * 1.35;
    vec2 ip = p - vec2(sin(uTime * 0.65) * 0.048, cos(uTime * 0.48) * 0.018);
    float ir = length(ip);
    vec2 idir = ip / max(ir, 0.02);
    float fibers = fbm(idir * 7.5 + vec2(ir * 3.8 - uTime * 0.45, uTime * 0.25));
    float swirlTex = fbm(rot2(ir * 6.0 - uTime * 0.85) * ip * 5.2);
    float irisMask = (1.0 - smoothstep(0.335, 0.385, ir)) * insideEye;
    float limbusShade = 1.0 - smoothstep(0.24, 0.38, ir);
    float lidShadow = 1.0 - smoothstep(lidH - 0.15, lidH + 0.01, p.y) * 0.52;
    float irisRing = exp(-ppSq((ir - 0.34) * 24.0)) * insideEye;
    float pupilMask = (1.0 - smoothstep(0.118, 0.158, ir)) * insideEye;
    float pupilRim = exp(-ppSq((ir - 0.152) * 32.0)) * insideEye;
    vec2 cp = ip - vec2(-0.10, 0.10);
    float glassArc = exp(-ppSq((length(cp) - 0.09) * 26.0)) * smoothstep(0.02, 0.14, cp.y - cp.x) * insideEye * 0.68;
    float catchlight = exp(-dot(ip - vec2(-0.072, 0.078), ip - vec2(-0.072, 0.078)) * 310.0) * insideEye;
    float microBounce = exp(-dot(ip - vec2(0.085, -0.075), ip - vec2(0.085, -0.075)) * 180.0) * insideEye * 0.38;
    vec3 scleraCol = mix(mix(vec3(0.05, 0.015, 0.16), vec3(0.16, 0.03, 0.11), uFairy), mix(vec3(0.24, 0.07, 0.50), vec3(0.52, 0.16, 0.36), uFairy), clamp(1.0 - ir * 0.95, 0.0, 1.0)) * lidShadow;
    vec3 irisCol = mix(mix(vec3(0.36, 0.08, 0.88), vec3(0.98, 0.36, 0.74), uFairy), mix(vec3(0.98, 0.28, 0.86), vec3(1.0, 0.78, 0.90), uFairy), clamp(fibers * 1.15, 0.0, 1.0));
    irisCol = mix(irisCol, mix(vec3(0.36, 0.96, 1.0), vec3(0.76, 0.99, 0.92), uFairy), smoothstep(0.46, 0.82, swirlTex * 0.65 + fibers * 0.55));
    irisCol *= (0.48 + 0.65 * limbusShade) * lidShadow;
    vec3 eyeInner = mix(mix(scleraCol, irisCol, irisMask), vec3(0.010, 0.003, 0.032), pupilMask * 0.97);
    eyeInner += vec3(0.55, 0.98, 1.0) * (pupilRim * 1.05 + microBounce) + vec3(1.0, 0.84, 0.98) * irisRing * 0.78 + vec3(1.0, 0.99, 1.0) * (catchlight * 1.65 + glassArc);
    float eyeHalo = exp(-dot(p * vec2(0.85, 1.35), p * vec2(0.85, 1.35)) * 2.15) * 0.34;
    vec3 rimCol = mix(mix(vec3(0.86, 0.30, 1.0), vec3(1.0, 0.54, 0.84), uFairy), mix(vec3(0.44, 0.96, 1.0), vec3(1.0, 0.92, 0.80), uFairy), 0.5 + 0.5 * sin(p.x * 2.2 - uTime * 1.4));
    vec3 glowLayer = rimCol * (lidGlow * 1.24 + outerArc + meridianGlint + eyeHalo) + vec3(1.0, 0.96, 1.0) * (pow(max(0.0001, lidGlow), 2.2) * 0.88 + slitFlash);
    vec3 col = mix(glowLayer, eyeInner + glowLayer * 0.38, insideEye);
    float alpha = clamp((insideEye * 0.95 + lidGlow * 1.08 + outerArc * 0.68 + meridianGlint * 0.82 + eyeHalo * 0.46 + slitFlash) * qEdge * uAlpha, 0.0, 0.97);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,j=`
  uniform float uHeadAngle, uTailArc, uRx, uRy, uTilt, uWidth, uDir;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    float theta = uHeadAngle - uDir * (uv.x - 0.16) * uTailArc;
    vec2 ep = vec2(cos(theta) * uRx, sin(theta) * uRy);
    vec2 tang = normalize(vec2(-sin(theta) * uRx, cos(theta) * uRy) * uDir);
    float widthProf = mix(1.0, 0.30, smoothstep(0.16, 1.0, uv.x));
    vec2 localP = ep + vec2(-tang.y, tang.x) * ((uv.y - 0.5) * 2.0 * uWidth * widthProf);
    float c = cos(uTilt), s = sin(uTilt);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(c * localP.x - s * localP.y, s * localP.x + c * localP.y, 0.0, 1.0);
  }
`,$=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uAlpha, uHueMix, uSeed, uFairy;
  varying vec2 vUv;
  ${F}
  void main() {
    float u = vUv.x, v = abs(vUv.y - 0.5) * 2.0;
    float boundaryMask = smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.78, 1.0, u)) * (1.0 - smoothstep(0.56, 1.0, v));
    if (boundaryMask < 0.004) discard;
    float t = uTime * 1.85 + uSeed * 9.1;
    float turb = fbm(vec2(u * 9.5 - t, vUv.y * 4.2 + uSeed));
    float behindHead = smoothstep(0.11, 0.21, u) * (1.0 - smoothstep(0.20, 0.92, u));
    float spine = exp(-ppSq(v / mix(0.065, 0.16, u))) * behindHead * (0.78 + 0.42 * turb);
    float sheath = exp(-ppSq(v / mix(0.24, 0.42, u))) * behindHead * (0.48 + 0.52 * turb);
    float dustSpark = pow(max(0.0001, noise(vec2(u * 38.0 - t * 2.2, vUv.y * 16.0 + uSeed * 5.0))), 6.0) * behindHead * exp(-v * v * 4.2) * 1.4;
    vec2 hp = vec2((u - 0.16) * 8.8, (vUv.y - 0.5) * 3.6);
    float nucleus = exp(-dot(hp, hp) * 6.2);
    float crossFlare = (exp(-abs(hp.x) * 13.0) * exp(-abs(hp.y) * 3.6) + exp(-abs(hp.y) * 13.0) * exp(-abs(hp.x) * 3.6)) * 0.78;
    vec3 edgeA = mix(mix(vec3(0.54, 0.14, 1.0), vec3(0.46, 0.36, 1.0), uHueMix), mix(vec3(1.0, 0.42, 0.78), vec3(1.0, 0.68, 0.86), uHueMix), uFairy);
    vec3 edgeB = mix(mix(vec3(1.0, 0.22, 0.88), vec3(0.28, 0.96, 1.0), uHueMix), mix(vec3(1.0, 0.90, 0.78), vec3(0.76, 1.0, 0.92), uHueMix), uFairy);
    vec3 col = mix(edgeA, edgeB, clamp(vUv.y * 0.65 + behindHead * 0.55, 0.0, 1.0)) * (sheath * 0.88 + spine * 0.65);
    col += vec3(1.0, 0.98, 1.0) * (nucleus * 1.35 + crossFlare * 0.68 + spine * 0.82 + dustSpark);
    float alpha = clamp((sheath * 0.62 + spine * 0.92 + nucleus * 1.28 + crossFlare * 0.68 + dustSpark * 0.75) * boundaryMask * uAlpha, 0.0, 0.96);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Y=`
  uniform float uTime, uSeed;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float t = uTime * 1.10 + uSeed * 6.283;
    pos.y += sin(uv.x * 5.2 - t * 1.30 + uv.y * 2.4) * 0.065 * (0.45 + 0.55 * sin(uv.x * 3.14159));
    pos.z += cos(uv.x * 4.0 - t * 1.00) * 0.025;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,K=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uSeed, uAlpha, uReach, uFairy;
  varying vec2 vUv;
  ${F}
  void main() {
    float rHi = uReach + 0.14; float rLo = min(rHi - 0.02, max(0.02, uReach - 0.18));
    float reachMask = 1.0 - smoothstep(rLo, rHi, abs(vUv.x - 0.5) * 2.0);
    if (reachMask < 0.008) discard;
    float t = uTime * 0.46 + uSeed * 13.7;
    vec2 p = vec2(vUv.x * 3.6 - t * 0.48, vUv.y * 2.0);
    vec2 q = vec2(fbm(p + vec2(t * 0.30, -t * 0.36)), fbm(p + vec2(2.8 - t * 0.24, t * 0.42)));
    float pleats = pow(max(0.0001, fbm(vec2(vUv.x * 16.5 - t * 0.72 + q.x * 2.2, vUv.y * 0.9))), 1.45);
    float silkFold = smoothstep(0.28, 0.86, fbm(vec2(p.x * 1.4, p.y * 0.8) + 1.5 * q));
    float ionEdge = exp(-ppSq((vUv.y - 0.28) / 0.12)) * (0.55 + 0.65 * pleats);
    float env = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.16, 1.0, vUv.y)) * smoothstep(0.0, 0.16, vUv.x) * (1.0 - smoothstep(0.84, 1.0, vUv.x));
    float density = clamp((pleats * 0.68 + silkFold * 0.38 + ionEdge * 0.72) * env * reachMask, 0.0, 1.0);
    if (density < 0.015) discard;
    float phase = clamp(vUv.y * 0.85 + q.y * 0.50 + sin(vUv.x * 3.14159 - t) * 0.16, 0.0, 1.0);
    vec3 col = mix(mix(vec3(0.40, 0.10, 0.88), vec3(0.98, 0.38, 0.74), uFairy), mix(vec3(0.94, 0.26, 0.98), vec3(1.0, 0.74, 0.89), uFairy), smoothstep(0.08, 0.50, phase));
    col = mix(col, mix(vec3(0.32, 0.94, 1.0), vec3(0.84, 0.99, 0.93), uFairy), smoothstep(0.45, 0.88, phase));
    col += vec3(0.98, 0.96, 1.0) * clamp(ionEdge * 0.58 + ppSq(max(0.0001, pleats)) * 0.48, 0.0, 0.82);
    gl_FragColor = vec4(col, clamp(density * uAlpha * 0.72, 0.0, 0.80));
  }
`,Q=`
  attribute float aSeed;
  uniform float uTime, uAlpha, uHalfW;
  varying float vAlpha, vHue;
  void main() {
    float cyc = fract(aSeed * 3.1 + uTime * (0.09 + fract(aSeed * 5.7) * 0.08));
    float isFg = step(0.76, fract(aSeed * 9.3));
    float side = step(0.5, fract(aSeed * 6.7)) > 0.5 ? 1.0 : -1.0;
    float xFrac = isFg > 0.5 ? (0.84 + fract(aSeed * 4.3) * 0.14) : (0.18 + fract(aSeed * 4.3) * 0.78);
    float x = side * xFrac * uHalfW + sin(uTime * 0.85 + aSeed * 6.283) * 0.10;
    float y = -2.65 + cyc * 5.35, z = isFg > 0.5 ? 0.58 : (-0.76 - fract(aSeed * 3.9) * 0.14);
    vAlpha = sin(cyc * 3.14159) * (0.62 + 0.38 * sin(uTime * 3.2 + aSeed * 29.0)) * uAlpha * (isFg > 0.5 ? 0.82 : 1.0);
    vHue = fract(aSeed * 7.3);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((isFg > 0.5 ? 24.0 : 20.0) / max(-mvPos.z, 0.5), 2.8, 14.0);
  }
`,X=`
  precision highp float;
  uniform float uFairy;
  varying float vAlpha, vHue;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float core = exp(-dot(p, p) * 8.2);
    float crossGlint = exp(-abs(p.x) * 15.0) * exp(-abs(p.y) * 2.8) + exp(-abs(p.y) * 15.0) * exp(-abs(p.x) * 2.8);
    float alpha = clamp((core * 0.86 + crossGlint * 0.45) * vAlpha, 0.0, 0.94);
    if (alpha < 0.01) discard;
    vec3 mTint = mix(mix(vec3(0.92, 0.42, 1.0), vec3(0.46, 0.94, 1.0), vHue), mix(vec3(1.0, 0.62, 0.88), vec3(1.0, 0.92, 0.80), vHue), uFairy);
    gl_FragColor = vec4(mix(mTint, vec3(1.0, 0.98, 1.0), clamp(core * 0.74, 0.0, 1.0)), alpha);
  }
`;function Z(p,e,s){const o=new S(p,e,26,8),i=o.attributes.position;for(let t=0;t<i.count;t++){const c=i.getX(t),v=i.getY(t),a=c/(p*.5);i.setY(t,v+Math.sin(a*Math.PI*.85)*s),i.setZ(t,(1-a*a)*.032)}return o.computeVertexNormals(),o}class te{constructor(){n(this,"root",new B);n(this,"astralMat");n(this,"eyeMesh");n(this,"eyeMat");n(this,"astralMesh");n(this,"comets",[]);n(this,"auroraMeshes",[]);n(this,"auroraMats",[]);n(this,"moteMat");n(this,"disposables",[]);n(this,"active",!1);this.root.visible=!1;const e=new S(1,1);this.astralMat=new x({vertexShader:U,fragmentShader:D,uniforms:{uTime:{value:0},uAlpha:{value:0},uAspect:{value:.46},uPulseRadius:{value:.1},uPulseStrength:{value:0},uLensPower:{value:.12},uFairy:{value:0}},transparent:!0,blending:H,depthWrite:!1,side:M}),this.astralMesh=new b(e,this.astralMat),this.astralMesh.position.set(0,0,-.96),this.root.add(this.astralMesh),this.disposables.push(e,this.astralMat);const s=[{x:.05,y:.08,z:-.9,w:6.4,h:1.95,arch:-.48,rz:.26,seed:1.67},{x:-.04,y:-2.18,z:-.88,w:5.9,h:1.85,arch:-.38,rz:.05,seed:3.14}];for(const a of s){const m=Z(a.w,a.h,a.arch),h=new x({vertexShader:Y,fragmentShader:K,uniforms:{uTime:{value:0},uSeed:{value:a.seed},uAlpha:{value:0},uReach:{value:.25},uFairy:{value:0}},transparent:!0,blending:A,depthWrite:!1,side:M}),r=new b(m,h);r.position.set(a.x,a.y,a.z),r.rotation.z=a.rz,r.visible=!1,this.root.add(r),this.auroraMeshes.push(r),this.auroraMats.push(h),this.disposables.push(m,h)}const o=new S(3.35,2.05);this.eyeMat=new x({vertexShader:U,fragmentShader:I,uniforms:{uTime:{value:0},uAlpha:{value:0},uOpen:{value:.02},uFlash:{value:0},uFairy:{value:0}},transparent:!0,blending:H,depthWrite:!1,side:M}),this.eyeMesh=new b(o,this.eyeMat),this.eyeMesh.position.set(0,2.18,-.84),this.eyeMesh.visible=!1,this.root.add(this.eyeMesh),this.disposables.push(o,this.eyeMat);const i=[{dir:1,speed:1.22,basePhase:-.55,tilt:.24,hueMix:0,seed:1.4,z:-.82},{dir:-1,speed:1.1,basePhase:2.55,tilt:-.24,hueMix:1,seed:4.8,z:-.83}];for(const a of i){const m=new S(1,1,34,1),h=new x({vertexShader:j,fragmentShader:$,uniforms:{uTime:{value:0},uAlpha:{value:0},uHeadAngle:{value:a.basePhase},uTailArc:{value:2.25},uRx:{value:1.85},uRy:{value:2.48},uTilt:{value:a.tilt},uWidth:{value:.46},uDir:{value:a.dir},uHueMix:{value:a.hueMix},uSeed:{value:a.seed},uFairy:{value:0}},transparent:!0,blending:A,depthWrite:!1,side:M}),r=new b(m,h);r.position.set(0,-.06,a.z),r.frustumCulled=!1,r.visible=!1,this.root.add(r),this.comets.push({mesh:r,mat:h,speed:a.speed,dir:a.dir,basePhase:a.basePhase}),this.disposables.push(m,h)}const t=new Float32Array(w*3),c=new Float32Array(w);for(let a=0;a<w;a++)c[a]=W(a*11.7+2.3);const v=new z;v.setAttribute("position",new R(t,3)),v.setAttribute("aSeed",new R(c,1)),this.moteMat=new x({vertexShader:Q,fragmentShader:X,uniforms:{uTime:{value:0},uAlpha:{value:0},uHalfW:{value:1.5},uFairy:{value:0}},transparent:!0,blending:A,depthWrite:!1}),this.root.add(new O(v,this.moteMat)),this.disposables.push(v,this.moteMat)}resetSubLayers(){this.astralMat.uniforms.uAlpha.value=0;for(let e=0;e<this.auroraMeshes.length;e++)this.auroraMeshes[e].visible=!1,this.auroraMats[e].uniforms.uAlpha.value=0;this.eyeMesh.visible=!1,this.eyeMat.uniforms.uAlpha.value=0,this.eyeMat.uniforms.uOpen.value=.02,this.eyeMat.uniforms.uFlash.value=0;for(const e of this.comets)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0;this.moteMat.uniforms.uAlpha.value=0}setPaletteFromHint(e=""){const s=N(e)?1:0;this.astralMat.uniforms.uFairy.value=s,this.eyeMat.uniforms.uFairy.value=s,this.moteMat.uniforms.uFairy.value=s;for(const o of this.auroraMats)o.uniforms.uFairy.value=s;for(const o of this.comets)o.mat.uniforms.uFairy.value=s}trigger(e,s,o){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const s=e.breathFloor*e.breathBlend,o=Math.max(e.burstEnvelope,s*1.15);if(o<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const i=e.level>=3,t=e.level===4,c=Math.min(2.15,e.visHalfW),v=f.clamp((e.age-(i?.14:.04))/1.12,0,1),a=Math.sin(v*Math.PI)*(1-v*.25)*(t?1:i?.88:.78),m=Math.max(2.4,e.visHalfW*2.48),h=Math.max(4.4,e.visHalfH*2.48);this.astralMesh.scale.set(m,h,1),this.astralMat.uniforms.uAspect.value=m/h,this.astralMat.uniforms.uTime.value=e.elapsed,this.astralMat.uniforms.uAlpha.value=o*(t?1:i?.9:.82),this.astralMat.uniforms.uPulseRadius.value=.08+(1-Math.pow(1-v,2.2))*2.15,this.astralMat.uniforms.uPulseStrength.value=a,this.astralMat.uniforms.uLensPower.value=(.12+a*.22)*(t?1:.82);const r=f.clamp(Math.max(.6*e.breathBlend+s*.38,e.burstEnvelope*1.05),.25,1),E=Math.max(e.burstEnvelope*.92,s*.8)*(t?1:.86);for(let u=0;u<this.auroraMeshes.length;u++)this.auroraMeshes[u].visible=i,i&&(this.auroraMats[u].uniforms.uTime.value=e.elapsed,this.auroraMats[u].uniforms.uAlpha.value=E,this.auroraMats[u].uniforms.uReach.value=r);const d=this.eyeMat.uniforms.uFairy.value>0,y=!i&&!!e.profile;if(this.eyeMesh.visible=i||d||y,this.eyeMesh.position.y=d?e.visHalfH*.94:y?e.visHalfH*.88:2.18,this.eyeMesh.visible){const u=f.clamp((e.age-.08)/.5,0,1),l=e.age%6.8,g=!d&&e.age>2.4&&l<.28?Math.sin(l/.28*Math.PI)*.82:0,P=y?.65:f.clamp(c*1.68/3.35,.78,1.08);this.eyeMesh.scale.set(d?c*.99:P,P,1),this.eyeMat.uniforms.uTime.value=e.elapsed,this.eyeMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*1.04,s*.9)*(t?1:y?.68:.88),this.eyeMat.uniforms.uOpen.value=f.clamp((1-Math.pow(1-u,3))*(1-g),.02,1),this.eyeMat.uniforms.uFlash.value=e.age<.68?Math.exp(-e.age*4.5):0}const k=f.clamp((e.age-.16)/.34,0,1),q=Math.abs((e.age+3.26)%6.8-3.4),C=d||e.age<2?1:f.smoothstep(q,.14,.55),T=Math.max(e.burstEnvelope,s*.88)*k*C,_=Math.exp(-Math.max(0,e.age-.16)*1.45)*1.3;for(let u=0;u<this.comets.length;u++){const l=this.comets[u];if(l.mesh.visible=t&&T>.008,l.mesh.visible){const g=Math.max(0,e.age-.16);l.mat.uniforms.uTime.value=e.elapsed,l.mat.uniforms.uAlpha.value=T,l.mat.uniforms.uHeadAngle.value=l.basePhase+l.dir*(g*l.speed*.8+(1-Math.exp(-g*1.45))*1.25),l.mat.uniforms.uTailArc.value=2.05+_*.55,l.mat.uniforms.uRx.value=c*.96,l.mat.uniforms.uRy.value=2.46}}this.moteMat.uniforms.uTime.value=e.elapsed,this.moteMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.94,s*.78)*(t?1:.85),this.moteMat.uniforms.uHalfW.value=c}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{te as PsychicWaveVfx,N as isPokemonFairyHint};
