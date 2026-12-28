var A=Object.defineProperty;var S=(d,e,r)=>e in d?A(d,e,{enumerable:!0,configurable:!0,writable:!0,value:r}):d[e]=r;var p=(d,e,r)=>S(d,typeof e!="symbol"?e+"":e,r);import{H as M,P as w,E as y,d as k,m as F,ay as b,I,e as q}from"./three-CmCihHPk.js";import{dH as o}from"./index-CdAIPXDT.js";const C=`
  attribute float aSeed;
  attribute float aTierRank;
  attribute float aIsFg;
  attribute float aVariant;
  attribute float aFlip;

  uniform float uDensityCap;
  uniform float uAllowFg;

  varying vec2 vLocalUv;
  varying float vSeed;
  varying float vKeep;
  varying float vIsFg;
  varying float vVariant;

  void main() {
    float keepRank = 1.0 - smoothstep(uDensityCap - 0.04, uDensityCap + 0.02, aTierRank);
    float fgGate = mix(1.0, uAllowFg, aIsFg);
    vKeep = keepRank * fgGate;
    vSeed = aSeed;
    vIsFg = aIsFg;
    vVariant = aVariant;
    vLocalUv = vec2(aFlip < 0.0 ? 1.0 - uv.x : uv.x, uv.y);

    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,V=`
  precision highp float; float ppSq(float x){return x*x;}

  uniform float uPhase;
  uniform float uAlpha;
  uniform float uStyleId;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uCore;

  varying vec2 vLocalUv;
  varying float vSeed;
  varying float vKeep;
  varying float vIsFg;
  varying float vVariant;

  void main() {
    if (vKeep < 0.01) discard;
    vec2 p = (vLocalUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float edgeFade = 1.0 - smoothstep(0.62, 1.0, r);
    float twinkle = 0.50 + 0.50 * sin(uPhase * (1.7 + vSeed * 2.9) + vSeed * 27.3);
    vec3 tint = mix(uPrimary, uSecondary, smoothstep(0.28, 0.78, vSeed));

    float shapeA = 0.0;
    float coreMix = 0.0;
    float styleAlphaMul = 1.0;

    if (uStyleId < 0.5) {
      // CELESTIAL (Yu-Gi-Oh! Light): optical camera-lens bokeh + Lorentzian diamond-dust glints
      if (vVariant < 0.5) {
        // Soft luxury camera-lens bokeh disc with whisper-thin optical aperture rim
        float disc = (1.0 - smoothstep(0.28, 0.96, r)) * 0.44;
        float rim = exp(-ppSq((r - 0.73) / 0.11)) * 0.42;
        shapeA = (disc + rim) * edgeFade;
        coreMix = clamp(rim * 0.78 + 0.18, 0.0, 1.0);
        styleAlphaMul = mix(0.62, 0.48, vIsFg);
      } else if (vVariant < 1.5) {
        // Lorentzian pinpoint core + hair-fine 4-point optical diffraction cross
        float core = (1.0 / (1.0 + r * r * 44.0)) * edgeFade;
        float gx = (1.0 / (1.0 + ppSq(p.y * 19.0) + ppSq(p.x * 2.3))) * edgeFade;
        float gy = (1.0 / (1.0 + ppSq(p.x * 19.0) + ppSq(p.y * 2.3))) * edgeFade;
        shapeA = core * 1.12 + (gx + gy) * 0.58;
        coreMix = clamp(core * 0.95 + (gx + gy) * 0.45, 0.0, 1.0);
        styleAlphaMul = 0.88 * (0.48 + 0.52 * twinkle);
      } else if (vVariant < 2.5) {
        // Crisp micro-diamond starlight pinpoint + gossamer halo
        float core = (1.0 / (1.0 + r * r * 62.0)) * edgeFade;
        float halo = (1.0 / (1.0 + r * r * 9.5)) * edgeFade * 0.36;
        shapeA = core * 1.15 + halo;
        coreMix = clamp(core * 0.96, 0.0, 1.0);
        styleAlphaMul = mix(0.90, 0.72, vIsFg);
      } else {
        // Delicate anamorphic horizontal lens-flare glint
        float core = (1.0 / (1.0 + r * r * 46.0)) * edgeFade;
        float streak = (1.0 / (1.0 + ppSq(p.y * 22.0) + ppSq(p.x * 1.85))) * edgeFade;
        shapeA = core * 0.95 + streak * 0.68;
        coreMix = clamp(core * 0.92 + streak * 0.50, 0.0, 1.0);
        styleAlphaMul = 0.82 * (0.42 + 0.58 * twinkle);
      }
    } else if (uStyleId < 1.5) {
      // DESERT (Earth — Sakura / Yu-Gi-Oh! / Pokémon): matte wind-sheared sand grains + dry mica flashes + airy dust haze
      if (vVariant < 0.5) {
        // Fine wind-sheared horizontal sand grain speck
        float grain = exp(-(ppSq(p.x * 1.15) + ppSq(p.y * 3.1)) * 4.8) * edgeFade;
        float softTail = exp(-(ppSq(p.x * 0.85) + ppSq(p.y * 2.2)) * 2.2) * edgeFade * 0.28;
        shapeA = grain * 0.92 + softTail;
        coreMix = clamp(grain * 0.55, 0.0, 1.0);
        styleAlphaMul = 0.78;
      } else if (vVariant < 1.5) {
        // Dry mica mineral micro-glint (brief sharp specular flash while tumbling in desert air)
        float flash = 0.22 + 0.78 * pow(max(0.0001, twinkle), 3.0);
        float speck = (1.0 / (1.0 + r * r * 58.0)) * edgeFade;
        float microCross = (1.0 / (1.0 + ppSq(p.y * 20.0) + ppSq(p.x * 3.4))) * edgeFade * 0.34;
        shapeA = (speck * 1.05 + microCross) * flash;
        coreMix = clamp(speck * 0.90, 0.0, 1.0);
        styleAlphaMul = 0.92;
      } else if (vVariant < 2.5) {
        // Airy warm-ochre out-of-focus atmospheric dust haze orb (zero hard edges!)
        float haze = exp(-r * r * 3.8) * edgeFade;
        shapeA = haze * 0.62;
        coreMix = clamp(haze * 0.35, 0.0, 1.0);
        styleAlphaMul = mix(0.54, 0.40, vIsFg);
      } else {
        // Slender windswept golden silt thread
        float thread = exp(-(ppSq(p.y * 4.4) + ppSq(p.x * 1.05)) * 3.2) * edgeFade;
        shapeA = thread * 0.76;
        coreMix = clamp(thread * 0.45, 0.0, 1.0);
        styleAlphaMul = 0.72;
      }
    } else {
      // EMBER (Dark / Arcane): razor-crisp abyssal sparks + upright rising shadow-flame cinders + airy velvet lens bokeh
      if (vVariant < 0.5) {
        // Airy dark-velvet camera-lens bokeh (whisper-thin rim, never heavy blobs)
        float orb = (1.0 - smoothstep(0.28, 0.96, r)) * 0.38;
        float rim = exp(-ppSq((r - 0.74) / 0.11)) * 0.32;
        shapeA = (orb + rim) * edgeFade;
        coreMix = clamp(rim * 0.70 + 0.16, 0.0, 1.0);
        styleAlphaMul = mix(0.56, 0.42, vIsFg);
      } else if (vVariant < 1.5) {
        // Slender upright rising shadow-flame cinder filament
        float cinder = exp(-(ppSq(p.x * 3.25) + ppSq(p.y * 1.12)) * 4.4) * edgeFade;
        float core = (1.0 / (1.0 + ppSq(p.x * 8.0) + ppSq(p.y * 2.6))) * edgeFade * 0.55;
        shapeA = cinder * 0.96 + core;
        coreMix = clamp(core * 1.15, 0.0, 1.0);
        styleAlphaMul = 0.86;
      } else if (vVariant < 2.5) {
        // Jewel-sharp Lorentzian abyssal pinpoint spark
        float core = (1.0 / (1.0 + r * r * 64.0)) * edgeFade;
        float halo = (1.0 / (1.0 + r * r * 10.5)) * edgeFade * 0.34;
        shapeA = core * 1.15 + halo;
        coreMix = clamp(core * 0.96, 0.0, 1.0);
        styleAlphaMul = mix(0.90, 0.74, vIsFg);
      } else {
        // Flickering diagonal void-ash ember glint (zero cartoon stars)
        float flicker = 0.35 + 0.65 * pow(max(0.0001, twinkle), 2.2);
        float ash = exp(-(ppSq(p.x * 1.65) + ppSq(p.y * 4.6)) * 4.2) * edgeFade;
        float pin = (1.0 / (1.0 + r * r * 54.0)) * edgeFade * 0.72;
        shapeA = (ash * 0.88 + pin) * flicker;
        coreMix = clamp(pin * 1.10, 0.0, 1.0);
        styleAlphaMul = 0.88;
      }
    }

    vec3 col = mix(tint, uCore, clamp(coreMix, 0.0, 1.0)) * mix(0.94, 1.18, vIsFg);
    float m = max(col.r, max(col.g, col.b));
    col = col / (1.0 + m * 0.24);

    float alpha = clamp(shapeA * styleAlphaMul * (0.62 + 0.38 * twinkle) * uAlpha * vKeep, 0.0, 0.92);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function E(d,e,r,f=-.35){const h=document.createElement("canvas");return h.width=h.height=4,new q(h)}class L{constructor(e){p(this,"mesh");p(this,"mat");p(this,"geo");p(this,"atlas");p(this,"dummy",new M);p(this,"specs",[]);p(this,"motion");p(this,"isDesert");this.atlas=e.atlas??null,this.motion=e.motion;const r=e.style??(e.motion==="celestial"?"celestial":"ember");this.isDesert=r==="desert";const f=r==="celestial"?0:r==="desert"?1:2,h=e.baseSize??.14,x=e.speedScale??1;this.geo=new w(h,h);const c=new Float32Array(e.count),l=new Float32Array(e.count),m=new Float32Array(e.count),a=new Float32Array(e.count),n=new Float32Array(e.count),v=e.count-e.fgCount,u=Math.floor(v*.36);for(let t=0;t<e.count;t++){const s=e.seedOffset+t*7.31,i=t>=v,g=!i&&t<u;c[t]=o(s+11.7),l[t]=i?.5:t/Math.max(1,v-1),m[t]=i?1:0,a[t]=i?t%3===0?2:0:t%4,n[t]=t%2===0?1:-1,this.specs.push({side:t%2===0?-1:1,xFrac:i?.56+o(s+5.9)*.18:g?.14+o(s+5.9)*.82:.28+o(s+5.9)*.64,yOffset:o(s+8.3),z:i?.46+o(s+3.1)*.1:g?-.94-o(s+3.1)*.12:-.52-o(s+3.1)*.24,speed:(i?.056:g?.032:.048)*x*(.75+o(s+4.3)*.55),scale:i?.96+o(s+6.7)*.52:g?.38+o(s+6.7)*.34:.62+o(s+6.7)*.46,phase:o(s+9.7)*Math.PI*2,spin:this.isDesert?(o(s+13.1)-.5)*.12:(o(s+13.1)-.5)*.35,isFg:i,isFar:g})}this.geo.setAttribute("aSeed",new y(c,1)),this.geo.setAttribute("aTierRank",new y(l,1)),this.geo.setAttribute("aIsFg",new y(m,1)),this.geo.setAttribute("aVariant",new y(a,1)),this.geo.setAttribute("aFlip",new y(n,1)),this.mat=new k({vertexShader:C,fragmentShader:V,transparent:!0,depthWrite:!1,blending:b,uniforms:{uPhase:{value:0},uAlpha:{value:0},uStyleId:{value:f},uDensityCap:{value:.72},uAllowFg:{value:0},uPrimary:{value:new F(...e.primaryColor)},uSecondary:{value:new F(...e.secondaryColor)},uCore:{value:new F(...e.coreColor)}}}),this.mesh=new I(this.geo,this.mat,e.count),this.mesh.frustumCulled=!1}setTier(e,r){this.mat.uniforms.uDensityCap.value=e,this.mat.uniforms.uAllowFg.value=r}setColors(e,r,f){this.mat.uniforms.uPrimary.value.set(...e),this.mat.uniforms.uSecondary.value.set(...r),this.mat.uniforms.uCore.value.set(...f)}reset(){this.mat.uniforms.uAlpha.value=0}update(e,r,f,h,x){this.mat.uniforms.uPhase.value=e,this.mat.uniforms.uAlpha.value=r;const c=Math.min(2.15,h),l=Math.max(1.8,x);for(let m=0;m<this.specs.length;m++){const a=this.specs[m],n=(a.yOffset+e*a.speed)%1,v=Math.sin(n*Math.PI);let u=0,t=0,s=this.isDesert?-.22+Math.sin(e*.4+a.phase)*.08:Math.sin(e*.65+a.phase)*.24;if(this.motion==="celestial"){const i=Math.sin(e*.62+a.phase)*(a.isFg?.06:.12);u=a.side*a.xFrac*c+i,t=l*.88-n*(l*1.38),s=0}else if(this.motion==="diagonal")if(a.isFg){const i=Math.sin(e*.75+a.phase)*.06;u=a.side*a.xFrac*c+i,t=l*.62-n*(l*1.18)}else u=-c*1.05+n*(c*2.1),t=(a.xFrac-.5)*l*1.15+(.5-n)*l*.62+Math.sin(e*.9+a.phase)*.08;else{const i=Math.sin(e*.72+a.phase)*(a.isFg?.06:.13);u=a.side*a.xFrac*c+i,t=-l*.44+n*(l*1.36)}this.dummy.position.set(u,t,a.z),this.dummy.rotation.set(0,0,s),this.dummy.scale.setScalar(a.scale*v*f),this.dummy.updateMatrix(),this.mesh.setMatrixAt(m,this.dummy.matrix)}this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geo.dispose(),this.mat.dispose(),this.atlas&&this.atlas.dispose()}}export{L as Y,E as c};
