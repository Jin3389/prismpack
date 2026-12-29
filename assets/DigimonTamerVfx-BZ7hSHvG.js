var F=Object.defineProperty;var k=(n,a,e)=>a in n?F(n,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[a]=e;var i=(n,a,e)=>k(n,typeof a!="symbol"?a+"":a,e);import{j as C,A as T,C as u,P as D,z as b,d as x,D as U,ay as M,I as H,aa as _,c as d,aP as B}from"./three-BGhJ2h_g.js";import{dH as r}from"./index-XOwBKQ0M.js";import{r as E,D as R}from"./Museum-DwUOE2xA.js";import{c as q,a as G,s as I,b as z}from"./vfxGlslShared-Cty_sHzk.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-B4CUTh1F.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-Y4j2QfyV.js";import"./ProofRedraw-DtKgzPQi.js";const p=34,O=8,V=72,N=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uOledBlack;
  uniform float uAspect;
  uniform float uTier;
  uniform float uSlashPos;
  uniform float uSlashStr;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;

  float sq(float x) { return x * x; }
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  vec3 softShoulder(vec3 c, float k) {
    float m = max(c.r, max(c.g, c.b));
    return c / (1.0 + m * k);
  }

  float cornerBracket(vec2 absP, vec2 corner, float arm, float thick) {
    vec2 d = corner - absP;
    float inBox = step(0.0, d.x) * step(0.0, d.y);
    float barH = exp(-sq(d.y / thick)) * (1.0 - smoothstep(arm * 0.72, arm, d.x));
    float barV = exp(-sq(d.x / thick)) * (1.0 - smoothstep(arm * 0.72, arm, d.y));
    return inBox * max(barH, barV);
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
      * smoothstep(0.0, 0.06, vUv.y) * (1.0 - smoothstep(0.94, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35), p.y);
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    vec3 bgBase = mix(vec3(0.008, 0.013, 0.024), vec3(0.002, 0.004, 0.009), uOledBlack);

    // Subtle crisp peripheral LCD pixel telemetry dots fading quietly inward (70% calm dark core)
    vec2 gridUv = pa * 32.0;
    vec2 cell = floor(gridUv);
    vec2 loc = fract(gridUv) - 0.5;
    float dotShape = 1.0 - smoothstep(0.11, 0.22, length(loc));
    float cellSeed = hash21(cell);
    float scanWave = exp(-sq((p.y - (1.15 - fract(uFlowPhase * 0.24) * 2.30)) / 0.22));
    float periph = smoothstep(0.56, 0.90, max(abs(p.x) * 1.02, abs(p.y) * 0.96));
    float lcdDots = dotShape * step(0.58, cellSeed) * periph * (0.14 + 0.52 * scanWave);

    // Precision outer Digivice viewfinder corner brackets framing portrait margins
    vec2 absP = abs(p);
    float bOuter = cornerBracket(absP, vec2(0.89, 0.87), 0.14, 0.0075);
    float bInner = cornerBracket(absP, vec2(0.84, 0.825), 0.065, 0.0050) * uTier;
    float bracketPulse = 0.62 + 0.38 * sin(uFlowPhase * 2.1 + absP.x * 3.0);

    // Iconic 62-degree Card-Slash optical speed trail (opening reveal + soft periodic breath glint)
    float slashAxis = pa.x * 0.883 + pa.y * 0.469;
    float slashAlong = -pa.x * 0.469 + pa.y * 0.883;
    float wake = smoothstep(uSlashPos - 0.62, uSlashPos, slashAlong) * (1.0 - smoothstep(uSlashPos, uSlashPos + 0.10, slashAlong));
    float slashCore = exp(-sq((slashAxis - 0.02) / 0.014)) * wake * uSlashStr;
    float slashAura = exp(-sq((slashAxis - 0.02) / 0.11)) * wake * uSlashStr;
    float parallelTrack = exp(-sq((abs(slashAxis - 0.02) - 0.16) / 0.009)) * wake * uSlashStr * (0.45 + 0.55 * uTier);

    // Persistent diagonal flank telemetry energy lanes (no rigid 3D torus pipe!)
    float flankLane = exp(-sq((abs(p.x) - 0.81) / 0.09)) * exp(-sq(p.y / 0.82));
    float flankRail = exp(-sq((abs(p.x) - 0.855) / 0.006)) * (1.0 - smoothstep(0.62, 0.86, abs(p.y)));
    float railFlow = 0.52 + 0.48 * sin(p.y * 7.5 - uFlowPhase * 2.8 * sign(p.x + 0.0001));

    // Faint warm Crest side-wash embracing card borders
    float crestHalo = exp(-sq((abs(p.x) - 0.78) / 0.24)) * exp(-sq(p.y / 0.72));
    float tierGain = mix(0.72, 1.12, uTier);
    vec3 ivory = vec3(1.00, 0.98, 0.92);

    vec3 col = bgBase;
    col += uPrimary * (lcdDots * 0.48 + flankLane * 0.18 + flankRail * railFlow * 0.46) * tierGain;
    col += uCrest * crestHalo * 0.15 * tierGain;
    col += mix(uCrest, ivory, 0.46) * (bOuter * 0.62 + bInner * 0.48) * bracketPulse;
    col += uPrimary * (slashAura * 0.62 + parallelTrack * 0.54);
    col += mix(uCrest, ivory, 0.72) * slashCore * 1.18;

    col = softShoulder(col * (0.60 + 0.52 * uEnv), 0.50);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.86, 0.99, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,W=`
  attribute float aSeed;
  attribute float aAlpha;
  attribute float aTilt;
  varying vec2 vUv;
  varying float vSeed;
  varying float vAlpha;
  varying float vTilt;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vAlpha = aAlpha;
    vTilt = aTilt;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,L=`
  precision highp float;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying vec2 vUv;
  varying float vSeed;
  varying float vAlpha;
  varying float vTilt;

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    // Elongated jewel-cut diamond SDF (zero jagged wireframe)
    float d = abs(p.x) * 1.38 + abs(p.y) * 0.96;
    if (d > 1.0) discard;
    float edgeMask = 1.0 - smoothstep(0.86, 1.0, d);
    float bevel = smoothstep(0.56, 0.88, d);
    float hairRim = 1.0 - smoothstep(0.0, 0.09, abs(d - 0.88));

    // Four crisp internal prism facets reacting smoothly to instance rotation
    vec3 fNorm = normalize(vec3(sign(p.x + 1e-4) * 0.62, sign(p.y + 1e-4) * 0.42, 0.72));
    vec3 lightDir = normalize(vec3(cos(vTilt), sin(vTilt), 0.75));
    float diff = clamp(dot(fNorm, lightDir), 0.15, 1.0);
    float spec = pow(max(0.0001, diff), 8.0);
    float seam = (1.0 - smoothstep(0.0, 0.06, abs(p.x))) + (1.0 - smoothstep(0.0, 0.06, abs(p.y)));

    vec3 base = mix(uPrimary, uCrest, fract(vSeed * 6.1) * 0.68);
    vec3 ivory = vec3(0.98, 0.99, 1.00);
    vec3 col = base * (0.28 + 0.68 * diff) * (0.72 + 0.40 * bevel);
    col += mix(uCrest, ivory, 0.68) * (hairRim * 0.90 + spec * 0.85 + seam * 0.24);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.45);

    float alpha = clamp(edgeMask * (0.52 + 0.48 * bevel + spec * 0.35) * vAlpha, 0.0, 0.94);
    gl_FragColor = vec4(col, alpha);
  }
`,j=`
  attribute float aSeed;
  attribute float aSize;
  attribute float aTierRank;
  uniform float uFlowPhase;
  uniform float uAlpha;
  uniform float uHalfW;
  uniform float uHalfH;
  uniform float uDensityCap;
  uniform float uDpr;
  varying float vAlpha;
  varying float vMix;

  void main() {
    float keep = 1.0 - smoothstep(uDensityCap - 0.03, uDensityCap + 0.03, aTierRank);
    float cyc = fract(aSeed * 3.7 + uFlowPhase * (0.14 + fract(aSeed * 5.9) * 0.16));
    float side = step(0.5, fract(aSeed * 8.3)) > 0.5 ? 1.0 : -1.0;
    float x = side * (0.66 + fract(aSeed * 6.7) * 0.34) * uHalfW;
    float y = (cyc - 0.5) * uHalfH * 2.08;
    float z = -0.82 - fract(aSeed * 4.1) * 0.12;
    float blink = 0.45 + 0.55 * sin(uFlowPhase * 5.2 + aSeed * 29.0);
    vAlpha = sin(cyc * 3.14159265) * blink * uAlpha * keep;
    vMix = fract(aSeed * 11.3);

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float px = aSize * 125.0 * uDpr;
    gl_PointSize = keep > 0.01 ? clamp(px / max(-mvPos.z, 0.5), 2.0, 14.0) : 0.0;
  }
`,K=`
  precision highp float;
  uniform vec3 uPrimary;
  uniform vec3 uCrest;
  varying float vAlpha;
  varying float vMix;

  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = abs((gl_PointCoord - 0.5) * 2.0);
    float sqMask = 1.0 - smoothstep(0.55, 0.95, max(p.x, p.y));
    vec3 col = mix(uPrimary, uCrest, vMix);
    col = mix(col, vec3(1.0), (1.0 - max(p.x, p.y)) * 0.55);
    gl_FragColor = vec4(col, sqMask * vAlpha);
  }
`;class la{constructor(){i(this,"root",new C);i(this,"bgMesh");i(this,"bgMat");i(this,"chipMesh");i(this,"chipMat");i(this,"chipAlphas");i(this,"chipTilts");i(this,"chips",[]);i(this,"sparkMat");i(this,"dummy",new T);i(this,"disposables",[]);i(this,"active",!1);i(this,"level",2);i(this,"flowPhase",0);this.root.visible=!1;const a=q(this.root,this.disposables,N,{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.86},uAspect:{value:.46},uTier:{value:0},uSlashPos:{value:-1.4},uSlashStr:{value:0},uPrimary:{value:new u("#2ED8FF")},uCrest:{value:new u("#FFE082")}},-.98,B,R);this.bgMesh=a.mesh,this.bgMat=a.mat;const e=new D(1,1),h=new Float32Array(p);this.chipAlphas=new Float32Array(p),this.chipTilts=new Float32Array(p);for(let o=0;o<p;o++){const t=o*16.1+3.7,c=o>=p-O,f=c?4:o<12?2:o<22?3:4;this.chips.push({side:o%2===0?1:-1,xFrac:c?.86+r(t+1.1)*.13:.58+r(t+1.1)*.44,yBase:(r(t+2.7)-.5)*1.88,phase0:r(t+4.3)*6.28318,speed:.55+r(t+5.9)*.65,spin:1.2+r(t+7.3)*1.8,scale:c?.14+r(t+8.9)*.08:.095+r(t+8.9)*.105,isFg:c,minTier:f,z:c?.58:-.81-r(t+10.3)*.13}),h[o]=r(t)}e.setAttribute("aSeed",new b(h,1)),e.setAttribute("aAlpha",new b(this.chipAlphas,1)),e.setAttribute("aTilt",new b(this.chipTilts,1)),this.chipMat=new x({vertexShader:W,fragmentShader:L,uniforms:{uPrimary:{value:new u("#2ED8FF")},uCrest:{value:new u("#FFE082")}},transparent:!0,blending:M,depthWrite:!1,side:U}),this.chipMesh=new H(e,this.chipMat,p),this.chipMesh.frustumCulled=!1,this.root.add(this.chipMesh),this.disposables.push(e,this.chipMat);const v=G(V,0,19.3,1.7,7.7,.06,.09,7.7,.06,.09);this.sparkMat=new x({vertexShader:j,fragmentShader:K,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uDpr:{value:1},uPrimary:{value:new u("#2ED8FF")},uCrest:{value:new u("#FFE082")}},transparent:!0,blending:M,depthWrite:!1}),this.root.add(new _(v,this.sparkMat)),this.disposables.push(v,this.sparkMat)}setPaletteFromHint(a){const e=E(a);for(const h of[this.bgMat,this.chipMat,this.sparkMat])h.uniforms.uPrimary.value.set(e.primary),h.uniforms.uCrest.value.set(e.crest)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uSlashStr.value=0,this.sparkMat.uniforms.uAlpha.value=0,this.chipAlphas.fill(0),this.chipMesh.geometry.getAttribute("aAlpha").needsUpdate=!0}trigger(a,e,h){this.level=a,this.resetSubLayers(),this.active=a>=2,this.root.visible=this.active}update(a){if(!this.active)return;const e=a.breathFloor*a.breathBlend,h=Math.max(a.burstEnvelope,e*1.15);if(h<.004&&a.age>.25){this.root.visible=!1;return}this.root.visible=!0;const v=Math.min(Math.max(a.dt,0),.05);this.flowPhase+=v*d.lerp(2.1,.85,a.breathBlend);const o=this.level===4,t=this.level>=3,c=o?1:t?.56:.16,f=d.clamp((a.age-.04)/.52,0,1);let g=d.lerp(-1.25,1.48,1-Math.pow(1-f,2.4)),y=f<1?Math.sin(f*Math.PI)*(o?1.05:.88):0;if(t&&a.age>2.1){const l=(a.age-2.1)%2.9/.68;l<1&&(g=d.lerp(-1.25,1.48,l),y=Math.sin(l*Math.PI)*e*(o?.96:.76))}I(this.bgMesh,this.bgMat,a),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=h,this.bgMat.uniforms.uOledBlack.value=o?.97:t?.9:.82,this.bgMat.uniforms.uTier.value=c,this.bgMat.uniforms.uSlashPos.value=g,this.bgMat.uniforms.uSlashStr.value=y;const P=Math.max(a.burstEnvelope*.94,e*.9);for(let l=0;l<p;l++){const s=this.chips[l];if(this.level<s.minTier){this.chipAlphas[l]=0,this.dummy.scale.set(.001,.001,1),this.dummy.updateMatrix(),this.chipMesh.setMatrixAt(l,this.dummy.matrix);continue}const S=Math.sin(this.flowPhase*s.speed+s.phase0)*.14,A=Math.cos(this.flowPhase*s.speed*.72+s.phase0)*.05,m=this.flowPhase*s.spin+s.phase0;this.dummy.position.set(s.side*s.xFrac*a.visHalfW+A,s.yBase*a.visHalfH+S,s.z),this.dummy.rotation.set(0,Math.sin(m*.6)*.42,Math.cos(m*.4)*.24-.18*s.side),this.dummy.scale.set(s.scale,s.scale*1.42,1),this.dummy.updateMatrix(),this.chipMesh.setMatrixAt(l,this.dummy.matrix),this.chipTilts[l]=m;const w=.66+.34*Q(m*1.3);this.chipAlphas[l]=P*w*(s.isFg?.88:.82)}this.chipMesh.instanceMatrix.needsUpdate=!0,this.chipMesh.geometry.getAttribute("aAlpha").needsUpdate=!0,this.chipMesh.geometry.getAttribute("aTilt").needsUpdate=!0,z(this.sparkMat,this.flowPhase,Math.max(a.burstEnvelope*.9,e*.84),a,1.04,o,t,.42)}clear(a){this.active=!1,a&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const a of this.disposables)a.dispose()}}function Q(n){return .5+.5*Math.sin(n)}export{la as DigimonTamerVfx};
