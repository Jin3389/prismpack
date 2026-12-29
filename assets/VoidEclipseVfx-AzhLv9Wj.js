var T=Object.defineProperty;var F=(c,e,a)=>e in c?T(c,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):c[e]=a;var n=(c,e,a)=>F(c,typeof e!="symbol"?e+"":e,a);import{j as O,d as M,D as S,aP as A,M as w,P as k,B as R,H as u,ay as z,V as _,aa as P,c as y}from"./three-BGhJ2h_g.js";import{dH as p}from"./index-hdOX_iJS.js";import"./BgmPlayer-B3KQUpjw.js";const b=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,C=`
  precision highp float;
  uniform float uTime, uOpacity, uSnap, uTier, uAspect;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.75, 2.75);
    float r = length(p * vec2(1.0, 0.78));

    // Deep obsidian-velvet negative space (card center stays calm & ultra-high-contrast)
    vec3 col = mix(vec3(0.008, 0.004, 0.022), vec3(0.032, 0.012, 0.072), smoothstep(0.35, 1.45, r) * 0.85);

    // Subtle gravitationally sheared outer ultraviolet nebula in far margins
    vec2 lensed = p + p * (0.14 / max(0.32, r * r));
    float nebA = noise(lensed * 2.2 + vec2(uTime * 0.04, -uTime * 0.03));
    float nebB = noise(lensed * 4.4 - vec2(uTime * 0.05, uTime * 0.04));
    float marginMask = smoothstep(0.62, 1.38, r);
    col += vec3(0.18, 0.06, 0.36) * (nebA * 0.6 + nebB * 0.4) * marginMask * (0.28 + 0.16 * uTier) * uSnap;

    // Distant micro-stars gently bent around the outer margins (zero clutter behind card)
    vec2 cell = floor(lensed * 18.0);
    vec2 f = fract(lensed * 18.0) - 0.5;
    float rnd = hash21(cell);
    if (rnd > 0.965) {
      float twinkle = 0.6 + 0.4 * sin(uTime * (2.2 + fract(rnd * 37.0) * 3.0) + rnd * 40.0);
      float star = (1.0 / (1.0 + dot(f, f) * 180.0)) * marginMask * twinkle * uSnap;
      col += vec3(0.76, 0.64, 1.0) * star * 0.65;
    }

    // 8-bit OLED dithering to eliminate dark-violet gradient banding
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;

    float alpha = clamp(uOpacity * 0.96, 0.0, 0.97);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,D=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uOpacity, uSurge, uShock, uTier;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Tilt entire black-hole plane -14 deg for cinematic asymmetry
    vec2 tp = mat2(0.9703, 0.2419, -0.2419, 0.9703) * p;
    vec2 u = tp / max(0.001, r);

    // Pure Cartesian cos(2*theta - omega*t) — ZERO atan() branch-cut seam!
    float c2 = u.x * u.x - u.y * u.y;
    float s2 = 2.0 * u.x * u.y;
    float wt = uTime * 1.15;
    float rotWave = 0.55 + 0.45 * (c2 * cos(wt) + s2 * sin(wt));

    // Pitch-black event horizon shadow core
    float horizon = 1.0 - smoothstep(0.242, 0.286, r);

    // Razor-sharp Lorentzian photon ring + secondary gravitationally lensed Einstein halo
    float photonRing = 1.0 / (1.0 + ppSq((r - 0.294) / 0.0065));
    float einsteinArch = (1.0 / (1.0 + ppSq((r - 0.355) / 0.022))) * (0.35 + 0.65 * abs(u.y)) * (0.65 + 0.35 * rotWave);

    // Tilted Keplerian swirling accretion disk (seamless Cartesian spiral rotation)
    vec2 dp = vec2(tp.x, tp.y * 3.35);
    float dr = length(dp);
    float swirlRot = 1.55 / max(dr, 0.16) - uTime * 1.25;
    float sc = cos(swirlRot), ss = sin(swirlRot);
    vec2 sp = mat2(sc, -ss, ss, sc) * dp;
    float turb = noise(sp * 3.8 + vec2(0.0, -uTime * 0.45)) * 0.62
               + noise(sp * 8.4 + vec2(uTime * 0.42, uTime * 0.68)) * 0.38;
    float diskBand = smoothstep(0.25, 0.35, dr) * (1.0 - smoothstep(0.46, 0.94, dr));

    // Relativistic Doppler beaming (approaching left limb glows silver-violet, receding right shifts deep amethyst)
    float doppler = 0.72 + 0.44 * smoothstep(-0.65, 0.65, -tp.x);
    float disk = diskBand * (0.38 + 0.88 * turb) * doppler;

    // Act-1 gravitational shock-ring expanding outward from event horizon on reveal
    float shockRing = (1.0 / (1.0 + ppSq((r - uShock) / 0.015))) * (1.0 - smoothstep(0.68, 0.98, uShock)) * 0.95;

    float outerFade = 1.0 - smoothstep(0.74, 0.99, r);
    float glowAlpha = clamp((photonRing * 1.08 + einsteinArch * 0.62 + disk * 0.90 + shockRing) * outerFade, 0.0, 1.0);
    float alpha = clamp(max(horizon * 0.90, glowAlpha) * uOpacity, 0.0, 0.96);
    if (alpha < 0.01) discard;

    vec3 deepVoid = vec3(0.02, 0.008, 0.06);
    vec3 royalAmethyst = vec3(0.46, 0.16, 0.92);
    vec3 silverViolet = vec3(0.84, 0.72, 1.0);
    vec3 starWhite = vec3(0.98, 0.94, 1.0);

    vec3 col = mix(deepVoid, royalAmethyst, clamp(disk * 0.78 + einsteinArch * 0.68, 0.0, 1.0));
    col = mix(col, silverViolet, clamp(disk * doppler * turb * 0.62 + shockRing * 0.7, 0.0, 1.0));
    col = mix(col, starWhite, clamp(photonRing * (0.86 + uSurge * 0.30) + shockRing * 0.55, 0.0, 1.0));
    col *= (1.0 - horizon * 0.95);
    col += (hash21(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(col, alpha);
  }
`,E=`
  attribute float aAngle, aRadius, aSpeed, aSize, aRank, aKeep, aFg, aSeed;
  uniform vec2 uOrigin;
  uniform float uTime, uEase, uNonKeeper, uDensityCap, uAllowFg, uDpr;
  varying float vAlpha, vHot, vSeed;

  void main() {
    float gate = step(aRank, uDensityCap) * mix(1.0, uAllowFg, aFg);
    float keep = mix(uNonKeeper, 1.0, aKeep);

    vec3 pos;
    float hot = 0.0;
    float fade = 1.0;
    if (aFg > 0.5) {
      // Outer-margin foreground void motes (strictly |x| > 1.42, gentle gravity drift)
      float driftY = mod(position.y - uTime * (0.14 + fract(aSeed * 5.7) * 0.16) + 3.5, 7.0) - 3.5;
      float swayX = position.x + sin(uTime * 0.85 + aSeed * 6.2831) * 0.12;
      pos = vec3(swayX, driftY, position.z);
      fade = smoothstep(-3.45, -2.5, pos.y) * (1.0 - smoothstep(2.5, 3.45, pos.y));
      hot = 0.5 + 0.5 * sin(uTime * 3.4 + aSeed * 15.0);
    } else {
      // Continuous Keplerian infall spiral toward the event horizon
      float life = fract(aSeed + uTime * (0.065 + aSpeed * 0.045));
      float curR = mix(aRadius, 0.92, life * life);
      float ang = aAngle + uTime * aSpeed * (0.65 + 1.15 * life);
      vec2 orb = vec2(cos(ang) * curR, sin(ang) * curR * 0.58);
      // Match -14 deg disk tilt
      vec2 tilted = mat2(0.9703, -0.2419, 0.2419, 0.9703) * orb;
      pos = vec3(tilted.x, tilted.y + sin(ang * 2.0 + aSeed * 6.2831) * 0.22, -0.80 + sin(ang) * 0.16);
      pos.xy += uOrigin;
      fade = smoothstep(0.0, 0.18, life) * (1.0 - smoothstep(0.84, 1.0, life));
      hot = smoothstep(0.45, 0.92, life);
    }

    vAlpha = gate * keep * uEase * fade * (0.48 + 0.52 * hot);
    vHot = hot;
    vSeed = aSeed;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float pSize = aSize * (0.72 + 0.48 * hot) * uDpr * (7.2 / max(1.0, -mvPos.z));
    gl_PointSize = clamp(pSize * gate * step(0.01, vAlpha), 0.0, 42.0);
  }
`,V=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uOpacity;
  varying float vAlpha, vHot, vSeed;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;

    // Lorentzian optical glint + subtle horizontal relativistic streak
    float core = 1.0 / (1.0 + r2 * 24.0);
    float streak = (1.0 / (1.0 + ppSq(p.y * 12.0))) * (1.0 / (1.0 + ppSq(p.x * 2.2))) * 0.45;
    float shape = (core * 0.88 + streak) * (1.0 - smoothstep(0.65, 1.0, r2));

    float alpha = clamp(shape * vAlpha * uOpacity, 0.0, 0.94);
    if (alpha < 0.008) discard;

    vec3 violet = mix(vec3(0.56, 0.28, 1.0), vec3(0.80, 0.62, 1.0), fract(vSeed * 7.1));
    vec3 col = mix(violet, vec3(0.98, 0.94, 1.0), clamp(core * 0.85 + vHot * 0.45, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
  }
`,s=148;class U{constructor(){n(this,"root",new O);n(this,"skyMesh");n(this,"skyMat");n(this,"voidMesh");n(this,"voidMat");n(this,"motePoints");n(this,"moteMat");n(this,"active",!1);this.skyMat=new M({vertexShader:b,fragmentShader:C,uniforms:{uTime:{value:0},uOpacity:{value:0},uSnap:{value:0},uTier:{value:1},uAspect:{value:.46}},transparent:!0,blending:A,depthWrite:!1,side:S}),this.skyMesh=new w(new k(1,1),this.skyMat),this.skyMesh.position.set(0,0,-.96),this.voidMat=new M({vertexShader:b,fragmentShader:D,uniforms:{uTime:{value:0},uOpacity:{value:0},uSurge:{value:0},uShock:{value:0},uTier:{value:1}},transparent:!0,blending:A,depthWrite:!1,side:S}),this.voidMesh=new w(new k(1,1),this.voidMat),this.voidMesh.position.set(0,.04,-.86);const e=new R,a=new Float32Array(s*3),r=new Float32Array(s),i=new Float32Array(s),o=new Float32Array(s),l=new Float32Array(s),m=new Float32Array(s),f=new Float32Array(s),v=new Float32Array(s),g=new Float32Array(s);for(let t=0;t<s;t++){const h=t%6===0,d=t%2===0?-1:1;a[t*3]=h?d*(1.44+p(t*5.3)*.92):0,a[t*3+1]=h?(p(t*7.9)-.5)*6.8:0,a[t*3+2]=h?.58:-.8,r[t]=t/s*Math.PI*2+p(t*3.7)*.5,i[t]=2.05+p(t*11.1)*1.45,o[t]=.55+p(t*13.7)*.72,l[t]=h?14+p(t*17.3)*10:8.5+p(t*17.3)*12.5,m[t]=t/s,f[t]=t%2===0?1:0,v[t]=h?1:0,g[t]=p(t*19.9)}e.setAttribute("position",new u(a,3)),e.setAttribute("aAngle",new u(r,1)),e.setAttribute("aRadius",new u(i,1)),e.setAttribute("aSpeed",new u(o,1)),e.setAttribute("aSize",new u(l,1)),e.setAttribute("aRank",new u(m,1)),e.setAttribute("aKeep",new u(f,1)),e.setAttribute("aFg",new u(v,1)),e.setAttribute("aSeed",new u(g,1)),this.moteMat=new M({vertexShader:E,fragmentShader:V,uniforms:{uOrigin:{value:new _},uTime:{value:0},uOpacity:{value:0},uEase:{value:0},uNonKeeper:{value:1},uDensityCap:{value:1},uAllowFg:{value:1},uDpr:{value:Math.min(window.devicePixelRatio||1,2)}},transparent:!0,blending:z,depthWrite:!1}),this.motePoints=new P(e,this.moteMat),this.motePoints.frustumCulled=!1,this.root.add(this.skyMesh,this.voidMesh,this.motePoints),this.root.visible=!1}resetSubLayers(){this.skyMat.uniforms.uOpacity.value=0,this.skyMat.uniforms.uSnap.value=0,this.voidMat.uniforms.uOpacity.value=0,this.voidMat.uniforms.uSurge.value=0,this.voidMat.uniforms.uShock.value=0,this.moteMat.uniforms.uOpacity.value=0,this.moteMat.uniforms.uEase.value=0,this.voidMesh.scale.setScalar(1.2)}trigger(e,a,r){this.resetSubLayers(),this.active=!0,this.root.visible=!0}update(e){if(!this.active)return;const a=e.level===4,r=e.level===3,i=Math.max(2.4,e.visHalfW*2.48),o=Math.max(4.4,e.visHalfH*2.48);this.skyMesh.scale.set(i,o,1),this.skyMat.uniforms.uAspect.value=i/o;const l=a?1:r?.74:.36,m=a?1:r?.68:.32,f=a?1:0,v=1-Math.pow(1-Math.min(1,e.age/.52),4),g=.28+(1-Math.pow(1-Math.min(1,e.age/.64),3.6))*.72,h=(a?Math.max(e.breathFloor,.46):r?Math.max(e.breathFloor,.3):0)*e.breathBlend*(.91+.09*Math.sin(e.elapsed*1.25)),d=Math.max(e.burstEnvelope,h);this.skyMat.uniforms.uTime.value=e.elapsed,this.skyMat.uniforms.uSnap.value=v,this.skyMat.uniforms.uTier.value=l,this.skyMat.uniforms.uOpacity.value=y.clamp(Math.max(d*.96,e.breathBlend),0,1),this.voidMat.uniforms.uTime.value=e.elapsed,this.voidMat.uniforms.uSurge.value=e.burstEnvelope,this.voidMat.uniforms.uShock.value=g,this.voidMat.uniforms.uTier.value=l,this.voidMat.uniforms.uOpacity.value=y.clamp((d+.13*e.breathBlend)*(.82+.15*l),0,.97);const x=Math.min(e.visHalfW*5.64,e.visHalfH*3.18);this.voidMesh.scale.setScalar(x*y.lerp(.42,1,v)),this.moteMat.uniforms.uTime.value=e.elapsed,this.moteMat.uniforms.uOpacity.value=y.clamp(d*.92,0,.94),this.moteMat.uniforms.uEase.value=v,this.moteMat.uniforms.uNonKeeper.value=e.nonKeeperFade,this.moteMat.uniforms.uDensityCap.value=m,this.moteMat.uniforms.uAllowFg.value=f}alignToCard(e,a,r){if(!this.active)return;const i=e.position,o=this.voidMesh,l=(i.z-r-o.position.z)/Math.max(.01,i.z-a.z);o.position.x=i.x+(a.x-i.x)*l,o.position.y=i.y+(a.y-i.y)*l,o.quaternion.copy(e.quaternion),this.moteMat.uniforms.uOrigin.value.set(o.position.x,o.position.y)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.voidMesh.geometry.dispose(),this.voidMat.dispose(),this.motePoints.geometry.dispose(),this.moteMat.dispose()}}export{U as VoidEclipseVfx};
