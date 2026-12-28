var F=Object.defineProperty;var T=(n,e,a)=>e in n?F(n,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):n[e]=a;var s=(n,e,a)=>T(n,typeof e!="symbol"?e+"":e,a);import{j as U,H as E,C as p,P as H,E as g,d as x,D as _,ay as P,I as B,aa as R,c as b,aP as D}from"./three-CmCihHPk.js";import{dH as l}from"./index-CrnFIstF.js";import{c as G,a as C,s as z,b as I,U as q}from"./vfxGlslShared-BM3snd01.js";import"./BgmPlayer-B3KQUpjw.js";const u=32,V=8,L=84;function M(n){const e=n.toLowerCase(),a=[];if(/白法力|\{w\}|放浪皇|wandering/.test(e)&&a.push([1,.89,.58]),/蓝法力|\{u\}|蓝黑|蓝绿|泰兹瑞|魁渡|多美代/.test(e)&&a.push([.3,.68,1]),/黑法力|\{b\}|蓝黑|黑绿|红黑|黑白|魁渡/.test(e)&&a.push([.64,.36,1]),/红法力|\{r\}|红蓝|红绿|红黑|红白/.test(e)&&a.push([1,.44,.3]),/绿法力|\{g\}|蓝绿|黑绿|红绿|白绿|多美代/.test(e)&&a.push([.22,.9,.64]),a.length>=2)return{p:a[0],s:a[1]};if(a.length===1){const i=a[0][2]>.95&&a[0][0]<.5;return{p:a[0],s:i?[.68,.94,1]:[.78,.9,1]}}return{p:[1,.88,.56],s:[.62,.48,1]}}const O=`
  precision highp float;
  uniform float uFlowPhase;
  uniform float uEnv;
  uniform float uOledBlack;
  uniform float uAspect;
  uniform float uTier;
  uniform float uIgnite;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  varying vec2 vUv;

  float sq(float x) { return x * x; }
  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }

  // Smooth Voronoi edge distance evoking the fractured bismuth-aether geometry of the Blind Eternities
  float voronoiEdge(vec2 x, float t) {
    vec2 n = floor(x);
    vec2 f = fract(x);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash22(n + g);
        o = 0.5 + 0.42 * sin(t + 6.28318 * o);
        vec2 r = g + o - f;
        float d = dot(r, r);
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
    }
    return sqrt(max(d2, 0.0001)) - sqrt(max(d1, 0.0001));
  }

  vec3 softShoulder(vec3 c, float k) {
    float m = max(c.r, max(c.g, c.b));
    return c / (1.0 + m * k);
  }

  void main() {
    float edgeFade = smoothstep(0.0, 0.09, vUv.x) * (1.0 - smoothstep(0.91, 1.0, vUv.x))
      * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));
    if (edgeFade < 0.005) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    vec2 pa = vec2(p.x * max(uAspect, 0.35), p.y);
    float r = length(pa * vec2(1.16, 0.86));
    float visRamp = clamp(uEnv / 0.22, 0.0, 1.0);

    vec3 obsidian = mix(vec3(0.012, 0.009, 0.022), vec3(0.002, 0.001, 0.005), uOledBlack);
    float t = uFlowPhase * 0.48;

    // Traveling interplanar ripple reveals the Voronoi aether membrane organically (zero static grid!)
    float vEdge = voronoiEdge(pa * 4.4 + vec2(0.0, -uFlowPhase * 0.14), t);
    float membraneLine = 1.0 - smoothstep(0.02, 0.13, vEdge);
    float waveA = 0.5 + 0.5 * sin(r * 7.8 - uFlowPhase * 1.55);
    float waveB = 0.5 + 0.5 * sin(pa.y * 5.2 + pa.x * 3.4 - uFlowPhase * 1.08);
    float periph = smoothstep(0.26, 0.78, r);
    float reveal = periph * (0.20 + 0.80 * pow(max(0.0001, waveA * 0.6 + waveB * 0.4), 1.8));

    // Parted asymmetric vertical planar rift glow cradling card left & right flanks
    float tearL = exp(-sq((p.x + 0.78 + sin(p.y * 2.6 + t) * 0.08) / 0.18));
    float tearR = exp(-sq((p.x - 0.78 + cos(p.y * 2.4 - t) * 0.08) / 0.18));
    float flankTear = (tearL + tearR) * exp(-sq(p.y / 0.88));

    // Iconic Planeswalker Spark ignition crest blooming subtly above the top border
    vec2 sp = pa - vec2(0.0, 0.72);
    float sparkV = exp(-sq(sp.x / 0.028)) * exp(-sq(sp.y / 0.36));
    float sparkH = exp(-sq(sp.y / 0.018)) * exp(-sq(sp.x / 0.28));
    float sparkHalo = exp(-dot(sp, sp) * 8.2);
    float sparkPulse = 0.62 + 0.38 * sin(uFlowPhase * 1.85) + uIgnite * 0.85;

    // Thin-film iridescent Blind Eternities edge shift
    vec3 irid = 0.5 + 0.5 * cos(6.28318 * (vEdge * 1.8 + r * 0.45 - uFlowPhase * 0.16 + vec3(0.04, 0.18, 0.34)));
    vec3 tintMix = mix(uPrimary, uSecondary, smoothstep(-0.6, 0.6, p.x - p.y * 0.3));
    vec3 sparkPearl = vec3(1.00, 0.97, 0.90);

    float tierGain = mix(0.68, 1.14, uTier);
    vec3 col = obsidian;
    col += mix(tintMix, irid, 0.38) * membraneLine * reveal * 0.62 * tierGain;
    col += uPrimary * tearL * exp(-sq(p.y / 0.88)) * 0.24 * tierGain;
    col += uSecondary * tearR * exp(-sq(p.y / 0.88)) * 0.24 * tierGain;
    col += irid * flankTear * (1.0 - smoothstep(0.0, 0.22, vEdge)) * 0.18 * uTier;
    col += mix(uPrimary, sparkPearl, 0.62) * (sparkHalo * 0.44 + (sparkV + sparkH) * 0.72) * sparkPulse * tierGain;

    col = softShoulder(col * (0.58 + 0.54 * uEnv), 0.52);
    col += (hash21(gl_FragCoord.xy + fract(uFlowPhase)) - 0.5) / 255.0;

    float alpha = edgeFade * visRamp * mix(0.86, 0.992, uOledBlack);
    gl_FragColor = vec4(max(col, vec3(0.0)), alpha);
  }
`,j=`
  attribute float aSeed;
  attribute float aAlpha;
  attribute float aPhase;
  varying vec2 vUv;
  varying float vSeed;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vAlpha = aAlpha;
    vPhase = aPhase;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,N=`
  precision highp float;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  varying vec2 vUv;
  varying float vSeed;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    // Asymmetric sheared planar glass sliver silhouette
    float skewX = p.x + p.y * (fract(vSeed * 4.7) - 0.5) * 0.45;
    float d = abs(skewX) * 1.48 + abs(p.y) * 0.94;
    if (d > 1.0) discard;
    float mask = 1.0 - smoothstep(0.86, 1.0, d);
    float rim = 1.0 - smoothstep(0.0, 0.095, abs(d - 0.87));

    vec3 n = normalize(vec3(skewX * 0.9 + sign(skewX + 1e-4) * 0.35, p.y * 0.55, 0.74));
    vec3 l = normalize(vec3(cos(vPhase), sin(vPhase * 0.8), 0.72));
    float ndl = clamp(dot(n, l), 0.14, 1.0);
    float spec = pow(max(0.0001, ndl), 9.5);

    vec3 base = mix(uPrimary, uSecondary, fract(vSeed * 8.3));
    vec3 irid = 0.5 + 0.5 * cos(6.28318 * (vSeed + vPhase * 0.14 + vec3(0.0, 0.18, 0.36)));
    vec3 col = mix(base, irid, 0.32) * (0.24 + 0.62 * ndl);
    col += mix(vec3(1.00, 0.97, 0.90), irid, 0.35) * (rim * 0.92 + spec * 0.95);
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.46);

    gl_FragColor = vec4(col, clamp(mask * (0.48 + rim * 0.42 + spec * 0.36) * vAlpha, 0.0, 0.95));
  }
`,W=`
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
    float cyc = fract(aSeed * 3.3 + uFlowPhase * (0.055 + fract(aSeed * 5.7) * 0.07));
    float side = step(0.5, fract(aSeed * 7.9)) > 0.5 ? 1.0 : -1.0;
    float x = side * (0.50 + fract(aSeed * 6.3) * 0.54) * uHalfW + sin(cyc * 6.28318 + aSeed * 15.0) * 0.14;
    float y = (cyc - 0.5) * uHalfH * 2.16;
    float z = -0.82 - fract(aSeed * 4.9) * 0.13;
    float twinkle = 0.42 + 0.58 * sin(uFlowPhase * 2.4 + aSeed * 37.0);
    vAlpha = sin(cyc * 3.14159265) * twinkle * uAlpha * keep;
    vMix = fract(aSeed * 9.1);

    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = keep > 0.01 ? clamp((aSize * 128.0 * uDpr) / max(-mvPos.z, 0.5), 2.0, 18.0) : 0.0;
  }
`,X=`
  precision highp float;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  varying float vAlpha;
  varying float vMix;

  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float d2 = dot(p, p);
    if (d2 > 1.0) discard;
    float g = exp(-d2 * 6.8);
    vec3 col = mix(mix(uPrimary, uSecondary, vMix), vec3(1.00, 0.97, 0.90), g * 0.68);
    gl_FragColor = vec4(col, g * vAlpha);
  }
`;class ${constructor(){s(this,"root",new U);s(this,"bgMesh");s(this,"bgMat");s(this,"shardMesh");s(this,"shardMat");s(this,"shardAlphas");s(this,"shardPhases");s(this,"shards",[]);s(this,"dustMat");s(this,"dummy",new E);s(this,"disposables",[]);s(this,"active",!1);s(this,"level",2);s(this,"flowPhase",0);this.root.visible=!1;const e=M(""),a=G(this.root,this.disposables,O,{uFlowPhase:{value:0},uEnv:{value:0},uOledBlack:{value:.86},uAspect:{value:.46},uTier:{value:0},uIgnite:{value:0},uPrimary:{value:new p(...e.p)},uSecondary:{value:new p(...e.s)}},-.98,D,q);this.bgMesh=a.mesh,this.bgMat=a.mat;const i=new H(1,1),v=new Float32Array(u);this.shardAlphas=new Float32Array(u),this.shardPhases=new Float32Array(u);for(let o=0;o<u;o++){const r=o*17.1+2.9,h=o>=u-V,m=h?4:o<12?2:o<20?3:4;this.shards.push({side:o%2===0?1:-1,xFrac:h?.86+l(r+1.3)*.14:.56+l(r+1.3)*.46,yBase:(l(r+2.7)-.5)*1.92,phase0:l(r+4.1)*6.28318,riseSpd:.045+l(r+5.3)*.055,spin:.85+l(r+6.9)*1.35,w:h?.095+l(r+8.3)*.065:.075+l(r+8.3)*.075,h:h?.22+l(r+9.7)*.12:.17+l(r+9.7)*.14,isFg:h,minTier:m,z:h?.58:-.8-l(r+11.1)*.14}),v[o]=l(r)}i.setAttribute("aSeed",new g(v,1)),i.setAttribute("aAlpha",new g(this.shardAlphas,1)),i.setAttribute("aPhase",new g(this.shardPhases,1)),this.shardMat=new x({vertexShader:j,fragmentShader:N,uniforms:{uPrimary:{value:new p(...e.p)},uSecondary:{value:new p(...e.s)}},transparent:!0,blending:P,depthWrite:!1,side:_}),this.shardMesh=new B(i,this.shardMat,u),this.shardMesh.frustumCulled=!1,this.root.add(this.shardMesh),this.disposables.push(i,this.shardMat);const c=C(L,0,15.3,4.7,8.1,.065,.11,8.1,.065,.11);this.dustMat=new x({vertexShader:W,fragmentShader:X,transparent:!0,blending:P,depthWrite:!1,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.35},uHalfH:{value:2.85},uDensityCap:{value:.42},uDpr:{value:1},uPrimary:{value:new p(...e.p)},uSecondary:{value:new p(...e.s)}}}),this.root.add(new R(c,this.dustMat)),this.disposables.push(c,this.dustMat)}setPaletteFromHint(e){const a=M(e);for(const i of[this.bgMat,this.shardMat,this.dustMat])i.uniforms.uPrimary.value.setRGB(...a.p),i.uniforms.uSecondary.value.setRGB(...a.s)}resetSubLayers(){this.flowPhase=0,this.bgMat.uniforms.uEnv.value=0,this.bgMat.uniforms.uIgnite.value=0,this.dustMat.uniforms.uAlpha.value=0,this.shardAlphas.fill(0),this.shardMesh.geometry.getAttribute("aAlpha").needsUpdate=!0}trigger(e,a,i){this.level=e,this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active}update(e){if(!this.active)return;const a=e.breathFloor*e.breathBlend,i=Math.max(e.burstEnvelope,a*1.16);if(i<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const v=Math.min(Math.max(e.dt,0),.05);this.flowPhase+=v*b.lerp(2.05,.8,e.breathBlend);const c=this.level===4,o=this.level>=3,r=c?1:o?.58:.18,h=b.clamp(e.age/.65,0,1),m=Math.sin(h*Math.PI);z(this.bgMesh,this.bgMat,e),this.bgMat.uniforms.uFlowPhase.value=this.flowPhase,this.bgMat.uniforms.uEnv.value=i,this.bgMat.uniforms.uOledBlack.value=c?.985:o?.91:.82,this.bgMat.uniforms.uTier.value=r,this.bgMat.uniforms.uIgnite.value=m;const w=Math.max(e.burstEnvelope*.95,a*.92);for(let d=0;d<u;d++){const t=this.shards[d];if(this.level<t.minTier){this.shardAlphas[d]=0,this.dummy.scale.set(.001,.001,1),this.dummy.updateMatrix(),this.shardMesh.setMatrixAt(d,this.dummy.matrix);continue}const y=(t.phase0*.159+this.flowPhase*t.riseSpd)%1,S=Math.sin(this.flowPhase*.72+t.phase0)*(t.isFg?.06:.13),A=t.side*t.xFrac*e.visHalfW+S,k=((y-.5)*2.05+t.yBase*.18)*e.visHalfH,f=this.flowPhase*t.spin+t.phase0;this.dummy.position.set(A,k,t.z),this.dummy.rotation.set(Math.sin(f*.5)*.28,Math.cos(f*.7)*.48,-.16*t.side+Math.sin(f*.35)*.22),this.dummy.scale.set(t.w,t.h,1),this.dummy.updateMatrix(),this.shardMesh.setMatrixAt(d,this.dummy.matrix),this.shardPhases[d]=f,this.shardAlphas[d]=Math.sin(y*Math.PI)*w*(t.isFg?.88:.82)}this.shardMesh.instanceMatrix.needsUpdate=!0,this.shardMesh.geometry.getAttribute("aAlpha").needsUpdate=!0,this.shardMesh.geometry.getAttribute("aPhase").needsUpdate=!0,I(this.dustMat,this.flowPhase,Math.max(e.burstEnvelope*.9,a*.86),e,1.04,c,o,.42)}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{$ as MtgPlaneswalkerVfx};
