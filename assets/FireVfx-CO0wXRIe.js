var U=Object.defineProperty;var q=(r,e,s)=>e in r?U(r,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):r[e]=s;var p=(r,e,s)=>q(r,typeof e!="symbol"?e+"":e,s);import{j as _,d as y,D as F,ay as A,M as T,P as H,aP as B,B as D,H as b,aa as W,c as z}from"./three-BGhJ2h_g.js";import{dH as R}from"./index-DfrEm_h6.js";import"./BgmPlayer-B3KQUpjw.js";const f=64,G=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,C=`
  precision highp float;
  uniform float uTime, uAlpha, uAspect;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.6, 2.6);
    float riseGrad = 1.0 - smoothstep(-1.15, 1.25, p.y);
    float radial = exp(-dot(p * vec2(0.88, 0.56), p * vec2(0.88, 0.56)) * 1.45);
    float shimmer = 0.88 + 0.12 * sin(p.y * 4.2 - uTime * 2.4 + sin(p.x * 3.0) * 0.8);
    float edgeMask = smoothstep(0.0, 0.15, vUv.x) * (1.0 - smoothstep(0.85, 1.0, vUv.x))
      * smoothstep(0.0, 0.11, vUv.y) * (1.0 - smoothstep(0.88, 1.0, vUv.y));

    float intensity = (radial * 0.72 + riseGrad * 0.38 * exp(-p.x * p.x * 1.15)) * shimmer * edgeMask;
    float alpha = clamp(intensity * uAlpha * 0.48, 0.0, 0.52);
    if (alpha < 0.008) discard;

    vec3 col = mix(vec3(0.72, 0.12, 0.02), vec3(1.0, 0.58, 0.12), clamp(riseGrad * 0.75 + radial * 0.35, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
  }
`,V=`
  uniform float uTime, uSeed, uSpeed, uTipSway;
  varying vec2 vUv;
  varying float vDepthRim;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float t = uTime * uSpeed;
    float tipFactor = uv.y * uv.y;
    float sway = sin(t * 5.2 + pos.y * 3.4 + uSeed * 6.283) * 0.072 * tipFactor;
    pos.x += sway + uTipSway * tipFactor * 0.24;
    pos.z += cos(t * 4.1 + pos.y * 3.0 + uSeed * 4.7) * 0.045 * uv.y;
    // Cupped volumetric depth cue so flames feel sculpted & 3D rather than flat paper
    vDepthRim = clamp(1.0 - abs(uv.x - 0.5) * 2.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,L=`
  precision highp float;
  uniform float uTime, uSeed, uSpeed, uTurbFreq, uAlpha, uFlameReach;
  varying vec2 vUv;
  varying float vDepthRim;

  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.04 + vec2(5.3, 9.7); a *= 0.5; }
    return v;
  }

  void main() {
    float reach = max(0.32, uFlameReach);
    float ny = vUv.y / reach;
    if (ny > 1.0) discard;

    float t = uTime * uSpeed + uSeed * 17.3;
    vec2 p = vec2((vUv.x - 0.5) * uTurbFreq * 1.15, ny * (uTurbFreq * 1.38));

    vec2 q = vec2(fbm(p + vec2(uSeed * 3.7, -t * 1.45)), fbm(p + vec2(4.2 - uSeed * 2.1, -t * 1.80)));
    float turb = fbm(p * 1.35 + 1.80 * q + vec2(0.0, -t * 2.65));
    float cutout = fbm(p * 2.6 - 1.20 * q + vec2(2.3, -t * 3.3));

    float spineShift = (q.x - 0.5) * 0.38 * pow(max(0.0001, ny), 1.05);
    float centerDist = abs((vUv.x - 0.5) * 2.0 - spineShift);
    float taper = max(0.05, mix(0.84, 0.03, pow(max(0.0001, ny), 0.78)) + (turb - 0.5) * 0.38);
    float baseFade = smoothstep(0.0, 0.14, ny) * (1.0 - smoothstep(0.14, 1.0, ny));
    float body = (1.0 - smoothstep(0.0, taper, centerDist)) * baseFade;

    float erosion = smoothstep(0.36, 0.76, cutout) * smoothstep(0.22, 0.88, ny) * 0.58;
    float raw = body * (0.58 + 1.18 * turb) - erosion;

    float wisp = smoothstep(0.60, 0.86, turb) * smoothstep(0.42, 0.88, ny) * (1.0 - smoothstep(0.78, 1.0, ny))
      * (1.0 - smoothstep(0.10, 0.72, centerDist)) * 0.65;

    float density = smoothstep(0.20, 0.80, raw + wisp);
    if (density < 0.03) discard;

    // Sculpted 3D volume shading: hotter gold-white inner ridge + darker crimson rim edges so flames never look flat!
    float volCore = density * (0.45 + 0.55 * vDepthRim) * (1.0 - smoothstep(0.08, 0.66, ny)) * smoothstep(0.28, 0.84, turb);
    float innerWhite = pow(max(0.0001, volCore), 1.48);

    vec3 col = mix(vec3(0.42, 0.025, 0.004), vec3(0.98, 0.24, 0.02), smoothstep(0.0, 0.42, density * (0.72 + 0.28 * vDepthRim)));
    col = mix(col, vec3(1.0, 0.58, 0.08), smoothstep(0.34, 0.78, density));
    col = mix(col, vec3(1.0, 0.88, 0.36), clamp(volCore * 1.32, 0.0, 1.0));
    col = mix(col, vec3(1.0, 0.98, 0.84), clamp(innerWhite * 0.95, 0.0, 1.0));

    float alpha = clamp(density * uAlpha * 0.92, 0.0, 0.95);
    gl_FragColor = vec4(col, alpha);
  }
`,j=`
  attribute float aSeed, aSize;
  uniform float uTime, uAlpha, uHalfW;
  varying float vAlpha, vHot;
  void main() {
    float cyc = fract(aSeed * 3.7 + uTime * (0.16 + fract(aSeed * 5.9) * 0.18));
    float side = step(0.5, fract(aSeed * 8.1)) > 0.5 ? 1.0 : -1.0;
    float isFg = step(0.80, fract(aSeed * 9.3));
    float xFrac = isFg > 0.5 ? (0.83 + fract(aSeed * 6.7) * 0.15) : (0.12 + fract(aSeed * 6.7) * 0.84);
    float x = side * xFrac * uHalfW + sin(uTime * 1.8 + aSeed * 12.0) * 0.16;
    float y = -2.55 + cyc * 5.35, z = isFg > 0.5 ? 0.58 : (-0.75 - fract(aSeed * 4.3) * 0.14);
    vHot = fract(aSeed * 11.7);
    vAlpha = sin(cyc * 3.14159) * (0.62 + 0.38 * sin(uTime * 4.2 + aSeed * 21.0)) * uAlpha * (isFg > 0.5 ? 0.92 : 1.0);
    vec4 mvPos = modelViewMatrix * vec4(x, y, z, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aSize * (isFg > 0.5 ? 250.0 : 210.0)) / max(-mvPos.z, 0.5), 2.8, 14.5);
  }
`,k=`
  precision highp float;
  varying float vAlpha, vHot;
  void main() {
    vec2 p = (gl_PointCoord - 0.5) * 2.0;
    float glow = exp(-dot(p * vec2(1.45, 0.85), p * vec2(1.45, 0.85)) * 5.2);
    float alpha = clamp(glow * vAlpha, 0.0, 0.96);
    if (alpha < 0.01) discard;
    vec3 col = mix(mix(vec3(1.0, 0.32, 0.04), vec3(1.0, 0.78, 0.22), vHot), vec3(1.0, 0.97, 0.85), clamp(glow * 0.80, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
  }
`;function N(r,e,s){const o=new H(r,e,10,18),i=o.attributes.position;for(let t=0;t<i.count;t++){const h=i.getX(t),n=i.getY(t),l=h/(r*.5);i.setZ(t,(1-l*l)*s),i.setY(t,n+e*.5)}return o.computeVertexNormals(),o}class I{constructor(){p(this,"root",new _);p(this,"heatMesh");p(this,"heatMat");p(this,"meshes",[]);p(this,"mats",[]);p(this,"emberMat");p(this,"emberPoints");p(this,"configs");this.heatMat=new y({vertexShader:G,fragmentShader:C,uniforms:{uTime:{value:0},uAlpha:{value:0},uAspect:{value:.46}},transparent:!0,blending:A,depthWrite:!1,side:F}),this.heatMesh=new T(new H(1,1),this.heatMat),this.heatMesh.position.set(0,0,-.96),this.root.add(this.heatMesh),this.configs=[{x:-.36,y:-2.4,z:-.91,w:1.36,h:3.5,cup:.26,ry:.27,rz:.02,seed:1.43,speed:1.92,turbFreq:2.6,tipSway:-.05,reachScale:.95},{x:.36,y:-2.4,z:-.9,w:1.36,h:3.5,cup:.26,ry:-.27,rz:-.02,seed:2.18,speed:2.04,turbFreq:2.7,tipSway:.05,reachScale:.95},{x:-1.12,y:-2.34,z:-.87,w:1.42,h:4.05,cup:.24,ry:.3,rz:.04,seed:.17,speed:2.18,turbFreq:2.9,tipSway:.08,reachScale:1},{x:1.12,y:-2.34,z:-.86,w:1.42,h:4.05,cup:.24,ry:-.3,rz:-.04,seed:2.89,speed:2.32,turbFreq:3,tipSway:-.08,reachScale:1},{x:-.72,y:-2.16,z:-.83,w:.98,h:2.65,cup:.2,ry:.35,rz:.03,seed:5.71,speed:2.6,turbFreq:3.5,tipSway:-.05,reachScale:.87},{x:.72,y:-2.16,z:-.82,w:.98,h:2.65,cup:.2,ry:-.35,rz:-.03,seed:4.12,speed:2.72,turbFreq:3.6,tipSway:.05,reachScale:.87}],this.configs.forEach(t=>{const h=N(t.w,t.h,t.cup),n=new y({vertexShader:V,fragmentShader:L,uniforms:{uTime:{value:0},uSeed:{value:t.seed},uSpeed:{value:t.speed},uTurbFreq:{value:t.turbFreq},uTipSway:{value:t.tipSway},uAlpha:{value:0},uFlameReach:{value:.32}},transparent:!0,blending:B,depthWrite:!1,side:F});this.mats.push(n);const l=new T(h,n);l.position.set(t.x,t.y,t.z),l.rotation.set(0,t.ry,t.rz),this.meshes.push(l),this.root.add(l)});const e=new Float32Array(f*3),s=new Float32Array(f),o=new Float32Array(f);for(let t=0;t<f;t++)s[t]=R(t*17.3+2.7),o[t]=.075+R(t*8.1)*.13;const i=new D;i.setAttribute("position",new b(e,3)),i.setAttribute("aSeed",new b(s,1)),i.setAttribute("aSize",new b(o,1)),this.emberMat=new y({vertexShader:j,fragmentShader:k,uniforms:{uTime:{value:0},uAlpha:{value:0},uHalfW:{value:1.45}},transparent:!0,blending:A,depthWrite:!1}),this.emberPoints=new W(i,this.emberMat),this.root.add(this.emberPoints),this.root.visible=!1}resetSubLayers(){this.heatMat.uniforms.uAlpha.value=0,this.emberMat.uniforms.uAlpha.value=0;for(let e=0;e<this.meshes.length;e++)this.meshes[e].visible=!1,this.mats[e].uniforms.uAlpha.value=0}trigger(e){this.resetSubLayers(),this.root.visible=e>=2}update(e){if(!this.root.visible)return;const s=e.level===4,o=e.level===3,i=s?1:o?.78:.46,t=(s?.82:o?.74:e.profile?.76:.62)+.18*e.easeRise,h=s||o?e.breathFloor*e.breathBlend:0,n=Math.max(h*1.2,e.burstEnvelope*.98)*i,l=z.clamp(Math.max(.54*e.breathBlend+h*.42,e.burstEnvelope*1.02),.18,1),S=Math.max(2.4,e.visHalfW*2.48),w=Math.max(4.4,e.visHalfH*2.48);this.heatMesh.scale.set(S,w,1),this.heatMat.uniforms.uAspect.value=S/w,this.heatMat.uniforms.uTime.value=e.elapsed,this.heatMat.uniforms.uAlpha.value=n*(s?1:o?.76:.42),this.emberMat.uniforms.uTime.value=e.elapsed,this.emberMat.uniforms.uAlpha.value=Math.min(1,n*(s?1.12:o?.82:.45)),this.emberMat.uniforms.uHalfW.value=Math.min(2.15,e.visHalfW);const c=s?6:o?4:2;for(let a=0;a<this.meshes.length;a++){const g=a<c;if(this.meshes[a].visible=g,!g)continue;const u=this.configs[a],M=.92+Math.sin(e.elapsed*(u.speed*1.35)+u.seed*3.1)*.08,m=this.meshes[a];if(e.profile){const E=a%2?1:-1,v=a===2||a===3||c===2,P=Math.min(1.78,e.visHalfW),d=a%2===0,x=e.breathBlend;m.position.x=E*P*(v?d?.93:.88:a<2?.2:.59),m.position.y=-e.visHalfH*(c===2?1.06:v?d?1.17:1.27:a<2?1.19:1.28),m.scale.set(t*(v?1.12:1.62),t*(v?(d?1.62:1.53)-x*.14:(a===0?1.38:a===1?1.08:1.2)-.2*x),1)}else m.position.set(u.x,u.y,u.z),m.scale.set(t,t,1);this.mats[a].uniforms.uTime.value=e.elapsed,this.mats[a].uniforms.uAlpha.value=n*(.88+.12*M)*(e.profile&&c>2&&a!==2&&a!==3?.75-.34*e.breathBlend:1),this.mats[a].uniforms.uFlameReach.value=z.clamp(l*u.reachScale*M*(s?1:o?.86:.68),.28,1)}}clear(e){e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.heatMesh.geometry.dispose(),this.heatMat.dispose(),this.emberPoints.geometry.dispose(),this.emberMat.dispose(),this.meshes.forEach(e=>e.geometry.dispose()),this.mats.forEach(e=>e.dispose())}}export{I as FireVfx};
