var b=Object.defineProperty;var M=(l,a,e)=>a in l?b(l,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[a]=e;var t=(l,a,e)=>M(l,typeof a!="symbol"?a+"":a,e);import{j as A,d as F,ay as P,aa as T,c as u,aP as y}from"./three-CmCihHPk.js";import{c as x,a as q,s as B,b as _,e as R,f as C}from"./vfxGlslShared-9VEV6OX8.js";import"./index-CLr32AHj.js";import"./BgmPlayer-B3KQUpjw.js";const I=`
  precision highp float;
  uniform float uFlow, uAge, uLevel, uAlpha, uBurst, uBreath, uAspect;
  uniform float uSlashProg, uSlashStr, uSwipeStr, uSwipeSide;
  varying vec2 vUv;
  ${R}
  ${C}

  float clawArc(vec2 q, float yOffset, float bend, float span, float width, float prog, float seed) {
    float head = mix(-span, span, prog);
    float curve = q.y - yOffset - bend * sq(q.x / max(0.25, span));
    float jag = (noise(vec2(q.x * 7.5 + seed, uFlow * 1.4 - seed * 0.5)) - 0.5) * width * 1.65;
    float d = abs(curve + jag);
    float along = smoothstep(-span * 1.08, -span * 0.32, q.x) * (1.0 - smoothstep(head - 0.14, head + 0.08, q.x));
    float taper = clamp(1.0 - sq(q.x / max(0.25, span * 1.04)), 0.0, 1.0);
    float w = max(0.0028, width * (0.28 + 0.72 * sqrt(taper)));
    float core = exp(-sq(d / w));
    float aura = exp(-sq(d / (w * 4.6))) * 0.42;
    return (core * 1.25 + aura) * along;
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

    // Nocturnal indigo-obsidian brooding fog with escalating OLED shadow depth (T2 -> T3 -> T4)
    vec2 fogUv = vec2(p.x * 1.55 - uFlow * 0.12, p.y * 1.30 - uFlow * 0.19);
    float f1 = fbm3(fogUv);
    float f2 = fbm3(fogUv * 1.85 + vec2(f1 * 0.95, -f1 * 0.72));
    float radial = length(p * vec2(0.86 / max(0.36, uAspect), 0.78));
    float outerRing = smoothstep(0.24, 0.92, radial) * (1.0 - smoothstep(1.02, 1.48, radial));
    float shadowWell = 1.0 - smoothstep(0.14, 0.62, radial);

    vec3 obsidian = mix(vec3(0.022, 0.015, 0.044), vec3(0.006, 0.004, 0.015), isT3 * 0.55 + isT4 * 0.45);
    vec3 twilightIndigo = vec3(0.18, 0.09, 0.36);
    vec3 plumVeil = vec3(0.46, 0.14, 0.48);
    vec3 riftViolet = vec3(0.76, 0.42, 1.00);
    vec3 talonSilver = vec3(0.96, 0.89, 1.00);

    vec3 col = obsidian;
    col = mix(col, twilightIndigo * 0.62, f2 * outerRing * (0.58 + 0.28 * isT3) * uiClear);
    col += plumVeil * pow(max(0.0001, f1 * f2), 1.45) * outerRing * (0.42 + 0.36 * isT3 + 0.22 * isT4) * uiClear;
    col *= (1.0 - shadowWell * (0.34 + 0.22 * isT4));

    // Wide outer-frame diagonal rising shadow plumes flanking the hero card
    float flankMask = smoothstep(uAspect * 0.26, uAspect * 0.88, abs(p.x)) * uiClear;
    vec2 plumeUv = vec2(p.x * 3.1, p.y * 1.65 - uFlow * 0.38 - abs(p.x) * 1.1);
    float plume = smoothstep(0.42, 0.84, fbm3(plumeUv)) * flankMask * (0.32 + 0.44 * isT3 + 0.24 * isT4);
    col += mix(twilightIndigo, plumVeil, f1) * plume * (0.65 + 0.35 * uBurst);

    // Signature 3-talon diagonal claw-slash rift tearing across frame during reveal
    float span = min(uAspect * 1.16, 0.78);
    vec2 sqP = rot2(-0.56) * (p - vec2(0.0, 0.07));
    float cMid = clawArc(sqP, 0.0, 0.07, span, 0.012, uSlashProg, 1.7);
    float cTop = clawArc(sqP, 0.145, 0.095, span * 0.88, 0.0092, clamp(uSlashProg * 1.06 - 0.04, 0.0, 1.0), 5.3);
    float cBot = clawArc(sqP, -0.145, 0.048, span * 0.84, 0.0086, clamp(uSlashProg * 1.08 - 0.08, 0.0, 1.0), 9.1);
    float slashEnergy = (cMid * 1.12 + cTop * 0.82 + cBot * 0.78) * uSlashStr;
    float riftScar = (exp(-sq((sqP.y - 0.07 * sq(sqP.x / max(0.25, span))) / 0.068)) * (1.0 - smoothstep(span * 0.7, span * 1.08, abs(sqP.x)))) * uSlashStr;
    col *= (1.0 - clamp(riftScar * 0.58, 0.0, 0.62));
    col += mix(plumVeil, riftViolet, 0.62) * slashEnergy * 0.76;
    col += talonSilver * pow(max(0.0001, clamp(slashEnergy * 0.68, 0.0, 1.35)), 2.2) * 0.88;

    // Residual breath signature: slow glowing twin flank scar-wisp & alternating prowling micro-swipe
    float scarIdle = (exp(-sq((sqP.y - 0.145) / 0.036)) + exp(-sq((sqP.y + 0.145) / 0.036)))
      * flankMask * (0.55 + 0.45 * sin(sqP.x * 4.2 - uFlow * 1.45)) * uBreath * (0.14 + 0.14 * isT4);
    col += mix(plumVeil, riftViolet, 0.45) * scarIdle;

    if (uSwipeStr > 0.004) {
      vec2 sp = rot2(uSwipeSide > 0.0 ? -0.62 : 0.62) * (p - vec2(uSwipeSide * uAspect * 0.58, 0.12));
      float swSpan = span * 0.54;
      float sw = clawArc(sp, 0.0, 0.04, swSpan, 0.008, 1.0, 3.1)
               + clawArc(sp, 0.085, 0.05, swSpan * 0.82, 0.006, 1.0, 7.4) * 0.68;
      col += mix(riftViolet, talonSilver, 0.42) * sw * uSwipeStr * 0.64 * uiClear;
    }

    // Brief nocturnal flash crown right as the claw rift ignites
    float crownAge = clamp(uAge / 0.34, 0.0, 1.0);
    float crown = exp(-sq(radial / 0.78)) * sin(crownAge * 3.14159) * (1.0 - crownAge * 0.35) * (0.26 + 0.24 * isT3 + 0.20 * isT4);
    col += mix(riftViolet, talonSilver, 0.5) * crown;

    col = softShoulder(col, 0.44);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float baseOpacity = mix(0.68, 0.94, isT3 * 0.58 + isT4 * 0.42);
    float outAlpha = clamp(baseOpacity * visRamp * uAlpha * edgeFade, 0.0, 0.96);
    if (outAlpha < 0.004) discard;
    gl_FragColor = vec4(col, outAlpha);
  }
`,U=`
  attribute float aSeed, aSize, aTierRank, aIsFg;
  uniform float uFlowPhase, uAlpha, uHalfW, uHalfH, uDensityCap, uAllowFg, uDpr;
  varying float vAlpha, vTone, vFg;
  void main() {
    float vis = aIsFg > 0.5 ? uAllowFg : step(aTierRank, uDensityCap);
    float t = fract(aSeed + uFlowPhase * (0.08 + fract(aSeed * 7.3) * 0.07));
    float side = aSeed > 0.5 ? 1.0 : -1.0;
    float lane = aIsFg > 0.5 ? (0.64 + fract(aSeed * 11.1) * 0.42) : (0.18 + fract(aSeed * 13.7) * 0.92);
    float sway = sin(uFlowPhase * 1.45 + aSeed * 19.0) * 0.14;
    vec3 wp = vec3(
      (side * lane + sway) * uHalfW,
      (t * 2.12 - 1.06) * uHalfH,
      aIsFg > 0.5 ? 0.58 : -0.82
    );
    float fade = smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.76, 1.0, t));
    float flicker = 0.58 + 0.42 * sin(uFlowPhase * 3.1 + aSeed * 27.0);
    vAlpha = uAlpha * vis * fade * flicker * (aIsFg > 0.5 ? 0.72 : 0.78);
    vTone = fract(aSeed * 17.9);
    vFg = aIsFg;
    vec4 mv = modelViewMatrix * vec4(wp, 1.0);
    gl_PointSize = clamp(aSize * uDpr * (6.2 / max(1.5, -mv.z)), 1.5, aIsFg > 0.5 ? 24.0 : 14.0);
    gl_Position = projectionMatrix * mv;
  }
`,L=`
  precision highp float;
  varying float vAlpha, vTone, vFg;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c) * 2.0;
    if (r > 1.0) discard;
    float falloff = vFg > 0.5 ? exp(-r * r * 3.2) : exp(-r * r * 5.4);
    vec3 plum = vec3(0.66, 0.28, 0.86);
    vec3 lavender = vec3(0.88, 0.72, 1.00);
    vec3 col = mix(plum, lavender, smoothstep(0.25, 0.92, vTone));
    gl_FragColor = vec4(col, vAlpha * falloff);
  }
`,V=60,k=10;class j{constructor(){t(this,"root",new A);t(this,"disposables",[]);t(this,"bgMesh");t(this,"bgMat");t(this,"moteMat");t(this,"active",!1);t(this,"level",2);t(this,"flowPhase",0);this.root.name="DarknessRiftVfx";const a=x(this.root,this.disposables,I,{uFlow:{value:0},uAge:{value:0},uLevel:{value:2},uAlpha:{value:0},uBurst:{value:0},uBreath:{value:0},uAspect:{value:.46},uSlashProg:{value:0},uSlashStr:{value:0},uSwipeStr:{value:0},uSwipeSide:{value:1}},-.93,y);this.bgMesh=a.mesh,this.bgMat=a.mat;const e=q(V,k,17.3,2.9,9.1,11.5,9,6.7,4.8,7.2);this.moteMat=new F({vertexShader:U,fragmentShader:L,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:2},uHalfH:{value:3.6},uDensityCap:{value:.72},uAllowFg:{value:0},uDpr:{value:1}},transparent:!0,blending:P,depthWrite:!1});const s=new T(e,this.moteMat);s.frustumCulled=!1,this.root.add(s),this.disposables.push(e,this.moteMat),this.root.visible=!1}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uFlow.value=0,this.bgMat.uniforms.uAge.value=0,this.bgMat.uniforms.uAlpha.value=0,this.bgMat.uniforms.uBurst.value=0,this.bgMat.uniforms.uBreath.value=0,this.bgMat.uniforms.uSlashProg.value=0,this.bgMat.uniforms.uSlashStr.value=0,this.bgMat.uniforms.uSwipeStr.value=0,this.moteMat.uniforms.uAlpha.value=0}trigger(a,e,s){if(this.resetSubLayers(),a<=1){this.clear(!0);return}this.active=!0,this.level=a,this.bgMat.uniforms.uLevel.value=a,this.root.visible=!0}update(a){if(!this.active)return;const e=Math.min(.05,Math.max(0,a.dt)),s=this.level>=4,o=this.level>=3,c=u.lerp(1.22,.62,a.breathBlend)*(s?1.12:1);this.flowPhase+=e*c,B(this.bgMesh,this.bgMat,a);const v=(s?Math.max(a.breathFloor,.5):o?Math.max(a.breathFloor,.34):0)*a.breathBlend*(.92+.08*Math.sin(this.flowPhase*1.15)),m=a.burstEnvelope*a.easeRise*(s?1:o?.94:.72),r=Math.max(m,v*(a.inBreathMode?1:a.nonKeeperFade)),g=u.clamp(a.age/.42,0,1),d=1-Math.pow(1-g,3.4),i=u.clamp(a.age/.92,0,1),w=i>0&&i<1?Math.sin(i*Math.PI)*(1-i*.28)*(s?1.24:o?1.02:.76):0;let n=0,h=1;if(o&&a.age>1.75){const f=a.age-1.75,S=Math.floor(f/2.85),p=f%2.85/.52;h=S%2===0?1:-1,p<1&&(n=Math.sin(p*Math.PI)*a.breathBlend*(s?.95:.72))}this.bgMat.uniforms.uFlow.value=this.flowPhase,this.bgMat.uniforms.uAge.value=a.age,this.bgMat.uniforms.uAlpha.value=r,this.bgMat.uniforms.uBurst.value=a.burstEnvelope,this.bgMat.uniforms.uBreath.value=a.breathBlend,this.bgMat.uniforms.uSlashProg.value=d,this.bgMat.uniforms.uSlashStr.value=w,this.bgMat.uniforms.uSwipeStr.value=n,this.bgMat.uniforms.uSwipeSide.value=h,_(this.moteMat,this.flowPhase,r,a,1.04,s,o,.42),!a.inBreathMode&&r<=.004&&a.age>.35&&this.clear(!0)}clear(a){this.active=!1,this.resetSubLayers(),this.root.visible=!1}dispose(){this.disposables.forEach(a=>a.dispose())}}export{j as DarknessRiftVfx};
