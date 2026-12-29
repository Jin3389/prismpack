var E=Object.defineProperty;var z=(o,e,i)=>e in o?E(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var m=(o,e,i)=>z(o,typeof e!="symbol"?e+"":e,i);import{j as U,H as V,P as I,d as C,D as k,aP as O,M as G,E as T,I as H,B as L,K as S,ay as q,aa as N,c as A,e as W,o as D,L as X}from"./three-CmCihHPk.js";import{dH as n}from"./index-i5gpKgSJ.js";import"./BgmPlayer-B3KQUpjw.js";const w=40,b=104,j=`
  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p = ROT * p * 2.02 + vec2(3.7, 5.3); a *= 0.5; }
    return v;
  }
`,Y=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Z=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uFlowPhase, uAlpha, uBeamOpen, uPulseR, uPulseStr, uAnticipate, uAspect;
  varying vec2 vUv;
  ${j}

  vec3 softShoulder(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b)) * 0.46); }

  vec3 sanctuaryStars(vec2 p, float t) {
    vec3 acc = vec3(0.0);
    for (int l = 0; l < 2; l++) {
      float sc = l == 0 ? 11.0 : 18.5;
      vec2 gv = p * sc + vec2(float(l) * 13.7, float(l) * 7.3);
      vec2 id = floor(gv), f = fract(gv) - 0.5;
      float h = hash21(id + float(l) * 37.0);
      if (h > (l == 0 ? 0.84 : 0.90)) {
        vec2 off = (vec2(hash21(id + 2.9), hash21(id + 6.7)) - 0.5) * 0.60;
        float d = length(f - off);
        float core = exp(-d * d * (l == 0 ? 200.0 : 280.0));
        float tw = 0.42 + 0.58 * pow(max(0.0001, 0.5 + 0.5 * sin(t * (1.7 + h * 2.2) + h * 39.0)), 2.4);
        vec3 sCol = mix(vec3(1.00, 0.78, 0.88), vec3(1.00, 0.94, 0.82), fract(h * 11.3));
        acc += sCol * core * tw * (l == 0 ? 0.82 : 0.52);
      }
    }
    return acc;
  }

  void main() {
    if (uAlpha < 0.006) discard;
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);

    // 72% Deep OLED Velvet-Obsidian Midnight-Rose Sanctuary (high-contrast luxury framing for the card's painted wings!)
    float rCenter = length(p * vec2(1.06, 0.80));
    vec3 deepObsidian = vec3(0.006, 0.002, 0.006);
    vec3 velvetRose = vec3(0.036, 0.009, 0.022);
    vec3 skyCol = mix(velvetRose, deepObsidian, smoothstep(0.08, 1.05, rCenter));
    skyCol *= (1.0 - uAnticipate * 0.34);

    // Soft Fanned Champagne-Rose Tyndall Sanctuary Beams streaming gracefully from upper-right zenith (ZERO vertical seam!)
    vec2 src = vec2(0.46 * uAspect, 1.32);
    vec2 fromSrc = p - src;
    float dist = length(fromSrc) + 0.001;
    vec2 dir = fromSrc / dist;
    float axisAlign = dot(dir, normalize(vec2(-0.34, -0.94)));
    float fanCoord = dot(dir, normalize(vec2(0.94, -0.34)));
    float fanEnv = smoothstep(0.42, 0.98, axisAlign) * (1.0 - smoothstep(0.25, 2.65, dist));
    float mist = fbm3(vec2(fanCoord * 4.5 + uFlowPhase * 0.14, dist * 1.6 - uFlowPhase * 0.18));
    float rayA = pow(max(0.0001, 0.5 + 0.5 * sin(fanCoord * 13.0 + uFlowPhase * 0.65 + mist * 1.4)), 3.6);
    float rayB = pow(max(0.0001, 0.5 + 0.5 * sin(fanCoord * 23.0 - uFlowPhase * 0.48 + 1.8)), 4.8);
    float beamPower = (rayA * 0.58 + rayB * 0.42) * fanEnv * (0.68 + 0.32 * mist) * uBeamOpen;
    vec3 beamCol = mix(vec3(0.96, 0.54, 0.74), vec3(1.00, 0.88, 0.72), clamp(rayB * 0.65 + (1.0 - dist * 0.42), 0.0, 1.0)) * beamPower * 0.62;

    // Gentle warm-rose atmospheric aura behind card crown + soft lower blush-mist whisper
    float crownGlow = exp(-ppSq(length((p - vec2(0.0, 0.36)) * vec2(1.20, 0.92)) / 0.58));
    float lowMist = (1.0 - smoothstep(-0.95, -0.22, p.y)) * smoothstep(0.32, 0.84, fbm3(vec2(p.x * 2.2 - uFlowPhase * 0.12, p.y * 1.8 + uFlowPhase * 0.08)));
    vec3 auraCol = vec3(0.36, 0.12, 0.22) * crownGlow * (0.50 + 0.14 * sin(uFlowPhase * 0.82)) * uBeamOpen
      + vec3(0.42, 0.16, 0.28) * lowMist * 0.24 * uBeamOpen;

    // Hair-fine partial champagne-gold crown arc (130 deg hovering gracefully above card's top star, ZERO closed 360 ring!)
    vec2 cc = p - vec2(0.0, 0.28);
    float cr = length(cc);
    vec2 cd = cc / max(0.001, cr);
    float arcMask = smoothstep(0.24, 0.88, cd.y);
    float arcRad = min(0.56, 0.52 * uAspect / 0.48);
    float hairArc = exp(-ppSq((cr - arcRad) / 0.0044)) * arcMask * uBeamOpen;
    float arcHalo = exp(-ppSq((cr - arcRad) / 0.032)) * arcMask * 0.22 * uBeamOpen;
    float arcBreath = 0.84 + 0.16 * sin(uFlowPhase * 1.06 + nx * 2.4);
    vec3 crownCol = mix(vec3(1.00, 0.76, 0.84), vec3(1.00, 0.93, 0.80), 0.58) * (hairArc * 1.05 + arcHalo) * arcBreath;

    // Soft opening heartbeat warmth pulse (translucent atmospheric bloom, zero hard line)
    float beatBloom = exp(-ppSq((rCenter - uPulseR) / 0.12)) * uPulseStr * (1.0 - smoothstep(0.65, 1.05, rCenter));
    vec3 beatCol = vec3(1.00, 0.72, 0.82) * beatBloom * 0.34;

    vec3 stars = sanctuaryStars(p, uFlowPhase) * (1.0 - clamp(beamPower * 0.55, 0.0, 0.55));
    vec3 col = skyCol + stars + auraCol + beamCol + crownCol + beatCol;
    col = softShoulder(col) + (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    float alpha = clamp((0.94 + min(0.05, beamPower * 0.10)) * uAlpha, 0.0, 0.99);
    gl_FragColor = vec4(col, alpha);
  }
`,K=`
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
    vRim = pow(max(0.0001, clamp(1.0 - ndv, 0.0, 1.0)), 2.2);
    vBacklit = 0.56 + 0.44 * ndv; vTint = aTint;
    gl_Position = projectionMatrix * mvPos;
  }
`,Q=`
  precision highp float;
  uniform sampler2D uMap; uniform float uAlpha, uSurge;
  varying vec2 vUv; varying float vRim, vBacklit, vTint;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.025 || uAlpha < 0.008) discard;
    vec3 blush = mix(vec3(0.98, 0.54, 0.74), vec3(1.00, 0.78, 0.84), vTint);
    vec3 ivory = mix(vec3(1.00, 0.95, 0.96), vec3(1.00, 0.93, 0.84), vTint * 0.55);
    vec3 col = mix(blush, ivory, clamp(vBacklit * 0.55 + tex.r * 0.45, 0.0, 1.0));
    col += vec3(1.00, 0.90, 0.82) * vRim * (0.44 + uSurge * 0.30);
    gl_FragColor = vec4(col, clamp(tex.a * uAlpha * (0.82 + vRim * 0.14), 0.0, 0.92));
  }
`,$=`
  attribute float aSeed, aSize, aIsFg, aIsBokeh;
  uniform float uFlowPhase, uAlpha, uHalfW;
  varying float vAlpha, vIsBokeh, vTint;
  float ppSq(float x) { return x * x; }
  void main() {
    float cyc = fract(aSeed * 3.1 + uFlowPhase * (0.09 + fract(aSeed * 4.7) * 0.09));
    float side = fract(aSeed * 13.7) > 0.5 ? 1.0 : -1.0;
    vec3 p;
    if (aIsFg > 0.5) {
      p = vec3(side * (max(uHalfW + 0.18, 1.32) + fract(aSeed * 5.3) * 0.62) + sin(uFlowPhase * 0.80 + aSeed * 6.283) * 0.10, -2.9 + cyc * 5.8, 0.58 + fract(aSeed * 3.3) * 0.14);
    } else {
      p = vec3((fract(aSeed * 7.3) - 0.5) * 4.2 + sin(uFlowPhase * 0.70 + aSeed * 6.283) * 0.16, -2.8 + cyc * 5.6, -0.84 - fract(aSeed * 8.7) * 0.08);
    }
    // Gently brighten motes drifting through the upper-right -> lower-left Tyndall beam corridor
    float beamCoupling = 0.65 + 0.55 * exp(-ppSq((p.x * 0.88 - p.y * 0.34 - 0.22) / 1.15));
    float tw = 0.44 + 0.56 * pow(max(0.0001, 0.5 + 0.5 * sin(uFlowPhase * 3.0 + aSeed * 21.0)), 2.4);
    vIsBokeh = aIsBokeh; vTint = fract(aSeed * 11.9);
    vAlpha = sin(cyc * 3.14159) * tw * beamCoupling * uAlpha * (aIsBokeh > 0.5 ? 0.58 : 0.90);
    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp(aSize * (290.0 / max(-mvPos.z, 0.5)), 2.2, 28.0);
  }
`,J=`
  precision highp float; float ppSq(float x){return x*x;}
  varying float vAlpha, vIsBokeh, vTint;
  void main() {
    if (vAlpha < 0.008) discard;
    vec2 p = (gl_PointCoord - 0.5) * 2.0; float r = length(p); if (r > 1.0) discard;
    float bokeh = (1.0 - smoothstep(0.28, 1.0, r)) * 0.52 + exp(-ppSq((r - 0.68) / 0.16)) * 0.24;
    float starCross = exp(-abs(p.x) * 14.0) * exp(-abs(p.y) * 2.6) + exp(-abs(p.y) * 14.0) * exp(-abs(p.x) * 2.6);
    float shape = mix(clamp(starCross * 0.78 + exp(-r * 6.5) * 1.08, 0.0, 1.0), bokeh, vIsBokeh);
    vec3 col = mix(vec3(1.00, 0.66, 0.84), vec3(1.00, 0.92, 0.74), vTint);
    gl_FragColor = vec4(col, shape * vAlpha);
  }
`;function P(o,e,i,l,r,t){const c=e+l*.5,p=i+r*(t===3?.22:.12),f=i+r*(t===3?.8:.9),h=f-p,M=l*(t===1?.3:t===2?.44:t===3?.32:.4),d=l*(t===1?.24:t===2?.42:t===3?.3:.38),u=t===1?16:t===3?-8:0,v=o.createRadialGradient(c,p+h*.56,6,c,p+h*.46,Math.max(M,d)*1.25);v.addColorStop(0,"rgba(255,248,250,0.92)"),v.addColorStop(.5,"rgba(255,194,220,0.80)"),v.addColorStop(.86,"rgba(246,138,184,0.48)"),v.addColorStop(1,"rgba(246,138,184,0.0)"),o.fillStyle=v,o.beginPath(),o.moveTo(c,f),o.bezierCurveTo(c+M+u,f-h*.26,c+M*1.06+u,p+h*.14,c+M*.32+u*.5,p),t===0||t===2?(o.quadraticCurveTo(c+4,p+h*.1,c,p+h*.14),o.quadraticCurveTo(c-4,p+h*.1,c-d*.32+u*.5,p)):o.quadraticCurveTo(c+u*.4,p-h*.04,c-d*.26+u*.3,p+h*.04),o.bezierCurveTo(c-d*1.04+u*.3,p+h*.16,c-d,f-h*.26,c,f),o.closePath(),o.fill(),o.strokeStyle="rgba(255,255,255,0.28)",o.lineWidth=1.2;for(let a=-2;a<=2;a++)o.beginPath(),o.moveTo(c,f-h*.08),o.quadraticCurveTo(c+a*18+u*.4,p+h*.48,c+a*24+u*.5,p+h*.2),o.stroke()}function ee(){const i=document.createElement("canvas");i.width=256*2,i.height=256*2;const l=i.getContext("2d");l.clearRect(0,0,i.width,i.height),P(l,0,256,256,256,0),P(l,256,256,256,256,1),P(l,0,0,256,256,2),P(l,256,0,256,256,3);const r=new W(i);return r.minFilter=D,r.magFilter=X,r.needsUpdate=!0,r}function ae(){const o=new I(.24,.26,3,4),e=o.attributes.position;for(let i=0;i<e.count;i++){const l=e.getX(i),r=e.getY(i);e.setZ(i,-(l*l*1.6+r*r*.8))}return o.computeVertexNormals(),o}const te=[[1.04,1],[.84,1.18],[1.14,.96],[.88,.86]];class le{constructor(){m(this,"root",new U);m(this,"sanctuaryMesh");m(this,"sanctuaryMat");m(this,"petalMesh");m(this,"petalMat");m(this,"starMat");m(this,"petals",[]);m(this,"dummy",new V);m(this,"disposables",[]);m(this,"active",!1);m(this,"flowPhase",0);this.root.name="NamelessHeartVfx",this.root.visible=!1;const e=new I(1,1);this.sanctuaryMat=new C({vertexShader:Y,fragmentShader:Z,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uBeamOpen:{value:0},uPulseR:{value:0},uPulseStr:{value:0},uAnticipate:{value:0},uAspect:{value:.48}},transparent:!0,blending:O,depthWrite:!1,side:k}),this.sanctuaryMesh=new G(e,this.sanctuaryMat),this.sanctuaryMesh.position.set(0,0,-.94),this.sanctuaryMesh.renderOrder=-6,this.root.add(this.sanctuaryMesh);const i=ee(),l=ae(),r=new Float32Array(w),t=new Float32Array(w),c=new Float32Array(w);for(let a=0;a<w;a++){const g=(a+Math.floor(n(a*17.3)*4))%4,[x,F]=te[g];r[a]=g,t[a]=n(a*23.1)>.5?1:-1,c[a]=n(a*31.7);const y=a%2===0?-1:1;this.petals.push({x:0,baseX:y*1.56,side:y,y:0,z:-.84,vx:-.18,vy:-.34,scale:.62,ax:x*(.9+n(a*11.3)*.2),ay:F*(.9+n(a*15.9)*.2),phase:n(a*13.7)*Math.PI*2,delay:a/w*.36,tumble:.72+n(a*29.1)*.58,rollBias:-.62+n(a*41.3)*1.24,isFg:a>=Math.floor(w*.76)})}l.setAttribute("aVariant",new T(r,1)),l.setAttribute("aFlip",new T(t,1)),l.setAttribute("aTint",new T(c,1)),this.petalMat=new C({vertexShader:K,fragmentShader:Q,uniforms:{uMap:{value:i},uAlpha:{value:0},uSurge:{value:0}},transparent:!0,blending:O,depthWrite:!1,side:k}),this.petalMesh=new H(l,this.petalMat,w),this.petalMesh.frustumCulled=!1,this.petalMesh.renderOrder=2,this.root.add(this.petalMesh);const p=new Float32Array(b*3),f=new Float32Array(b),h=new Float32Array(b),M=new Float32Array(b),d=new Float32Array(b);for(let a=0;a<b;a++){f[a]=n(a*15.3+1.1);const g=a>=Math.floor(b*.78),x=n(a*19.7+2.3)>.68;h[a]=x?g?.26+n(a*6.1)*.16:.15+n(a*6.1)*.12:g?.12+n(a*6.1)*.08:.075+n(a*6.1)*.09,M[a]=g?1:0,d[a]=x?1:0}const u=new L;u.setAttribute("position",new S(p,3)),u.setAttribute("aSeed",new S(f,1)),u.setAttribute("aSize",new S(h,1)),u.setAttribute("aIsFg",new S(M,1)),u.setAttribute("aIsBokeh",new S(d,1)),this.starMat=new C({vertexShader:$,fragmentShader:J,uniforms:{uFlowPhase:{value:0},uAlpha:{value:0},uHalfW:{value:1.38}},transparent:!0,blending:q,depthWrite:!1});const v=new N(u,this.starMat);v.frustumCulled=!1,v.renderOrder=4,this.root.add(v),this.disposables.push(e,this.sanctuaryMat,i,l,this.petalMat,u,this.starMat),this.resetSubLayers()}resetSubLayers(){this.flowPhase=0,this.sanctuaryMat.uniforms.uFlowPhase.value=0,this.sanctuaryMat.uniforms.uAlpha.value=0,this.sanctuaryMat.uniforms.uBeamOpen.value=0,this.sanctuaryMat.uniforms.uPulseR.value=0,this.sanctuaryMat.uniforms.uPulseStr.value=0,this.sanctuaryMat.uniforms.uAnticipate.value=0,this.petalMat.uniforms.uAlpha.value=0,this.petalMat.uniforms.uSurge.value=0,this.starMat.uniforms.uFlowPhase.value=0,this.starMat.uniforms.uAlpha.value=0,this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix();for(let e=0;e<w;e++)this.petalMesh.setMatrixAt(e,this.dummy.matrix);this.petalMesh.instanceMatrix.needsUpdate=!0}trigger(e,i,l){this.resetSubLayers(),this.active=!0,this.root.visible=!0;for(let r=0;r<w;r++){const t=this.petals[r];t.baseX=t.side*(1.42+n(r*5.3+l)*.62),t.x=t.isFg?t.baseX:(n(r*5.9+l)-.5)*4.4,t.y=-3+n(r*3.7+l)*6,t.z=t.isFg?.58+n(r*8.3)*.12:-.84-n(r*7.1)*.06,t.vx=-(.12+n(r*4.7)*.16),t.vy=-(.24+n(r*11.3)*.28),t.scale=t.isFg?.62+n(r*17.3)*.36:.48+n(r*17.3)*.46}}update(e){if(!this.active)return;const i=Math.max(e.breathFloor,.44)*e.breathBlend,l=Math.max(e.burstEnvelope,i*1.15);if(l<.004&&e.age>.25){this.root.visible=!1;return}this.root.visible=!0;const r=Math.max(2.4,e.visHalfW*2.48),t=Math.max(4.4,e.visHalfH*2.48),c=r/Math.max(.01,t);this.sanctuaryMesh.scale.set(r,t,1);const p=Math.min(2.15,e.visHalfW),f=A.clamp(l/.22,0,1),h=Math.max(0,1-Math.min(e.age/.95,1));this.flowPhase+=Math.min(e.dt,.05)*(.72+h*.68);const M=Math.sin(A.clamp(e.age/.08,0,1)*Math.PI),d=A.clamp((e.age-.05)/.56,0,1),u=1-Math.pow(1-d,3.6),v=A.clamp((e.age-.04)/.72,0,1),a=.08+(1-Math.pow(1-v,2.6))*.96,g=v>0&&v<1?Math.sin(v*Math.PI):0;this.sanctuaryMat.uniforms.uFlowPhase.value=this.flowPhase,this.sanctuaryMat.uniforms.uAlpha.value=f*.98,this.sanctuaryMat.uniforms.uBeamOpen.value=u,this.sanctuaryMat.uniforms.uPulseR.value=a,this.sanctuaryMat.uniforms.uPulseStr.value=g,this.sanctuaryMat.uniforms.uAnticipate.value=M,this.sanctuaryMat.uniforms.uAspect.value=c;const x=A.lerp(.95,.6,e.breathBlend),F=e.cardAspect==="standard_tcg"?1.44:1.28;this.petalMat.uniforms.uAlpha.value=f*.94,this.petalMat.uniforms.uSurge.value=h;for(let y=0;y<w;y++){const s=this.petals[y],B=e.age-s.delay;if(B<=0){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.petalMesh.setMatrixAt(y,this.dummy.matrix);continue}const _=A.clamp(B/.3,0,1);s.y+=s.vy*x*e.dt,s.isFg?s.x=s.side*Math.max(F+.14,Math.abs(s.baseX))+Math.sin(this.flowPhase*.9+s.phase)*.14:(s.x+=(s.vx+Math.sin(this.flowPhase*.86+s.phase)*.18)*x*e.dt,s.x<-2.75&&(s.x=2.65)),s.y<-3.45&&(s.y=3.55,s.isFg||(s.x=(n(y*6.7+e.elapsed)-.5)*4.4));const R=s.scale*_;this.dummy.position.set(s.x,s.y,s.z),this.dummy.rotation.set(Math.sin(this.flowPhase*1.15*s.tumble+s.phase)*.52,Math.cos(this.flowPhase*.95*s.tumble+s.phase)*.6,s.rollBias+Math.sin(this.flowPhase*.88*s.tumble+s.phase)*.38),this.dummy.scale.set(R*s.ax,R*s.ay,1),this.dummy.updateMatrix(),this.petalMesh.setMatrixAt(y,this.dummy.matrix)}this.petalMesh.instanceMatrix.needsUpdate=!0,this.starMat.uniforms.uFlowPhase.value=this.flowPhase,this.starMat.uniforms.uAlpha.value=Math.max(e.burstEnvelope*.94,f*.88),this.starMat.uniforms.uHalfW.value=p}clear(e){this.active=!1,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){for(const e of this.disposables)e.dispose()}}export{le as NamelessHeartVfx};
