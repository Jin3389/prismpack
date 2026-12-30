var q=Object.defineProperty;var K=(u,e,o)=>e in u?q(u,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):u[e]=o;var p=(u,e,o)=>K(u,typeof e!="symbol"?e+"":e,o);import{c as N}from"./spiritFeathers-DApIDPS2.js";import{j,E as O,P as R,d as k,D as z,aP as C,M as V,ay as G,A as E,I as X,B as Z,J as b,aa as L,c as S}from"./three-Dt-ddIHR.js";import{dH as r}from"./index-CmYpL1P1.js";import"./BgmPlayer-B3KQUpjw.js";const d=42,x=110,H=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = ROT * p * 2.03 + vec2(3.7, 7.1); a *= 0.5; }
    return v;
  }
`,Y=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,$=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime, uFlowPhase, uAlpha, uAspect, uSurgeT, uGustBurst, uBreathGlow;
  varying vec2 vUv;
  ${H}
  void main() {
    float edgeMask = smoothstep(0.0, 0.13, vUv.x) * (1.0 - smoothstep(0.87, 1.0, vUv.x))
      * smoothstep(0.0, 0.09, vUv.y) * (1.0 - smoothstep(0.91, 1.0, vUv.y));
    if (edgeMask < 0.005) discard;
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.68, 2.68);
    float t = uFlowPhase * 0.22;
    vec2 windP = vec2(p.x * 0.72 + p.y * 0.42 - t * 0.72, -p.x * 0.42 + p.y * 0.72 - t * 0.20);
    float w1 = fbm3(windP * 1.15);
    float mist = fbm3(windP * 1.55 + vec2(w1 * 0.85, -w1 * 0.45));
    float updraftAxis = p.x * 0.52 - p.y * 0.85 + (mist - 0.5) * 0.44;
    float updraftVeil = exp(-ppSq(updraftAxis / 0.74)) * (0.36 + 0.64 * mist);
    vec2 fromSky = p - vec2(-1.22, 1.62);
    float sDist = length(fromSky) + 0.001;
    vec2 sDir = fromSky / sDist;
    float fanA = dot(sDir, vec2(0.76, -0.65)), fanB = dot(sDir, vec2(0.65, 0.76));
    float fanEnv = smoothstep(0.20, 0.96, fanA) * (1.0 - smoothstep(0.22, 3.25, sDist));
    float r1 = pow(max(0.0001, 0.5 + 0.5 * sin(fanB * 12.0 + t * 1.2 + mist * 1.1)), 4.0);
    float r2 = pow(max(0.0001, 0.5 + 0.5 * sin(fanB * 22.0 - t * 0.9 + 1.5)), 5.2);
    float shafts = (r1 * 0.54 + r2 * 0.36) * fanEnv * (0.20 + uGustBurst * 0.90 + uBreathGlow * 0.32);
    float along = p.x * 0.64 + p.y * 0.77 + (mist - 0.5) * 0.42;
    float across = -p.x * 0.77 + p.y * 0.64;
    float frontPos = mix(-1.85, 2.25, 1.0 - pow(max(0.0001, 1.0 - uSurgeT), 3.0));
    float wedgeEnv = smoothstep(0.0, 0.14, uSurgeT) * (1.0 - smoothstep(0.32, 1.0, uSurgeT));
    float airWedge = (1.0 / (1.0 + ppSq((along - frontPos + abs(across) * 0.36) / 0.16) * 4.5)) * exp(-across * across * 0.55) * wedgeEnv * (0.65 + 0.50 * mist);
    vec3 col = mix(vec3(0.010, 0.032, 0.040), vec3(0.07, 0.28, 0.26), clamp(updraftVeil * (0.50 + uGustBurst * 0.26), 0.0, 0.74));
    col += mix(vec3(0.56, 0.98, 0.88), vec3(0.95, 1.00, 0.98), clamp(r2 * 0.62, 0.0, 1.0)) * shafts * 0.68;
    col += mix(vec3(0.30, 0.94, 0.82), vec3(0.94, 1.00, 0.98), clamp(airWedge, 0.0, 1.0)) * airWedge * 1.08;
    col += (hash21(gl_FragCoord.xy + fract(uTime) * 19.0) - 0.5) / 255.0;
    float alpha = clamp(clamp(0.72 + updraftVeil * 0.14 + shafts * 0.14 + airWedge * 0.18, 0.0, 0.95) * edgeMask * uAlpha * 0.93, 0.0, 0.93);
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,J=`
  uniform float uFlowPhase, uSeed, uSpeed;
  varying vec2 vUv; varying float vFresnel, vDepthCup;
  void main() {
    vUv = uv; vec3 pos = position;
    float t = uFlowPhase * uSpeed + uSeed * 6.283, archEnv = sin(uv.x * 3.14159);
    pos.y += sin(uv.x * 5.2 - t * 1.65 + uv.y * 1.8) * 0.048 * archEnv;
    pos.z += cos(uv.x * 4.0 - t * 1.35 + uSeed * 4.1) * 0.042 * archEnv;
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec3 viewDir = normalize(-mvPos.xyz + vec3(1e-5)), viewNorm = normalize(normalMatrix * normal + vec3(1e-5));
    vFresnel = pow(max(0.0001, clamp(1.0 - abs(dot(viewNorm, viewDir)), 0.0, 1.0)), 1.65);
    vDepthCup = clamp(1.0 - abs(uv.y - 0.5) * 2.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;
  }
`,Q=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase, uSeed, uSpeed, uAlpha, uSurge, uTierBoost, uCrestT;
  varying vec2 vUv; varying float vFresnel, vDepthCup;
  ${H}
  void main() {
    float u = vUv.x, vSigned = (vUv.y - 0.5) * 2.0, v = abs(vSigned);
    float endMask = smoothstep(0.0, 0.18, u) * (1.0 - smoothstep(0.76, 1.0, u));
    float sideMask = 1.0 - smoothstep(0.54, 1.0, v);
    if (endMask * sideMask < 0.005 || uAlpha < 0.008) discard;
    float t = uFlowPhase * uSpeed + uSeed * 11.3;
    vec2 p = vec2(u * 2.3 - t * 1.38, vSigned * 3.1 + sin(u * 5.0 - t * 1.45) * 0.24);
    vec2 q = vec2(fbm3(p + vec2(uSeed * 2.7, -t * 0.48)), fbm3(p * 1.35 + vec2(4.1, t * 0.36)));
    float stream = fbm3(vec2(p.x * 1.35, p.y * 2.15) + 1.15 * q);
    float fineStreak = fbm3(vec2(u * 4.8 - t * 2.35, vSigned * 6.5 + q.y * 1.35));
    float crestDist = u - uCrestT;
    float gustCrest = (1.0 / (1.0 + ppSq(crestDist / 0.20) * 3.2)) * smoothstep(-0.38, 0.14, crestDist);
    float gustWake = 0.54 + 0.82 * gustCrest, warpV = vSigned + (q.y - 0.5) * 0.32;
    float coreBlade = (1.0 / (1.0 + ppSq(warpV / 0.10) * 5.8)) * (0.45 + 0.75 * fineStreak) * gustWake;
    float upperRim = (1.0 / (1.0 + ppSq((warpV - 0.46) / 0.085) * 4.5)) * (0.35 + 0.65 * stream) * gustWake;
    float lowerRim = (1.0 / (1.0 + ppSq((warpV + 0.46) / 0.085) * 4.5)) * (0.28 + 0.58 * stream) * gustWake;
    float bodyVol = smoothstep(0.24, 0.78, stream * 0.76 + fineStreak * 0.34) * (0.45 + 0.55 * vDepthCup) * (0.64 + 0.48 * gustCrest);
    vec3 col = mix(vec3(0.05, 0.34, 0.32), vec3(0.22, 0.84, 0.72), clamp(bodyVol * 0.95 + vFresnel * 0.45, 0.0, 1.0));
    col = mix(col, vec3(0.76, 1.00, 0.94), clamp((upperRim + lowerRim) * 0.78 + vFresnel * 0.52, 0.0, 1.0));
    col += vec3(0.96, 1.00, 0.99) * clamp(coreBlade * (0.78 + uSurge * 0.42) + vFresnel * fineStreak * 0.35, 0.0, 1.22);
    float maxC = max(col.r, max(col.g, col.b));
    if (maxC > 1.12) col *= (1.12 + 0.24 * (1.0 - exp(-(maxC - 1.12)))) / maxC;
    float density = bodyVol * 0.44 + (upperRim + lowerRim) * 0.54 + coreBlade * 0.90 + vFresnel * 0.28;
    float alpha = clamp(density * endMask * sideMask * uAlpha * (0.70 + uTierBoost * 0.24), 0.0, 0.88);
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,ee=`
  attribute float aVariant, aFlip, aTint;
  varying vec2 vUv; varying float vRim, vBacklit, vTint;
  void main() {
    float colIdx = mod(aVariant, 2.0), rowIdx = floor(aVariant * 0.5);
    float localU = aFlip > 0.0 ? uv.x : (1.0 - uv.x);
    vUv = vec2((colIdx + localU) * 0.5, (rowIdx + uv.y) * 0.5);
    vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vec3 viewDir = normalize(-mvPos.xyz + vec3(1e-5));
    vec3 instNorm = normalize(mat3(modelViewMatrix * instanceMatrix) * normal + vec3(1e-5));
    float ndv = abs(dot(instNorm, viewDir));
    vRim = pow(max(0.0001, clamp(1.0 - ndv, 0.0, 1.0)), 2.1);
    vBacklit = 0.55 + 0.45 * ndv; vTint = aTint;
    gl_Position = projectionMatrix * mvPos;
  }
`,ae=`
  precision highp float;
  uniform sampler2D uMap; uniform float uAlpha, uSurge;
  varying vec2 vUv; varying float vRim, vBacklit, vTint;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.025 || uAlpha < 0.008) discard;
    float quillHi = smoothstep(0.64, 0.98, tex.r);
    vec3 edgeHue = mix(vec3(0.46, 0.92, 0.85), vec3(0.76, 0.96, 0.94), vTint);
    vec3 coreHue = mix(vec3(0.92, 0.99, 0.97), vec3(1.00, 0.99, 0.96), vTint * 0.65);
    vec3 col = mix(edgeHue, coreHue, clamp(vBacklit * 0.62 + tex.g * 0.38, 0.0, 1.0));
    col = mix(col, vec3(1.00, 1.00, 0.99), quillHi * 0.80);
    col += vec3(0.72, 1.00, 0.94) * vRim * (0.56 + uSurge * 0.36);
    gl_FragColor = vec4(col, clamp(tex.a * uAlpha * (0.78 + vRim * 0.18), 0.0, 0.92));
  }
`,te=`
  attribute float aSeed, aSize, aTierRank, aIsFg;
  uniform float uFlowPhase, uAlpha, uHalfW, uDensityCap, uAllowFg;
  varying float vAlpha, vKind;
  void main() {
    float tierKeep = 1.0 - smoothstep(uDensityCap - 0.02, uDensityCap + 0.02, aTierRank);
    float fgKeep = mix(1.0, uAllowFg, aIsFg);
    float cyc = fract(aSeed * 3.3 + uFlowPhase * (0.13 + fract(aSeed * 5.7) * 0.14));
    vKind = step(0.56, fract(aSeed * 12.1));
    float side = step(0.5, fract(aSeed * 6.7)) > 0.5 ? 1.0 : -1.0;
    float xFrac = aIsFg > 0.5 ? (0.83 + fract(aSeed * 4.3) * 0.15) : (0.06 + fract(aSeed * 4.3) * 0.94);
    float x = side * xFrac * uHalfW + (cyc - 0.5) * 1.25 + sin(uFlowPhase * 1.15 + aSeed * 6.283 + cyc * 3.6) * 0.22;
    float y = -2.75 + cyc * 5.55, z = aIsFg > 0.5 ? 0.58 : (-0.82 - fract(aSeed * 3.9) * 0.10);
    vAlpha = sin(cyc * 3.14159) * (0.58 + 0.42 * sin(uFlowPhase * 3.2 + aSeed * 25.0)) * uAlpha * tierKeep * fgKeep * (vKind > 0.5 ? 0.58 : 0.96);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * (vKind > 0.5 ? 310.0 : (aIsFg > 0.5 ? 290.0 : 240.0))) / max(-mvPos.z, 0.5), 3.2, vKind > 0.5 ? 25.0 : 22.0);
  }
`,se=`
  precision highp float; float ppSq(float x){return x*x;}
  varying float vAlpha, vKind;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0; float r = length(p); if (r > 1.0) discard;
    float edgeFade = 1.0 - smoothstep(0.68, 1.0, r); vec3 jade = vec3(0.52, 0.98, 0.88);
    if (vKind > 0.5) {
      float disc = (1.0 - smoothstep(0.38, 1.0, r)) * 0.45, rim = exp(-ppSq((r - 0.72) / 0.14)) * 0.48;
      float alpha = clamp((disc + rim) * vAlpha, 0.0, 0.78); if (alpha < 0.01) discard;
      gl_FragColor = vec4(mix(jade, vec3(0.96, 1.0, 0.99), clamp(rim * 0.85, 0.0, 1.0)), alpha);
    } else {
      vec2 rp = vec2(p.x * 0.81 + p.y * 0.59, -p.x * 0.59 + p.y * 0.81);
      float slash = (1.0 / (1.0 + ppSq(rp.y * 13.5) + ppSq(rp.x * 1.85))) * edgeFade;
      float alpha = clamp((slash * 1.15 + (1.0 / (1.0 + r * r * 30.0)) * edgeFade * 0.65) * vAlpha, 0.0, 0.95);
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(mix(jade, vec3(0.98, 1.0, 0.99), clamp(slash * 0.82, 0.0, 1.0)), alpha);
    }
  }
`;function ie(u,e,o,l,i){const s=new R(u,e,28,8),c=s.attributes.position;for(let f=0;f<c.count;f++){const A=c.getX(f),g=c.getY(f),h=A/u+.5,y=g/(e*.5),v=Math.sin(h*Math.PI);c.setY(f,g*(.62+.38*v)+Math.sin(h*Math.PI*1.65-.35)*o),c.setZ(f,(1-y*y)*l*(.45+.55*v)+Math.sin(h*Math.PI*1.35)*i)}return s.computeVertexNormals(),s}function oe(){const u=new R(.24,.48,3,6),e=u.attributes.position;for(let o=0;o<e.count;o++){const l=e.getX(o),i=e.getY(o);e.setZ(o,-(l*l*1.9+i*i*.38))}return u.computeVertexNormals(),u}const re=[{x:-.18,y:-.58,z:-.88,len:5.4,w:1.08,arc:.46,cup:.28,helixZ:.16,rx:.12,ry:-.22,rz:.52,seed:.21,speed:1.05,period:2.25,minTier:2,additive:!1},{x:.12,y:.66,z:-.9,len:5.2,w:.98,arc:-.4,cup:.26,helixZ:-.14,rx:-.1,ry:.2,rz:.44,seed:1.37,speed:1.15,period:2.05,minTier:2,additive:!0},{x:.28,y:-1.48,z:-.85,len:5,w:.88,arc:.38,cup:.24,helixZ:.14,rx:.16,ry:-.26,rz:.36,seed:2.63,speed:1.25,period:2.4,minTier:3,additive:!0},{x:-.22,y:1.56,z:-.86,len:4.9,w:.86,arc:-.36,cup:.24,helixZ:-.14,rx:-.14,ry:.24,rz:.58,seed:3.89,speed:1.18,period:2.15,minTier:3,additive:!1},{x:-.88,y:.14,z:-.83,len:5.6,w:.72,arc:.54,cup:.3,helixZ:.18,rx:.08,ry:.32,rz:.86,seed:5.14,speed:1.38,period:1.9,minTier:4,additive:!0},{x:.86,y:-.18,z:-.83,len:5.6,w:.72,arc:-.52,cup:.3,helixZ:-.18,rx:-.08,ry:-.32,rz:.78,seed:6.42,speed:1.42,period:2,minTier:4,additive:!0}],le=[[.86,1.14],[1.18,.9],[.92,1.18],[1.12,.78]];class ce{constructor(){p(this,"root",new j);p(this,"skyMesh");p(this,"skyMat");p(this,"sheaths",[]);p(this,"featherMesh");p(this,"featherMat");p(this,"moteMat");p(this,"feathers",[]);p(this,"dummy",new O);p(this,"disposables",[]);p(this,"active",!1);p(this,"flowPhase",0);this.root.visible=!1;const e=new R(1,1);this.skyMat=new k({vertexShader:Y,fragmentShader:$,uniforms:{uTime:{value:0},uFlowPhase:{value:0},uAlpha:{value:0},uAspect:{value:.46},uSurgeT:{value:1},uGustBurst:{value:0},uBreathGlow:{value:0}},transparent:!0,blending:C,depthWrite:!1,side:z}),this.skyMesh=new V(e,this.skyMat),this.skyMesh.position.set(0,0,-.96),this.root.add(this.skyMesh),this.disposables.push(e,this.skyMat);for(const a of re){const M=ie(a.len,a.w,a.arc,a.cup,a.helixZ),w=new k({vertexShader:J,fragmentShader:Q,uniforms:{uFlowPhase:{value:0},uSeed:{value:a.seed},uSpeed:{value:a.speed},uAlpha:{value:0},uSurge:{value:0},uTierBoost:{value:0},uCrestT:{value:.5}},transparent:!0,blending:a.additive?G:C,depthWrite:!1,side:z}),m=new V(M,w);m.position.set(a.x,a.y,a.z),m.rotation.set(a.rx,a.ry,a.rz),m.visible=!1,this.root.add(m),this.sheaths.push({...a,mesh:m,mat:w}),this.disposables.push(M,w)}const o=N(),l=oe(),i=new Float32Array(d),s=new Float32Array(d),c=new Float32Array(d);for(let a=0;a<d;a++){const M=(a+Math.floor(r(a*19.3)*4))%4,[w,m]=le[M];i[a]=M,s[a]=r(a*23.7)>.5?1:-1,c[a]=r(a*31.1);const F=a%2===0?-1:1;this.feathers.push({x:0,baseX:F*1.66,side:F,y:0,z:-.82,vx:.42,vy:.4,scale:.68,aspectX:w*(.92+r(a*11.1)*.16),aspectY:m*(.92+r(a*15.7)*.16),phase:r(a*13.3)*Math.PI*2,delay:a/d*.36,tumble:.78+r(a*29.3)*.58,rollBias:-.72+r(a*41.7)*.62,isForeground:a>=Math.floor(d*.78)})}l.setAttribute("aVariant",new E(i,1)),l.setAttribute("aFlip",new E(s,1)),l.setAttribute("aTint",new E(c,1)),this.featherMat=new k({vertexShader:ee,fragmentShader:ae,uniforms:{uMap:{value:o},uAlpha:{value:0},uSurge:{value:0}},transparent:!0,blending:C,depthWrite:!1,side:z}),this.featherMesh=new X(l,this.featherMat,d),this.featherMesh.frustumCulled=!1,this.root.add(this.featherMesh),this.disposables.push(o,l,this.featherMat);const f=new Float32Array(x*3),A=new Float32Array(x),g=new Float32Array(x),h=new Float32Array(x),y=new Float32Array(x);for(let a=0;a<x;a++)A[a]=r(a*10.9+1.7),g[a]=.068+r(a*6.3)*.115,h[a]=a/x,y[a]=a>=Math.floor(x*.8)?1:0;const v=new Z;v.setAttribute("position",new b(f,3)),v.setAttribute("aSeed",new b(A,1)),v.setAttribute("aSize",new b(g,1)),v.setAttribute("aTierRank",new b(h,1)),v.setAttribute("aIsFg",new b(y,1)),this.moteMat=new k({vertexShader:te,fragmentShader:se,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uDensityCap:{value:1},uAllowFg:{value:0}},transparent:!0,blending:G,depthWrite:!1}),this.root.add(new L(v,this.moteMat)),this.disposables.push(v,this.moteMat)}resetSubLayers(){this.flowPhase=0,this.skyMat.uniforms.uAlpha.value=0,this.skyMat.uniforms.uSurgeT.value=1,this.featherMat.uniforms.uAlpha.value=0,this.moteMat.uniforms.uAlpha.value=0;for(const e of this.sheaths)e.mesh.visible=!1,e.mat.uniforms.uAlpha.value=0}trigger(e,o,l){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active;for(let i=0;i<d;i++){const s=this.feathers[i];s.baseX=s.side*(1.56+r(i*5.1+l)*.66),s.x=s.isForeground?s.baseX:(r(i*5.7+l)-.5)*4.8,s.y=-3.1+r(i*3.1+l)*6,s.z=s.isForeground?.58+r(i*8.1)*.1:-.84+r(i*7.3)*.04,s.vx=.36+r(i*4.1)*.44,s.vy=.34+r(i*11.7)*.42,s.scale=s.isForeground?.62+r(i*17.9)*.38:.48+r(i*17.9)*.56}}update(e){if(!this.active)return;const o=e.breathFloor*e.breathBlend,l=Math.max(e.burstEnvelope,o*1.2);if(l<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const i=e.level>=3,s=e.level===4,c=Math.min(2.15,e.visHalfW),f=s?1:i?.6:.2,A=S.clamp((e.age-.02)/.85,0,1),g=Math.pow(Math.max(0,1-S.clamp(e.age/1.25,0,1)),1.55)*(s?1.05:i?.85:.62),h=e.profile?.subject,y=h==="song"||h==="voice",v=h==="storm"?1.45:y?.76:h==="fly"?.9:e.profile?.series==="sakura"?1.09:1;this.flowPhase+=Math.min(e.dt,.05)*(1+g*.42)*v;const a=S.clamp((e.age-.04)/1.12,0,1),M=a>0&&a<1?Math.sin(a*Math.PI)*(s?1.15:i?.94:.7):0,w=i?o*(.62+.38*Math.sin(e.elapsed*1.05))*(s?1.12:.88):0,m=Math.max(2.4,e.visHalfW*2.48),F=Math.max(4.4,e.visHalfH*2.48);this.skyMesh.scale.set(m,F,1),this.skyMat.uniforms.uAspect.value=m/F,this.skyMat.uniforms.uTime.value=e.elapsed,this.skyMat.uniforms.uFlowPhase.value=this.flowPhase,this.skyMat.uniforms.uAlpha.value=l*(s?1:i?.94:.8),this.skyMat.uniforms.uSurgeT.value=A,this.skyMat.uniforms.uGustBurst.value=M,this.skyMat.uniforms.uBreathGlow.value=w;const U=S.clamp(c/1.65,.78,1.24),_=.9+.1*(1-Math.pow(1-S.clamp(e.age/.55,0,1),2.6));for(let n=0;n<this.sheaths.length;n++){const t=this.sheaths[n];if(e.level<t.minTier){t.mesh.visible=!1;continue}t.mesh.visible=!0;const P=(this.flowPhase+n*.38)%t.period/t.period,B=-.15+(1-Math.pow(1-P,2))*1.35,T=.88+.12*Math.sin(this.flowPhase*(.85+n*.1)+t.seed);t.mesh.scale.set(U*_,_,1),t.mesh.rotation.z=t.rz+Math.sin(this.flowPhase*.55+t.seed)*.032,t.mat.uniforms.uFlowPhase.value=this.flowPhase,t.mat.uniforms.uSurge.value=g,t.mat.uniforms.uTierBoost.value=f,t.mat.uniforms.uCrestT.value=B,t.mat.uniforms.uAlpha.value=l*T*(y?.84+.32*Math.sin(this.flowPhase*5.6+n*1.7):1)*(s?1.02:i?.9:.76)}this.featherMesh.visible=!y&&h!=="storm";const I=this.featherMesh.visible?s?d:i?28:16:0,D=S.lerp(.95,.5,e.breathBlend),W=e.cardAspect==="standard_tcg"?1.44:1.28;this.featherMat.uniforms.uAlpha.value=Math.min(.95,l*(s?.98:i?.9:.8)),this.featherMat.uniforms.uSurge.value=g;for(let n=0;n<d;n++){const t=this.feathers[n],P=e.age-t.delay;if(n>=I||P<=0||t.isForeground&&!s){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.featherMesh.setMatrixAt(n,this.dummy.matrix);continue}const B=S.clamp(P/.28,0,1);t.y+=t.vy*D*e.dt*(h==="fly"?1.42:1),t.isForeground?(t.x=t.side*Math.max(W+.14,Math.abs(t.baseX))+Math.sin(this.flowPhase*1.15+t.phase)*.12,t.y>3.55&&(t.y=-3.45)):(t.x+=(t.vx+Math.sin(this.flowPhase*1.25+t.phase)*.22)*D*e.dt,t.y>3.55&&(t.y=-3.45,t.x=(r(n*6.7+e.elapsed)-.5)*5),t.x>2.85&&(t.x=-2.75));const T=t.scale*B;this.dummy.position.set(t.x,t.y,t.z),this.dummy.rotation.set(Math.sin(this.flowPhase*1.15*t.tumble+t.phase)*.48,Math.cos(this.flowPhase*.98*t.tumble+t.phase)*.56,t.rollBias+Math.sin(this.flowPhase*.92*t.tumble+t.phase)*.34),this.dummy.scale.set(T*t.aspectX,T*t.aspectY,1),this.dummy.updateMatrix(),this.featherMesh.setMatrixAt(n,this.dummy.matrix)}this.featherMesh.instanceMatrix.needsUpdate=!0,this.moteMat.uniforms.uFlowPhase.value=this.flowPhase,this.moteMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.96,o*.9)*(s?1:i?.88:.7),this.moteMat.uniforms.uHalfW.value=c,this.moteMat.uniforms.uDensityCap.value=s?1:i?.72:.38,this.moteMat.uniforms.uAllowFg.value=s?1:0}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{ce as WindGaleVfx};
