var w=Object.defineProperty;var x=(l,e,a)=>e in l?w(l,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):l[e]=a;var t=(l,e,a)=>x(l,typeof e!="symbol"?e+"":e,a);import{j as F,d as z,ay as c,aa as k,c as f,aP as S}from"./three-CmCihHPk.js";import{c as u,a as A,s as h,b as M,U as p,G as v}from"./vfxGlslShared-2meBtgGT.js";import"./index-CdAIPXDT.js";import"./BgmPlayer-B3KQUpjw.js";const P=`
  uniform float uFreezeAge;
  vec3 shelf(vec2 p, float t, float age, float tier){
    if(p.y>.16)return vec3(0.);
    float x=p.x, a=abs(x);
    float grain=noise(vec2(x*9.2,3.8));
    float strata=noise(vec2(x*31.,12.3))+.44*noise(vec2(x*76.,6.1));
    float crown=smoothstep(.2,.94,a);
    float ridge=-.496+.20*crown+.025*(grain-.45)+.008*(strata-.67)+.062*x
      +.024*sin(x*8.5)*crown;
    float z=ridge-p.y;
    float reach=.81*a+.39*abs(z)+.07*grain;
    float front=1.18*smoothstep(.02,1.02,age);
    float wake=1.-smoothstep(front-.12,front+.06,reach);
    float rim=exp(-sq((front-reach)*16.));
    float edge=exp(-abs(z)*148.)+.27*exp(-abs(z)*34.);
    float stage=step(.4,tier);
    float royal=step(.9,tier);
    float sweep=.74*sin(.77*t+.64)+.16*sin(1.48*t);
    float beam=exp(-sq((x-sweep+z*.48)*6.5));
    float radiance=.46+.41*grain+.94*beam+1.5*rim;
    vec3 glacial=mix(vec3(.32,.68,1.),vec3(.27,1.,.88),grain);
    vec3 c=glacial*(.12+.25*rim+.12*beam)*exp(-abs(z)*8.);
    c+=mix(glacial,vec3(.86,.99,1.),.56)*edge*radiance;
    if(stage>.5 && z>-.122) {
      // Blue light travels underneath a glassy upper surface. The glint
      // diffuses into the surrounding mist before it reaches the card.
      float plane=z+.049+.018*grain;
      float streak=noise(vec2(x*6.-.7*t,z*121.));
      float skim=exp(-abs(plane)*43.)*(.32+streak*.88);
      c+=glacial*skim*(.46+.52*beam+.38*rim);
      c+=vec3(.58,.88,1.)*exp(-abs(plane)*190.)*(.38+1.21*beam)*streak;
      // Slant the light along ice strata, then extinguish it inside the shelf.
      float path=x+(.34-.69*x)*z+.035*grain;
      float fault=noise(vec2(path*32.,p.y*4.1));
      float grain2=noise(vec2(path*84.+2.7*fault,z*7.));
      float fissure=abs(fault-.44+.21*(grain2-.5));
      float scatter=exp(-fissure*25.)+.45*fault+.12*grain2;
      float depth=exp(-max(z,0.)*(7.5+4.*grain2))*smoothstep(-.006,.01,z);
      float lip=exp(-abs(z-.017-.035*fault-.016*grain)*104.);
      c+=glacial*(scatter*(.51+1.03*beam+.58*rim)+lip*.46)*depth;
      c+=vec3(.21,.28,.94)*exp(-sq((z-.08)*10.))*grain2*.25;
    }
    float arc=z+.12+.19*crown+.04*grain-.055*x;
    float back=smoothstep(.28,.75,a)*(.36+.64*grain);
    c+=vec3(.24,.67,.91)*(exp(-abs(arc)*70.)+.29*exp(-abs(arc)*9.))*back*royal;
    c+=glacial*rim*.31*exp(-abs(z)*2.6);
    return c*wake*(.55+.50*tier)*smoothstep(-.82,-.55,p.y)*(1.-smoothstep(-.1,.16,p.y));
  }
`,C=112,T=16,_=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uOledBlack;
  uniform float uAspect;
  uniform float uTier;
  varying vec2 vUv;

  ${v}
  ${P}

  void main() {
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35), p.y);
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    vec3 zenithCol = mix(vec3(0.008, 0.018, 0.044), vec3(0.001, 0.004, 0.012), uOledBlack);
    vec3 horizonCol = mix(vec3(0.018, 0.052, 0.088), vec3(0.008, 0.026, 0.048), uOledBlack);
    float hGrad = 1.0 - smoothstep(-0.98, 0.36, p.y);
    vec3 col = mix(zenithCol, horizonCol, hGrad);

    // Subtle frosted lower horizon atmospheric reflection tinted gently by overhead aurora drift
    float mist = noise(vec2(pa.x * 2.4 + uFlowPhase * 0.09, p.y * 3.1 - uFlowPhase * 0.04));
    float mist2 = noise(vec2(pa.x * 4.8 - uFlowPhase * 0.06, p.y * 5.2));
    float lowBand = exp(-sq((p.y + 0.90) / 0.30));
    float skySway = 0.5 + 0.5 * sin(pa.x * 2.2 - uFlowPhase * 0.32);
    vec3 frostTint = mix(vec3(0.14, 0.44, 0.56), vec3(0.18, 0.62, 0.58), skySway);
    col += frostTint * lowBand * (0.20 + 0.28 * (mist * 0.65 + mist2 * 0.35)) * (0.62 + 0.38 * uTier);

    // Crisp multi-temperature polar stars twinkling quietly across the upper rest area
    vec2 cell = floor(pa * 30.0);
    vec2 loc = fract(pa * 30.0) - 0.5;
    float sSeed = hash21(cell);
    float skyMask = smoothstep(-0.48, 0.22, p.y) * step(0.932, sSeed);
    vec2 jOff = (vec2(hash21(cell + 17.3), hash21(cell + 41.7)) - 0.5) * 0.68;
    float d2 = dot(loc - jOff, loc - jOff);
    float star = exp(-d2 * mix(145.0, 72.0, fract(sSeed * 13.1)));
    float twinkle = 0.38 + 0.62 * sin(uFlowPhase * (1.2 + fract(sSeed * 23.0) * 2.0) + sSeed * 57.0);
    float temp = fract(sSeed * 7.7);
    vec3 starCol = temp < 0.45
      ? vec3(0.78, 0.90, 1.00)
      : (temp < 0.84 ? vec3(0.96, 0.98, 1.00) : vec3(1.00, 0.93, 0.82));
    col += starCol * star * skyMask * twinkle * 0.72;

    if (uFreezeAge >= 0.) col += shelf(p,uFlowPhase,uFreezeAge,uTier);
    col = softShoulder(col * (0.62 + 0.48 * uEnv), 0.46);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.86, 0.988, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,O=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uAlpha, uLift;
  uniform float uAspect;
  uniform float uTier;
  varying vec2 vUv;

  ${v}

  vec3 evaluateCurtain(vec2 p, float baseY, float scaleX, float speed, float seed, float heightScale) {
    float t = uFlowPhase * speed;
    vec3 accum = vec3(0.0);

    // Authentic multi-altitude aurora emission palette (glacial cyan-mint -> 557.7nm green-teal -> 427.8nm cerulean -> 630.0nm misty violet)
    vec3 lowCyan = vec3(0.32, 0.94, 0.88);
    vec3 midEmerald = vec3(0.18, 0.88, 0.68);
    vec3 highAzure = vec3(0.24, 0.56, 0.96);
    vec3 crownViolet = vec3(0.56, 0.34, 0.88);

    // 6-step perspective depth slice walk along softly converging magnetic zenith field lines
    for (int i = 0; i < 6; i++) {
      float fi = float(i) / 5.0;
      float depthScale = mix(0.88, 1.18, fi);
      vec2 sp = p * depthScale;
      // Gently tilt ray coordinate inward toward overhead magnetic zenith
      float zenithX = sp.x * (1.0 - max(sp.y + 0.1, 0.0) * 0.22);

      // Organic billowing double-S pleated ribbon trajectory
      float drift = t * (0.28 + 0.05 * fi) + seed * 3.7;
      float nWarp = noise(vec2(zenithX * scaleX * 1.15 + drift * 0.45, seed * 2.3 + fi * 0.32));
      float foldCurve = sin(zenithX * scaleX * 2.35 + drift + nWarp * 1.9) * 0.165
        + cos(zenithX * scaleX * 4.10 - drift * 0.72 + fi * 0.55) * 0.072;
      float slopeTilt = zenithX * (seed > 1.5 ? -0.18 : 0.22);
      float ribbonY = baseY + foldCurve + slopeTilt + fi * 0.078;

      float dy = (p.y - ribbonY) / heightScale;
      // Silky feathered lower roll-off and long upward ionization taper (ZERO razor horizontal edge!)
      float lowFade = smoothstep(-0.18, 0.11, dy);
      float highFade = exp(-max(dy, 0.0) * 2.15) * (1.0 - smoothstep(0.95, 1.38, dy));
      float belly = lowFade * highFade;

      if (belly > 0.002) {
        // Fine vertically sheared ionization curtain filaments gliding in asynchronous substorm ripples
        float rayCoord = zenithX * scaleX * 10.5 + nWarp * 3.4 + fi * 0.9;
        float rayBroad = noise(vec2(rayCoord * 0.55 - t * 0.26, dy * 0.45 + seed));
        float rayFine = noise(vec2(rayCoord * 1.35 + t * 0.38, dy * 0.32 + fi * 1.4));
        float rays = 0.36 + 0.64 * (rayBroad * 0.56 + rayFine * 0.44);

        // Natural path-length brightening where S-fold pleats curve obliquely toward the viewer
        float foldSlope = cos(zenithX * scaleX * 2.35 + drift + nWarp * 1.9) * 0.39;
        float pleatDensity = 0.68 + 0.52 / (1.0 + sq(foldSlope * 3.2));

        // Gentle asynchronous horizontal substorm brightness wave
        float substorm = 0.62 + 0.38 * sin(zenithX * 3.1 - uFlowPhase * (0.58 + 0.14 * seed) + nWarp * 2.2);

        float alt = clamp((dy + 0.06) * 1.05 + fi * 0.14, 0.0, 1.0);
        vec3 altCol = mix(lowCyan, midEmerald, smoothstep(0.0, 0.30, alt));
        altCol = mix(altCol, highAzure, smoothstep(0.28, 0.66, alt));
        altCol = mix(altCol, crownViolet, smoothstep(0.62, 0.98, alt));

        float sliceWeight = (1.0 - fi * 0.42) / 3.85;
        accum += altCol * belly * rays * pleatDensity * substorm * sliceWeight;
      }
    }
    return accum;
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x))
      * smoothstep(0.0, 0.09, vUv.y) * (1.0 - smoothstep(0.91, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35) * 1.42, p.y - uLift);

    // Primary majestic upper-sky pleated aurora drape
    vec3 col = evaluateCurtain(pa, 0.24, 1.15, 0.62, 0.7, 0.58) * 1.08;
    // Secondary deeper distant drape rising behind the upper crest
    col += evaluateCurtain(pa, 0.46, 1.48, 0.46, 2.3, 0.64) * mix(0.45, 0.88, uTier);
    // Whisper lower-flank veil curling softly past the sides on T3/T4 without crossing behind card center
    float flankOpen = smoothstep(0.28, 0.86, abs(p.x));
    col += evaluateCurtain(pa, -0.06, 1.32, 0.52, 4.1, 0.52) * flankOpen * 0.42 * uTier;

    // Gentle darkening right at center chest so card art stays crisp & unwashed
    float cardCalm = 1.0 - smoothstep(0.22, 0.78, length(vec2(p.x * 1.05, (p.y + 0.06) * 0.78)));
    col *= (1.0 - cardCalm * 0.38);

    // Hue-preserving soft shoulder preventing saturated teal-white clipping
    if (uLift > 0.0) {
      // Expose the fine parallel strands across the narrow strip above the card.
      float strand = noise(vec2(pa.x * 55.0 - pa.y * 4.0 - uFlowPhase * 1.3, pa.y * 1.6));
      col *= (1.06 + 1.36 * strand) * (0.90 + 0.22 * uTier);
    }
    float m = max(col.r, max(col.g, col.b));
    col = col / (1.0 + m * 0.62);

    float lum = max(col.r, max(col.g, col.b));
    float alpha = clamp((uLift > 0.0 ? sqrt(max(lum,0.0)) : lum) * 1.32 * edgeFade * uAlpha, 0.0, 0.92);
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,U=`
  attribute float aSeed;
  attribute float aSize;
  attribute float aTierRank;
  attribute float aIsFg;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uDensityCap;
  uniform float uAllowFg;
  uniform float uDpr, uFreezeAge;
  varying float vAlpha;
  varying float vSoft;
  varying float vTint;

  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float keep = tierKeep * fgKeep;

    float layer = fract(aSeed * 5.1);
    float fallSpd = mix(0.038, 0.088, aIsFg > 0.5 ? 0.9 : layer);
    // Freeze in sequence. The crystal continues to catch light at rest.
    float clock=uFlowPhase;
    if (uFreezeAge>=0. && layer<.84) {
      float stop=.55+.75*fract(aSeed*11.4);
      clock=min(clock,stop);
    }
    float cyc = fract(aSeed * 2.93 + clock * fallSpd);
    float side = step(0.5, fract(aSeed * 7.7)) > 0.5 ? 1.0 : -1.0;
    float baseX = aIsFg > 0.5
      ? side * (0.85 + fract(aSeed * 6.13) * 0.15) * uHalfW
      : (fract(aSeed * 11.41) - 0.5) * 2.18 * uHalfW;
    float breeze = sin(clock * (0.48 + layer * 0.34) + aSeed * 18.0) * (aIsFg > 0.5 ? 0.11 : 0.18)
      + (cyc - 0.5) * 0.28 * uHalfW;
    float x = baseX + breeze;
    float y = (0.5 - cyc) * uHalfH * 2.18;
    float z = aIsFg > 0.5 ? 0.58 : (-0.79 - (1.0 - layer) * 0.16);

    float env = sin(cyc * 3.14159265);
    float shimmer = 0.72 + 0.28 * sin(uFlowPhase * (1.4 + layer * 1.6) + aSeed * 29.0);
    vAlpha = env * shimmer * uAlpha * keep * (aIsFg > 0.5 ? 0.54 : mix(0.46, 0.86, layer));
    if (uFreezeAge>=0.) {
      float catchLight=exp(-abs(x/uHalfW-.72*sin(.77*uFlowPhase+.64)+.08*y)*5.);
      vAlpha*=1.15+catchLight*2.4;
    }
    vSoft = aIsFg > 0.5 ? 1.0 : layer * 0.55;
    vTint = fract(aSeed * 8.3);

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float px = aSize * (aIsFg > 0.5 ? 205.0 : mix(82.0, 148.0, layer)) * uDpr;
    gl_PointSize = keep > 0.01 ? clamp(px / max(-mvPos.z, 0.5), 2.0, 28.0) : 0.0;
  }
`,E=`
  precision highp float;
  varying float vAlpha;
  varying float vSoft;
  varying float vTint;

  float sq(float x) { return x * x; }

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float crisp = exp(-r * r * 5.8);
    float bokeh = (1.0 - smoothstep(0.42, 0.98, r)) * (0.72 + 0.28 * exp(-sq((r - 0.64) / 0.18)));
    float shape = mix(crisp, bokeh, vSoft);
    vec3 tint = mix(vec3(0.84, 0.96, 1.00), vec3(0.76, 0.98, 0.94), vTint * 0.45);
    vec3 col = mix(tint, vec3(1.0), 0.58 * (1.0 - vSoft * 0.45));
    gl_FragColor = vec4(col, clamp(shape * vAlpha, 0.0, 0.90));
  }
`;class R{constructor(){t(this,"root",new F);t(this,"skyMesh");t(this,"skyMat");t(this,"curtainMesh");t(this,"curtainMat");t(this,"snowMat");t(this,"disposables",[]);t(this,"active",!1);t(this,"level",2);t(this,"flowPhase",0);this.root.visible=!1;const e=u(this.root,this.disposables,_,{uFlowPhase:{value:0},uEnv:{value:0},uFreezeAge:{value:-1},uOledBlack:{value:.84},uAspect:{value:.46},uTier:{value:0}},-.98,S,p);this.skyMesh=e.mesh,this.skyMat=e.mat,this.skyMat.forceSinglePass=!0;const a=u(this.root,this.disposables,O,{uFlowPhase:{value:0},uLift:{value:0},uAlpha:{value:0},uAspect:{value:.46},uTier:{value:0}},-.91,c,p);this.curtainMesh=a.mesh,this.curtainMat=a.mat,this.curtainMat.forceSinglePass=!0;const o=A(C,T,17.9,2.3,6.3,.14,.14,9.7,.065,.11);this.snowMat=new z({vertexShader:U,fragmentShader:E,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uAllowFg:{value:0},uDpr:{value:1},uFreezeAge:{value:-1}},transparent:!0,blending:c,depthWrite:!1}),this.root.add(new k(o,this.snowMat)),this.disposables.push(o,this.snowMat)}resetSubLayers(){this.flowPhase=0,this.skyMat.uniforms.uEnv.value=0,this.curtainMat.uniforms.uAlpha.value=0,this.snowMat.uniforms.uAlpha.value=0}trigger(e,a,o){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const a=e.breathFloor*e.breathBlend,o=e.profile?.subject==="freeze",m=o?e.age:-1;this.skyMat.uniforms.uFreezeAge.value=this.snowMat.uniforms.uFreezeAge.value=m;const r=o?Math.min(1,e.burstEnvelope+a*1.48):Math.max(e.burstEnvelope,a*1.18);if(r<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const d=Math.min(Math.max(e.dt,0),.05),g=f.lerp(1.48,.76,e.breathBlend);this.flowPhase+=d*g;const s=this.level===4,i=this.level>=3,n=s?1:i?.58:.16,y=s?.96:i?.89:.8,b=1-Math.pow(1-f.clamp(e.age/.52,0,1),2.4);h(this.skyMesh,this.skyMat,e),this.skyMat.uniforms.uFlowPhase.value=this.flowPhase,this.skyMat.uniforms.uEnv.value=r,this.skyMat.uniforms.uOledBlack.value=y,this.skyMat.uniforms.uTier.value=n,h(this.curtainMesh,this.curtainMat,e),this.curtainMat.uniforms.uFlowPhase.value=this.flowPhase,this.curtainMat.uniforms.uAlpha.value=(o?Math.min(1,e.burstEnvelope+a*1.95):r)*b*(s?1.04:i?.9:.78),this.curtainMat.uniforms.uTier.value=n,this.curtainMat.uniforms.uLift.value=e.profile?e.profile.subject==="snow"?.22:.29:0,M(this.snowMat,this.flowPhase,Math.max(e.burstEnvelope*.92,a*.96),e,1.04,s,i,.4)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{R as IceFrostVfx};
