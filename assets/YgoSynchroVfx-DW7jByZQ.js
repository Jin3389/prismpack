var Z=Object.defineProperty;var $=(r,e,i)=>e in r?Z(r,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):r[e]=i;var o=(r,e,i)=>$(r,typeof e!="symbol"?e+"":e,i);import{j as K,aM as ee,V as ae,P as _,d as F,D as te,ay as H,M as se,A as oe,E as z,I as O,aa as le,c as u,aP as ie}from"./three-CmCihHPk.js";import{dH as S}from"./index-D-bTQVnH.js";import{e as re,c as ne,a as ue,s as fe,b as he,U as ce}from"./vfxGlslShared-DA2dXFES.js";import"./BgmPlayer-B3KQUpjw.js";const de=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uSurge;
  uniform float uBreathMix;
  uniform float uOledBlack;
  uniform float uTier;
  uniform float uFlare;
  uniform float uClearMind;
  uniform float uAspect;
  uniform vec2 uHalfSize;
  uniform vec4 uCardBox; // x: halfW, y: centerY, z: halfH, w: tiltRad
  varying vec2 vUv;

  ${re}

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
      * smoothstep(0.0, 0.055, vUv.y) * (1.0 - smoothstep(0.945, 1.0, vUv.y));
    if (edgeFade < 0.004) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 wp = p * uHalfSize;
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);
    float aspectSafe = max(uAspect, 0.35);

    // Escalating OLED obsidian-emerald night so alabaster-white Synchro borders pop crisply
    float radVign = length(vec2(p.x * aspectSafe * 1.15, p.y * 0.85));
    vec3 abyssMid = mix(vec3(0.011, 0.044, 0.048), vec3(0.0035, 0.019, 0.023), uOledBlack);
    vec3 abyssEdge = mix(vec3(0.0025, 0.009, 0.013), vec3(0.0007, 0.0030, 0.0045), uOledBlack);
    vec3 col = mix(abyssMid, abyssEdge, smoothstep(0.12, 1.12, radVign));

    // Quiet microscopic zenith starfield for high-altitude 5D's atmosphere
    vec2 starGrid = wp * 9.5 + vec2(0.0, -uFlowPhase * 0.04);
    vec2 cell = floor(starGrid);
    vec2 cf = fract(starGrid) - 0.5;
    float sh = hash21(cell);
    float starOn = step(0.960, sh);
    vec2 sOff = (vec2(hash21(cell + 13.7), hash21(cell + 41.3)) - 0.5) * 0.62;
    float sd = length(cf - sOff);
    float twinkle = 0.56 + 0.44 * sin(uFlowPhase * (1.8 + fract(sh * 19.3) * 2.4) + sh * 62.0);
    float skyStar = starOn * (1.0 - smoothstep(0.015, 0.095, sd)) * twinkle * (0.28 + 0.44 * uTier);
    col += mix(vec3(0.58, 1.0, 0.86), vec3(0.92, 0.99, 1.0), fract(sh * 7.1)) * skyStar;

    // Explicit axis rotation matching vertex ring/needle frame (no column-major ambiguity)
    vec2 dp = vec2(wp.x, wp.y - uCardBox.y);
    float tc = cos(uCardBox.w);
    float ts = sin(uCardBox.w);
    vec2 rp = vec2(dp.x * tc + dp.y * ts, -dp.x * ts + dp.y * tc);
    float yNorm = rp.y / max(uHalfSize.y, 1.0);
    float waist = 1.0 + sq(yNorm) * (0.56 + 0.24 * uTier);
    float beamW = (0.34 + 0.14 * uTier + 0.11 * uSurge) * waist;
    float ax = abs(rp.x);

    // Rising vertically stretched silk-aurora filaments inside the Synchro Star-Pillar
    float fA = fbm3(vec2(rp.x * 4.2, rp.y * 0.72 - uFlowPhase * 1.18));
    float fB = fbm3(vec2(rp.x * 8.6 + 3.7, rp.y * 1.28 - uFlowPhase * 1.92));
    float ribbon = 0.54 + 0.58 * fA * (0.64 + 0.56 * fB);
    float vertMask = 1.0 - smoothstep(0.76, 1.06, abs(wp.y) / max(uHalfSize.y, 1.0));
    float topBoost = 1.0 + 0.38 * smoothstep(uCardBox.z * 0.62, uCardBox.z + 0.72, rp.y);
    float botBoost = 0.72 + 0.44 * uTier * smoothstep(-uCardBox.z * 0.62, -uCardBox.z - 0.72, rp.y);

    // Twin braided harmonic light strands flanking the incandescent starlight spine
    float wave = sin(rp.y * 2.7 - uFlowPhase * 2.5) * (0.09 + 0.05 * uTier);
    float strandL = 1.0 / (1.0 + sq((rp.x - wave) / (0.105 * waist)));
    float strandR = 1.0 / (1.0 + sq((rp.x + wave) / (0.105 * waist)));
    float wideSheath = (1.0 - smoothstep(0.0, beamW * 2.35, ax)) * (0.28 + 0.32 * fA);
    float coreSheath = 1.0 / (1.0 + sq(ax / (beamW * 0.62)));
    float razorSpine = 1.0 / (1.0 + sq(ax / (0.066 + 0.036 * uSurge + 0.022 * uTier)));

    // Restrain brightness directly behind card face while outer crown, pedestal, and rim radiate crisply
    float dCard = sdRoundBox(dp, vec2(uCardBox.x, uCardBox.z), 0.08);
    float outsideCard = smoothstep(-0.18, 0.14, dCard);
    float rimGlow = exp(-sq(max(dCard, -0.04) / (0.092 + 0.044 * uSurge))) * (0.60 + 0.48 * uTier);
    float breathHold = mix(1.0, 0.78 + 0.10 * uTier, uBreathMix);
    float pillarGain = vertMask * mix(0.28, 1.0, outsideCard) * topBoost * botBoost * breathHold * (0.84 + 0.64 * uSurge);

    vec3 deepJade = vec3(0.04, 0.58, 0.43);
    vec3 emerald = vec3(0.11, 0.91, 0.65);
    vec3 iceCyan = vec3(0.36, 0.88, 1.00);
    vec3 platinum = vec3(0.95, 1.00, 0.99);

    vec3 pillarCol = deepJade * wideSheath * 0.94
      + emerald * (coreSheath * ribbon * 0.74 + (strandL + strandR) * (0.22 + 0.25 * uTier))
      + iceCyan * (1.0 / (1.0 + sq((ax - beamW * 0.56) / 0.125))) * (0.17 + 0.26 * uTier)
      + platinum * razorSpine * (0.74 + 0.78 * uSurge) * (0.78 + 0.22 * fB);
    col += pillarCol * pillarGain;

    // Clean luminous emerald-platinum edge corona outlining the white Synchro border
    float topLip = smoothstep(0.1, 0.9, dp.y / max(uCardBox.z, 0.5));
    vec3 rimTint = mix(emerald, platinum, 0.34 + 0.34 * uSurge + 0.18 * topLip);
    col += rimTint * rimGlow * (0.44 + 0.52 * uSurge) * breathHold;

    // Act-3 lock-in horizontal anamorphic crown flare + T4 serene Clear Mind harmonic shimmer
    float crownY = uCardBox.y + uCardBox.z + 0.09;
    float crownX = (-ts / max(tc, 0.5)) * (crownY - uCardBox.y);
    vec2 fp = wp - vec2(crownX, crownY);
    float flareAmt = uFlare * (0.64 + 0.52 * uTier) + uClearMind * 0.46;
    if (flareAmt > 0.002) {
      float hRay = (1.0 / (1.0 + sq(fp.y / (0.023 + 0.018 * uFlare)))) * (1.0 / (1.0 + sq(fp.x / (0.78 + 0.68 * uFlare))));
      float hWing = (1.0 / (1.0 + sq(fp.y / 0.105))) * (1.0 / (1.0 + sq(fp.x / 1.42)));
      float cBloom = 1.0 / (1.0 + sq(length(fp) / (0.19 + 0.12 * uFlare)));
      col += (platinum * hRay * 1.38 + mix(emerald, iceCyan, 0.42) * hWing * 0.60 + mix(emerald, platinum, 0.62) * cBloom * 0.80) * flareAmt;
    }

    // Hue-preserving highlight shoulder + 8-bit OLED dithering
    col = softShoulder(col, 0.40);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase) * 37.0) - 0.5) / 255.0;
    float bgAlpha = mix(0.84, 0.992, uOledBlack) * visRamp * edgeFade;
    gl_FragColor = vec4(max(col, 0.0), clamp(bgAlpha, 0.0, 1.0));
  }
`,ve=`
  uniform float uRadX;
  uniform float uRadY;
  uniform float uHalfThick;
  uniform float uTilt;
  varying float vTheta;
  varying float vAcross;

  void main() {
    float theta = uv.x * 6.2831853;
    float across = (uv.y - 0.5) * 2.0;
    float ct = cos(theta);
    float st = sin(theta);
    float depthScale = 0.84 - 0.20 * st;
    vec2 base = vec2(ct * uRadX, st * uRadY);
    vec2 outDir = normalize(vec2(ct / max(uRadX, 0.05), st / max(uRadY, 0.05)));
    vec2 local = base + outDir * (across * uHalfThick * depthScale);
    float c = cos(uTilt);
    float s = sin(uTilt);
    vec2 rotated = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
    vTheta = theta;
    vAcross = across;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(rotated, 0.0, 1.0);
  }
`,pe=`
  precision highp float;
  uniform float uAngle;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uSurge;
  uniform float uStyle;
  uniform float uSeed;
  varying float vTheta;
  varying float vAcross;

  float sq(float x) { return x * x; }

  float cometArc(float theta, float head, float tightness) {
    float d = cos(theta - head);
    float forward = smoothstep(-0.35, 0.08, sin(theta - head));
    float core = pow(max(0.0001, 0.5 + 0.5 * d), tightness);
    float wake = pow(max(0.0001, 0.5 + 0.5 * cos(theta - head + 0.52)), tightness * 0.24) * forward;
    return core * 1.15 + wake * 0.64;
  }

  void main() {
    float a = abs(vAcross);
    float outerFade = 1.0 - smoothstep(0.68, 1.0, a);
    if (outerFade < 0.003 || uAlpha < 0.003) discard;

    // Front lip (sin < 0) reads luminous and tactile; far arc recedes for crisp 3D depth
    float frontMask = mix(0.50, 1.08, clamp(0.5 - 0.5 * sin(vTheta), 0.0, 1.0));
    float c1 = cometArc(vTheta, uAngle, 14.0);
    float c2 = cometArc(vTheta, -uAngle * 0.72 + 2.6 + uSeed, 18.0) * 0.72;
    float pulse = clamp(c1 + c2, 0.0, 1.75);

    // Fine precision dial ticks illuminated strictly as comet wakes sweep over them
    float tickWave = pow(max(0.0001, 0.5 + 0.5 * cos(vTheta * 36.0 + uSeed * 5.0)), 14.0);
    float tickBand = smoothstep(0.06, 0.16, a) * (1.0 - smoothstep(0.18, 0.62, a));
    float ticks = tickWave * tickBand * (0.14 + 0.88 * clamp(pulse, 0.0, 1.0));

    // Layered crystal-glass refraction tube: jade halo, emerald body, ice-cyan edge shift, white ridge
    float halo = 1.0 / (1.0 + sq(a * 2.55));
    float body = 1.0 / (1.0 + sq(a * 6.2));
    float ridge = 1.0 / (1.0 + sq(a * 16.5));
    float cyanShift = 1.0 / (1.0 + sq((vAcross - 0.26) * 8.5));

    vec3 emeraldBody = mix(vec3(0.09, 0.90, 0.63), vec3(0.24, 0.92, 0.86), uStyle);
    vec3 emeraldGlow = mix(vec3(0.04, 0.62, 0.45), vec3(0.18, 0.74, 0.98), uStyle);
    vec3 prismEdge = mix(vec3(0.36, 0.90, 1.00), vec3(0.76, 0.96, 1.00), uStyle);
    vec3 starWhite = vec3(0.96, 1.00, 0.99);

    float breathe = 0.92 + 0.08 * sin(uFlowPhase * 2.6 + uSeed * 3.1);
    float energy = (0.70 + 0.76 * pulse + 0.52 * uSurge) * frontMask * breathe;
    vec3 col = emeraldGlow * halo * (0.48 + 0.44 * pulse)
      + emeraldBody * body * (0.88 + 0.58 * pulse)
      + prismEdge * cyanShift * (0.28 + 0.44 * uStyle + 0.28 * pulse)
      + starWhite * (ridge * (0.80 + 1.05 * pulse + 0.55 * uSurge) + ticks * 0.94);

    col *= energy * outerFade;
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.30);
    gl_FragColor = vec4(col, clamp(uAlpha * outerFade, 0.0, 1.0));
  }
`,me=`
  attribute vec4 aStarPos;  // x, y, size, seed
  attribute vec2 aStarLife; // x: alpha, y: pingFlash
  varying vec2 vP;
  varying float vAlpha;
  varying float vPing;
  varying float vSeed;

  void main() {
    vP = (uv - 0.5) * 2.0;
    vAlpha = aStarLife.x;
    vPing = aStarLife.y;
    vSeed = aStarPos.w;
    float s = aStarPos.z * (1.0 + 0.48 * aStarLife.y);
    vec3 wp = vec3(aStarPos.x + position.x * s * 1.42, aStarPos.y + position.y * s, 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(wp, 1.0);
  }
`,ge=`
  precision highp float;
  uniform float uFlowPhase;
  varying vec2 vP;
  varying float vAlpha;
  varying float vPing;
  varying float vSeed;

  float sq(float x) { return x * x; }

  void main() {
    vec2 rp = vec2(vP.x * 1.42, vP.y);
    float r = length(rp);
    if (abs(vP.x) > 1.0 || abs(vP.y) > 1.0 || vAlpha < 0.004) discard;
    float fade = (1.0 - smoothstep(0.68, 1.0, abs(vP.x))) * (1.0 - smoothstep(0.68, 1.0, abs(vP.y)));
    float tw = 0.80 + 0.20 * sin(uFlowPhase * (3.1 + fract(vSeed) * 1.7) + vSeed * 6.0);

    float core = 1.0 / (1.0 + sq(r * 10.5));
    float halo = 1.0 / (1.0 + sq(r * 3.4));
    float rayH = (1.0 / (1.0 + sq(vP.y * 22.0))) * (1.0 - smoothstep(0.06, 0.98, abs(vP.x)));
    float rayV = (1.0 / (1.0 + sq(rp.x * 20.0))) * (1.0 - smoothstep(0.06, 0.94, abs(vP.y)));
    float dRingR = 0.24 + (1.0 - vPing) * 0.62;
    float pingRing = (1.0 / (1.0 + sq((r - dRingR) * 16.0))) * vPing * 0.95;

    // Warm-gold pinpoint hint nods to Yu-Gi-Oh! Level Stars before snapping to platinum + emerald rays
    vec3 starGold = vec3(1.00, 0.95, 0.74);
    vec3 starWhite = vec3(0.96, 1.00, 0.99);
    vec3 emerald = vec3(0.20, 0.98, 0.72);
    vec3 col = emerald * (halo * 0.56 + (rayH + rayV) * 0.42 + pingRing)
      + starWhite * ((rayH + rayV) * (0.78 + 0.52 * vPing) + core * 0.85)
      + starGold * core * (0.58 + 0.35 * vPing);
    col *= fade * tw * (0.88 + 0.72 * vPing);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.28);
    gl_FragColor = vec4(col, clamp(vAlpha * fade, 0.0, 1.0));
  }
`,ye=`
  attribute vec4 aNeedle; // x: lane, y: speed, z: len, w: seed
  attribute float aRank;
  uniform float uFlowPhase;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uCap;
  uniform float uTilt;
  uniform float uSurge;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vHue;

  void main() {
    vUv = uv;
    vHue = fract(aNeedle.w * 3.71);
    float needleOn = step(aRank, uCap);
    float cycle = fract(aNeedle.w + uFlowPhase * aNeedle.y);
    float ly = (cycle * 2.15 - 1.075) * uHalfH;
    float lx = aNeedle.x * uHalfW;
    float envY = smoothstep(0.0, 0.16, cycle) * (1.0 - smoothstep(0.78, 1.0, cycle));
    vAlpha = needleOn * envY * (0.55 + 0.45 * fract(aNeedle.w * 9.13));

    float w = 0.015 + 0.014 * fract(aNeedle.w * 5.3);
    float h = aNeedle.z * (1.0 + 0.78 * uSurge);
    vec2 local = vec2(lx + position.x * w, ly + position.y * h);
    float c = cos(uTilt);
    float s = sin(uTilt);
    vec2 rot = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(rot, 0.0, 1.0);
  }
`,be=`
  precision highp float;
  uniform float uAlpha;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vHue;

  float sq(float x) { return x * x; }

  void main() {
    if (vAlpha < 0.004 || uAlpha < 0.004) discard;
    float across = 1.0 / (1.0 + sq((vUv.x - 0.5) * 6.8));
    float along = smoothstep(0.0, 0.78, vUv.y) * (1.0 - smoothstep(0.82, 1.0, vUv.y));
    float tip = smoothstep(0.68, 0.92, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
    vec3 tint = mix(vec3(0.16, 0.95, 0.69), vec3(0.46, 0.92, 1.00), vHue);
    vec3 col = mix(tint, vec3(0.96, 1.00, 0.99), 0.36 + 0.64 * tip) * across * along;
    gl_FragColor = vec4(col * 1.15, clamp(vAlpha * uAlpha * along, 0.0, 1.0));
  }
`,xe=`
  attribute float aSeed;
  attribute float aSize;
  attribute float aTierRank;
  attribute float aIsFg;
  uniform float uFlowPhase;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uDensityCap;
  uniform float uAllowFg;
  uniform float uDpr;
  varying float vAlpha;
  varying float vSeed;
  varying float vIsFg;

  void main() {
    vSeed = aSeed;
    vIsFg = aIsFg;
    float allowed = aIsFg > 0.5 ? uAllowFg : step(aTierRank, uDensityCap);
    float spd = aIsFg > 0.5 ? 0.14 : (0.16 + fract(aSeed * 7.3) * 0.18);
    float t = fract(aSeed * 2.9 + uFlowPhase * spd);
    float sx = fract(aSeed * 13.7) * 2.0 - 1.0;
    float side = sx < 0.0 ? -1.0 : 1.0;
    float x = sx * uHalfW + sin(uFlowPhase * 0.95 + aSeed * 17.0) * 0.08 + (t - 0.5) * uHalfH * 0.23;
    float y = (t * 2.08 - 1.04) * uHalfH;
    if (aIsFg > 0.5) {
      bool inVertSafe = y > uHalfH * 0.60 || y < -uHalfH * 0.48;
      if (!inVertSafe) x = side * (uHalfW * (0.85 + fract(aSeed * 5.7) * 0.15));
    }
    float z = aIsFg > 0.5 ? 0.58 : (-0.91 + fract(aSeed * 11.1) * 0.08);
    float env = smoothstep(0.0, 0.14, t) * (1.0 - smoothstep(0.76, 1.0, t));
    vAlpha = allowed * env * (aIsFg > 0.5 ? 0.56 : 0.86);
    vec4 mv = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((aSize * 210.0 * uDpr) / max(-mv.z, 1.0), 1.5, aIsFg > 0.5 ? 24.0 : 10.5);
  }
`,we=`
  precision highp float;
  uniform float uAlpha;
  uniform float uFlowPhase;
  varying float vAlpha;
  varying float vSeed;
  varying float vIsFg;

  float sq(float x) { return x * x; }

  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    if (r > 1.0 || vAlpha < 0.004 || uAlpha < 0.004) discard;
    float fgBokeh = ((1.0 - smoothstep(0.22, 0.98, r)) * 0.46 + exp(-sq((r - 0.72) / 0.11)) * 0.40) * (1.0 - smoothstep(0.72, 1.0, r));
    float bgPin = 1.0 / (1.0 + sq(r * 3.8)) * (1.0 - smoothstep(0.55, 1.0, r));
    float shape = vIsFg > 0.5 ? fgBokeh : bgPin;
    float tw = 0.68 + 0.32 * sin(uFlowPhase * 3.6 + vSeed * 43.0);
    vec3 emerald = vec3(0.24, 0.98, 0.74);
    vec3 cyan = vec3(0.52, 0.93, 1.00);
    vec3 white = vec3(0.96, 1.00, 0.99);
    vec3 tint = mix(emerald, cyan, step(0.68, fract(vSeed * 4.3)));
    float centerHot = (1.0 - smoothstep(0.0, 0.55, r)) * (vIsFg > 0.5 ? 0.42 : 0.84);
    vec3 col = mix(tint, white, centerHot) * tw;
    gl_FragColor = vec4(col, clamp(shape * vAlpha * uAlpha, 0.0, 1.0));
  }
`,Me=84,Se=14,A=6,y=28,c=-.115,I=-Math.tan(c),Ae=Math.tan(u.degToRad(19)),Te=[{minTier:2,zone:"top",bandT:.24,radMul:.89,ellip:.25,halfThick:.145,tilt:c,speed:1.55,dir:1,delay:0,seed:.4,style:0,z:-.9},{minTier:2,zone:"top",bandT:.56,radMul:.74,ellip:.24,halfThick:.125,tilt:c,speed:1.92,dir:-1,delay:.05,seed:2.2,style:0,z:-.89},{minTier:3,zone:"bot",bandT:.23,radMul:.88,ellip:.25,halfThick:.14,tilt:c,speed:1.68,dir:-1,delay:.035,seed:4.1,style:0,z:-.9},{minTier:3,zone:"bot",bandT:.51,radMul:.7,ellip:.23,halfThick:.118,tilt:c,speed:2.15,dir:1,delay:.085,seed:1.3,style:0,z:-.88},{minTier:4,zone:"top",bandT:.82,radMul:.56,ellip:.22,halfThick:.105,tilt:c,speed:2.48,dir:1,delay:.105,seed:3.5,style:0,z:-.87},{minTier:4,zone:"top",bandT:.46,radMul:.94,ellip:.26,halfThick:.135,tilt:.215,speed:2.75,dir:-1,delay:.135,seed:5.2,style:1,z:-.86}],Pe=[{minTier:2,zone:"top",bandT:.3,xOff:0,size:.46,delay:.08,seed:.7},{minTier:2,zone:"top",bandT:.62,xOff:.02,size:.36,delay:.14,seed:2.4},{minTier:3,zone:"bot",bandT:.28,xOff:0,size:.42,delay:.12,seed:3.9},{minTier:3,zone:"bot",bandT:.56,xOff:-.02,size:.33,delay:.19,seed:5.1},{minTier:4,zone:"top",bandT:.84,xOff:0,size:.39,delay:.23,seed:1.8},{minTier:4,zone:"top",bandT:.46,xOff:.52,size:.3,delay:.27,seed:4.6}];function Fe(r){const a=r-1;return 1+2.65*a*a*a+1.65*a*a}function He(){const r=new _(1,1),e=new Float32Array(y*4),i=new Float32Array(y);for(let a=0;a<y;a++){const d=a%3===0,f=a%2===0?1:-1;e[a*4]=d?f*(.78+S(a*8.1)*.24):(S(a*11.9)*2-1)*.52,e[a*4+1]=.34+S(a*6.4)*.42,e[a*4+2]=.28+S(a*14.2)*.42,e[a*4+3]=S(a*19.7+2.3),i[a]=a/Math.max(1,y-1)}return r.setAttribute("aNeedle",new z(e,4)),r.setAttribute("aRank",new z(i,1)),r}class _e{constructor(){o(this,"root",new K);o(this,"active",!1);o(this,"level",2);o(this,"flowPhase",0);o(this,"bgMesh");o(this,"bgMat");o(this,"rings",[]);o(this,"starMesh");o(this,"starMat");o(this,"starPosArr",new Float32Array(A*4));o(this,"starLifeArr",new Float32Array(A*2));o(this,"starPosAttr");o(this,"starLifeAttr");o(this,"needleMesh");o(this,"needleMat");o(this,"dustPoints");o(this,"dustMat");o(this,"disposables",[]);this.root.visible=!1;const e=ne(this.root,this.disposables,de,{uFlowPhase:{value:0},uEnv:{value:0},uSurge:{value:0},uBreathMix:{value:0},uOledBlack:{value:.92},uTier:{value:.5},uFlare:{value:0},uClearMind:{value:0},uAspect:{value:.46},uHalfSize:{value:new ae(1.6,3.3)},uCardBox:{value:new ee(1.08,.24,1.58,c)}},-.96,ie,ce);this.bgMesh=e.mesh,this.bgMat=e.mat,this.bgMesh.frustumCulled=!1;const i=new _(1,1,72,1);this.disposables.push(i);for(const s of Te){const b=new F({vertexShader:ve,fragmentShader:pe,uniforms:{uRadX:{value:1},uRadY:{value:.24},uHalfThick:{value:s.halfThick},uTilt:{value:s.tilt},uAngle:{value:s.seed},uFlowPhase:{value:0},uAlpha:{value:0},uSurge:{value:0},uStyle:{value:s.style},uSeed:{value:s.seed}},transparent:!0,blending:H,depthWrite:!1,side:te}),l=new se(i,b);l.position.z=s.z,l.frustumCulled=!1,l.visible=!1,this.root.add(l),this.rings.push({mesh:l,mat:b,spec:s}),this.disposables.push(b)}const a=new oe,d=new _(1,1);this.starPosAttr=new z(this.starPosArr,4),this.starLifeAttr=new z(this.starLifeArr,2),d.setAttribute("aStarPos",this.starPosAttr),d.setAttribute("aStarLife",this.starLifeAttr),this.starMat=new F({vertexShader:me,fragmentShader:ge,uniforms:{uFlowPhase:{value:0}},transparent:!0,blending:H,depthWrite:!1}),this.starMesh=new O(d,this.starMat,A);for(let s=0;s<A;s++)this.starMesh.setMatrixAt(s,a);this.starMesh.instanceMatrix.needsUpdate=!0,this.starMesh.position.z=-.84,this.starMesh.frustumCulled=!1,this.root.add(this.starMesh),this.disposables.push(d,this.starMat);const f=He();this.needleMat=new F({vertexShader:ye,fragmentShader:be,uniforms:{uFlowPhase:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uCap:{value:.4},uTilt:{value:c},uSurge:{value:0},uAlpha:{value:0}},transparent:!0,blending:H,depthWrite:!1}),this.needleMesh=new O(f,this.needleMat,y);for(let s=0;s<y;s++)this.needleMesh.setMatrixAt(s,a);this.needleMesh.instanceMatrix.needsUpdate=!0,this.needleMesh.position.z=-.85,this.needleMesh.frustumCulled=!1,this.root.add(this.needleMesh),this.disposables.push(f,this.needleMat);const g=ue(Me,Se,17.3,4.1,6.7,.14,.12,9.1,.06,.11);this.dustMat=new F({vertexShader:xe,fragmentShader:we,transparent:!0,blending:H,depthWrite:!1,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uAllowFg:{value:0},uDpr:{value:1}}}),this.dustPoints=new le(g,this.dustMat),this.dustPoints.frustumCulled=!1,this.root.add(this.dustPoints),this.disposables.push(g,this.dustMat)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uSurge.value=0,this.bgMat.uniforms.uFlare.value=0,this.bgMat.uniforms.uClearMind.value=0,this.needleMat.uniforms.uAlpha.value=0,this.dustMat.uniforms.uAlpha.value=0,this.starLifeArr.fill(0),this.starLifeAttr.needsUpdate=!0;for(const e of this.rings)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0}trigger(e,i,a){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const i=e.breathFloor*e.breathBlend,a=Math.max(e.burstEnvelope,i*1.15);if(a<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const d=Math.min(Math.max(e.dt,0),.05),f=u.clamp(a/.22,0,1),g=u.clamp((e.age-.16)/.72,0,1),s=g<1?Math.sin(g*Math.PI)*Math.pow(1-g,.55):0,b=u.lerp(2.35,.88,e.breathBlend)+s*1.15;this.flowPhase+=d*b;const l=this.level===4,p=this.level>=3,N=l?1:p?.58:.16,D=l?.992:p?.94:.84,C=u.clamp((e.age-.22)/.64,0,1),V=C<1?Math.sin(C*Math.PI)*Math.pow(1-C,.85):0,Y=Math.max(0,Math.sin(this.flowPhase*1.25-1.1)),R=l?e.breathBlend*Math.pow(Y,8):0,L=.57+e.visHalfH/Ae,B=(L-.54)/Math.max(1.5,L-1.42),X=e.cardAspect==="slim_tarot"?.48:.686,k=3.04*.5*.94*B,E=3.04*X*.5*.94*B,x=.05+(.22-.05)*B,q=x+k,G=x-k,j=Math.max(.46,.05+e.visHalfH*.99-q),J=Math.max(.58,G-(.05-e.visHalfH*.95)),U=Math.min(e.visHalfW*.88,Math.max(E*1.1,1.04)),W=(h,t)=>h==="top"?q+j*t:G-J*t;fe(this.bgMesh,this.bgMat,e),this.bgMat.uniforms.uHalfSize.value.set(this.bgMesh.scale.x*.5,this.bgMesh.scale.y*.5),this.bgMat.uniforms.uCardBox.value.set(E,x,k,c),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=a,this.bgMat.uniforms.uSurge.value=s,this.bgMat.uniforms.uBreathMix.value=e.breathBlend,this.bgMat.uniforms.uOledBlack.value=D,this.bgMat.uniforms.uTier.value=N,this.bgMat.uniforms.uFlare.value=V,this.bgMat.uniforms.uClearMind.value=R;const T=u.lerp(1,l?.88:.74,e.breathBlend),Q=l?.98:p?.88:.78;for(const h of this.rings){const{spec:t,mesh:v,mat:n}=h;if(this.level<t.minTier){v.visible=!1;continue}const m=u.clamp((e.age-t.delay)/.28,0,1);v.visible=m>.004;const w=Fe(m),P=W(t.zone,t.bandT),M=U*t.radMul*(1.28-.28*w);v.position.set(I*(P-x),P+(t.zone==="top"?.14:-.14)*(1-m),t.z),n.uniforms.uRadX.value=M,n.uniforms.uRadY.value=M*t.ellip,n.uniforms.uAngle.value=t.seed+this.flowPhase*t.speed*t.dir,n.uniforms.uFlowPhase.value=this.flowPhase,n.uniforms.uSurge.value=s+R*.45,n.uniforms.uAlpha.value=f*T*Q*u.clamp(m*1.4,0,1)}this.starMat.uniforms.uFlowPhase.value=this.flowPhase;for(let h=0;h<A;h++){const t=Pe[h],v=h*4,n=h*2;if(this.level<t.minTier){this.starLifeArr[n]=0,this.starLifeArr[n+1]=0;continue}const m=u.clamp((e.age-t.delay)/.24,0,1),w=u.clamp((e.age-t.delay)/.44,0,1),P=w<1?Math.sin(w*Math.PI)*(1-w*.35):0,M=W(t.zone,t.bandT);this.starPosArr[v]=I*(M-x)+t.xOff*U,this.starPosArr[v+1]=M,this.starPosArr[v+2]=t.size*(.45+.55*m),this.starPosArr[v+3]=t.seed,this.starLifeArr[n]=f*T*m*(l?.98:.88),this.starLifeArr[n+1]=P+R*.35}this.starPosAttr.needsUpdate=!0,this.starLifeAttr.needsUpdate=!0,this.needleMat.uniforms.uFlowPhase.value=this.flowPhase,this.needleMat.uniforms.uHalfW.value=e.visHalfW*1.04,this.needleMat.uniforms.uHalfH.value=e.visHalfH*1.06,this.needleMat.uniforms.uCap.value=l?1:p?.64:.36,this.needleMat.uniforms.uSurge.value=s,this.needleMat.uniforms.uAlpha.value=f*T*(l?.82:p?.66:.52),he(this.dustMat,this.flowPhase,f*T*(l?.92:p?.78:.68),e,1.04,l,p,.42)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{_e as YgoSynchroVfx};
