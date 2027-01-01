var I=Object.defineProperty;var N=(T,e,i)=>e in T?I(T,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):T[e]=i;var n=(T,e,i)=>N(T,typeof e!="symbol"?e+"":e,i);import{j,d as _,D as z,ay as G,V as K,M as L,P as Q,B as V,J as D,aR as X,aa as J,c as H}from"./three-BEmFrNu2.js";import{dH as l}from"./index-CFIlgG70.js";import"./BgmPlayer-B3KQUpjw.js";const Y="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Z=`
  precision highp float;
  uniform float uTime, uAlpha, uAspect, uFlash, uQuiet, uOverload;
  uniform vec2 uCell;
  varying vec2 vUv;

  const mat2 ROT = mat2(0.80, 0.60, -0.60, 0.80);
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.53); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.52;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = ROT * p * 2.04 + vec2(1.7, -1.3); a *= 0.5; }
    return v;
  }

  void main() {
    float qEdge = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x))
      * smoothstep(0.0, 0.08, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
    if (qEdge < 0.005) discard;

    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.72, 2.72);
    float r = length(p * vec2(1.08, 0.84));
    vec2 dir = p / max(r, 0.03);

    // Top-down boiling thunderhead clouds cascading downward (vertical storm spatial depth!)
    float cloud1 = fbm(vec2(p.x * 1.9 + uTime * 0.24, p.y * 1.5 - uTime * 0.18));
    float cloud2 = fbm(vec2(p.x * 3.4 - uTime * 0.34, p.y * 2.8 + uTime * 0.20) + cloud1 * 0.90);
    float topBias = smoothstep(-0.85, 1.25, p.y);
    float stormBody = smoothstep(0.24, 0.82, cloud1 * 0.56 + cloud2 * 0.44) * (0.45 + 0.65 * topBias);

    // Intracloud sheet-lightning pockets pulsing inside the upper storm deck
    float pulseA = pow(max(0.0001, sin(uTime * 5.2 + cloud1 * 6.0) * 0.5 + 0.5), 5.0);
    float sheetGlow = smoothstep(0.48, 0.86, cloud2) * (0.24 + pulseA * 0.56 + uFlash * 1.15) * (0.42 + 0.68 * topBias);

    // Asymmetric Vertical High-Voltage Ionization Pillars descending along outer flanks (strongest on T4 Overload!)
    float flankMask = smoothstep(0.32, 0.72, abs(p.x)) * (1.0 - smoothstep(0.92, 1.18, abs(p.x)));
    float pillarNoise = fbm(vec2(p.x * 5.2 + uTime * 0.9, p.y * 2.2 - uTime * 2.4) + cloud2 * 0.8);
    float ionPillars = pow(max(0.0001, 1.0 - abs(pillarNoise * 2.0 - 1.0)), 3.6) * flankMask * (0.35 + 0.65 * topBias) * uOverload * (0.65 + uFlash * 0.95);

    // Jagged downward discharge veins during strike flash
    float rays = pow(max(0.0001, smoothstep(0.54, 0.88, fbm(dir * 13.5 - vec2(uTime * 2.2, -uTime * 1.7)))), 2.3)
      * smoothstep(0.22, 0.62, r) * (1.0 - smoothstep(0.82, 1.40, r)) * (0.18 + uFlash * (0.85 + uOverload * 0.45));

    // Light rolls inside the cloud. Only the small pocket around the
    // leader couples to the flash. Reuse cloud noise already evaluated.
    vec2 q = (vUv-0.5)*2.48;
    float ceiling=smoothstep(.22,.86,q.y+.32*(cloud2-.5));
    float crest=cloud1*.34+cloud2*.50+pillarNoise*.16;
    float fold=smoothstep(.32,.70,crest);
    float filament=exp(-abs(crest-.54)*13.);
    float wave=sin(3.8*q.x-uTime*1.13+1.9*cloud1);
    float distant=pow(max(.001,.5+.5*wave),5.)*(.42+.58*pulseA);
    float dx=(q.x-uCell.x)*1.68;
    float cell=exp(-dx*dx-13.*(q.y-.80)*(q.y-.80))*uCell.y;
    float glow=uQuiet*ceiling*(.125*fold+.19*filament*distant+.14*sheetGlow)
      +cell*(.28+.29*filament+.23*fold);
    float alpha = clamp(glow+(stormBody * 0.42 + sheetGlow * 0.64 + ionPillars * 0.92 + rays * 0.58) * qEdge * uAlpha, 0.0, 0.96);
    if (alpha < 0.006) discard;

    vec3 deepCobalt = vec3(0.09, 0.22, 0.66);
    vec3 elecCyan = vec3(0.30, 0.80, 1.0);
    vec3 voltGold = vec3(1.0, 0.90, 0.38);
    vec3 hotWhite = vec3(0.96, 0.99, 1.0);
    vec3 col = mix(deepCobalt, elecCyan, clamp(cloud2 * 0.76 + ionPillars * 0.88, 0.0, 1.0));
    col = mix(col, voltGold, clamp((ionPillars * 0.62 + rays * 0.72) * (0.55 + uOverload * 0.42), 0.0, 1.0));
    col = mix(col, hotWhite, clamp(sheetGlow * 0.76 + uFlash * 0.52 + ionPillars * 0.36, 0.0, 1.0));
    col=mix(col,vec3(.64,.83,1.),clamp(.32*uQuiet*ceiling+cell*.89,0.,1.));
    gl_FragColor = vec4(col, alpha);
  }
`,B=260,U=88,$=`
  attribute float aArrival; attribute float aBrightness;
  varying vec2 vUv; varying float vArrival; varying float vBrightness;
  void main() { vUv = uv; vArrival = aArrival; vBrightness = aBrightness; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,ee=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uLeader, uAfterglow, uReturnFlare, uTime;
  varying vec2 vUv; varying float vArrival; varying float vBrightness;

  float hash1(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
  float noise1(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash1(i), hash1(i + 1.0), f); }

  void main() {
    float reached = smoothstep(vArrival - 0.04, vArrival + 0.02, uLeader);
    if (reached < 0.01) discard;
    float flow = vArrival * 26.0 - uTime * 34.0;
    float crackle = (noise1(flow) - 0.5) * 0.16 + (noise1(flow * 2.7 + 5.3) - 0.5) * 0.09;
    float dSigned = (vUv.y - 0.5) * 2.0 + crackle;
    float d = abs(dSigned);
    float plasmaEtch = 0.72 + 0.48 * noise1(flow * 1.9 + d * 8.0);
    float fineCore = exp(-ppSq(d / (0.11 + 0.04 * noise1(flow * 3.1))));
    float plasmaSheath = exp(-ppSq(d / 0.30)) * plasmaEtch;
    float ionHalo = pow(max(0.0001, 1.0 - min(d, 1.0)), 2.5) * (0.68 + 0.32 * noise1(flow * 1.3));
    float energy = vBrightness * uAfterglow * (1.0 + uReturnFlare * 1.15);

    vec3 outerCol = mix(vec3(0.46, 0.34, 1.0), vec3(1.0, 0.88, 0.36), smoothstep(-0.35, 0.35, dSigned));
    vec3 col = outerCol * ionHalo * 0.80 + vec3(0.24, 0.78, 1.0) * plasmaSheath * 1.38 + vec3(1.0, 0.99, 0.97) * fineCore * 3.0;
    float alpha = clamp((ionHalo * 0.54 + plasmaSheath * 0.84 + fineCore) * reached * energy, 0.0, 1.0);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col * energy, alpha);
  }
`,te=`
  attribute float aSeed, aSize;
  uniform float uTime, uAlpha, uHalfW, uDensityCap, uAllowFg;
  varying float vAlpha, vHue;

  void main() {
    float tierKeep = step(aSeed, uDensityCap);
    float isFg = step(0.76, fract(aSeed * 9.7));
    float fgKeep = isFg > 0.5 ? uAllowFg : 1.0;
    float speed = 0.34 + fract(aSeed * 7.3) * 0.28;
    float cyc = fract(aSeed + uTime * speed);
    float stepT = floor(uTime * 15.0 + aSeed * 19.0);
    float jitter = sin(stepT * 12.9898 + aSeed * 78.233) * 0.16;

    vec3 pos;
    if (isFg > 0.5) {
      float side = step(0.5, fract(aSeed * 5.3)) > 0.5 ? 1.0 : -1.0;
      float x = side * (0.85 + fract(aSeed * 6.7) * 0.14) * uHalfW + jitter * 0.45;
      float y = (fract(aSeed * 11.9 + cyc * 0.45) - 0.5) * 4.5 + jitter * 0.65;
      pos = vec3(x, y, 0.58);
    } else {
      // Cascading storm-drift vertical sparks instead of a flat ring around the card!
      float side = step(0.5, fract(aSeed * 6.1)) > 0.5 ? 1.0 : -1.0;
      float x = side * (0.28 + fract(aSeed * 8.3) * 0.72) * uHalfW + jitter * 0.6;
      float y = 2.65 - cyc * 5.30 + jitter * 0.4;
      pos = vec3(x, y, -0.83 - fract(aSeed * 5.7) * 0.12);
    }

    float flicker = 0.52 + 0.48 * step(0.26, fract(sin(stepT * 43.1 + aSeed * 91.7) * 43758.5));
    vAlpha = smoothstep(0.0, 0.14, cyc) * (1.0 - smoothstep(0.68, 1.0, cyc)) * flicker * uAlpha * tierKeep * fgKeep;
    vHue = fract(aSeed * 13.7);
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = clamp(aSize * ((isFg > 0.5 ? 275.0 : 230.0) / max(1.0, -mv.z)), 3.0, 17.5);
    gl_Position = projectionMatrix * mv;
  }
`,se=`
  precision highp float; varying float vAlpha, vHue;
  void main() {
    if (vAlpha < 0.01) discard;
    vec2 p = gl_PointCoord - 0.5; float d = length(p); if (d > 0.5) discard;
    float core = exp(-d * d * 28.0);
    float crossSpark = exp(-abs(p.x) * 18.0) * exp(-abs(p.y) * 4.5) + exp(-abs(p.y) * 18.0) * exp(-abs(p.x) * 4.5);
    float alpha = clamp((core + crossSpark * 0.50) * vAlpha, 0.0, 1.0); if (alpha < 0.01) discard;
    vec3 tint = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.90, 0.44), step(0.42, vHue));
    gl_FragColor = vec4(mix(tint, vec3(1.0), core), alpha);
  }
`,O=[{a:{x:-1.12,y:3.15},b:{x:-1.58,y:-2.35},z:-.85},{a:{x:1.12,y:3.15},b:{x:1.58,y:-2.35},z:-.85},{a:{x:-1.35,y:3.15},b:{x:1.5,y:-2.15},z:-.88},{a:{x:1.35,y:3.15},b:{x:-1.5,y:-2.15},z:-.88},{a:{x:.42,y:3.15},b:{x:1.46,y:.25},z:-.85},{a:{x:-.42,y:3.15},b:{x:-1.46,y:.25},z:-.85}];function F(T,e,i,a,v){let g=[T,e],p=a,y=v;for(let m=0;m<i;m++){const h=[g[0]];for(let s=0;s<g.length-1;s++){const t=g[s],o=g[s+1],r=o.x-t.x,u=o.y-t.y,f=Math.max(.001,Math.hypot(r,u)),c=-u/f,A=r/f;y+=1.37;const x=.36+l(y)*.28,d=(l(y*2.13)-.5)*2*f*p*(m===0?.62:1);h.push({x:t.x+r*x+c*d,y:t.y+u*x+A*d}),h.push(o)}g=h,p*=.58}return g}class le{constructor(){n(this,"root",new j);n(this,"dischargeAge",99);n(this,"strikeOriginX",0);n(this,"cloudFlash",0);n(this,"stormMat");n(this,"stormMesh");n(this,"boltMat");n(this,"boltMesh");n(this,"sparkMat");n(this,"sparks");n(this,"posArr");n(this,"uvArr");n(this,"arrArr");n(this,"brightArr");n(this,"active",!1);n(this,"dischargeDuration",.56);n(this,"nextDischargeTimer",99);n(this,"nextEdgeArcTimer",.45);n(this,"dischargeCount",0);n(this,"lastCorridor",-1);n(this,"isEdgeArcOnly",!1);n(this,"nextCell",0);n(this,"currentCell",0);n(this,"waiting",!1);n(this,"openingSeed");this.stormMat=new _({vertexShader:Y,fragmentShader:Z,uniforms:{uTime:{value:0},uAlpha:{value:0},uAspect:{value:.46},uFlash:{value:0},uQuiet:{value:0},uCell:{value:new K},uOverload:{value:0}},transparent:!0,blending:G,depthWrite:!1,side:z}),this.stormMat.forceSinglePass=!0,this.stormMesh=new L(new Q(1,1),this.stormMat),this.stormMesh.position.z=-.94;const e=B*4;this.posArr=new Float32Array(e*3),this.uvArr=new Float32Array(e*2),this.arrArr=new Float32Array(e),this.brightArr=new Float32Array(e);const i=new Uint16Array(B*6);for(let h=0;h<B;h++){const s=h*4,t=h*6;i[t]=s,i[t+1]=s+1,i[t+2]=s+2,i[t+3]=s+1,i[t+4]=s+3,i[t+5]=s+2}const a=new V,v=[["position",this.posArr,3],["uv",this.uvArr,2],["aArrival",this.arrArr,1],["aBrightness",this.brightArr,1]];for(const[h,s,t]of v){const o=new D(s,t);o.setUsage(X),a.setAttribute(h,o)}a.setIndex(new D(i,1)),a.setDrawRange(0,0),this.boltMat=new _({vertexShader:$,fragmentShader:ee,uniforms:{uLeader:{value:0},uAfterglow:{value:0},uReturnFlare:{value:0},uTime:{value:0}},transparent:!0,blending:G,depthWrite:!1,side:z}),this.boltMat.forceSinglePass=!0,this.boltMesh=new L(a,this.boltMat),this.boltMesh.frustumCulled=!1;const g=new Float32Array(U*3),p=new Float32Array(U),y=new Float32Array(U);for(let h=0;h<U;h++)p[h]=l(h*19.3+2.1),y[h]=.08+l(h*8.9+1.7)*.14;const m=new V;m.setAttribute("position",new D(g,3)),m.setAttribute("aSeed",new D(p,1)),m.setAttribute("aSize",new D(y,1)),this.sparkMat=new _({vertexShader:te,fragmentShader:se,uniforms:{uTime:{value:0},uAlpha:{value:0},uHalfW:{value:1.45},uDensityCap:{value:1},uAllowFg:{value:0}},transparent:!0,blending:G,depthWrite:!1}),this.sparks=new J(m,this.sparkMat),this.root.add(this.stormMesh,this.boltMesh,this.sparks),this.root.visible=!1}resetSubLayers(){this.stormMat.uniforms.uAlpha.value=0,this.stormMat.uniforms.uFlash.value=0,this.boltMat.uniforms.uAfterglow.value=0,this.sparkMat.uniforms.uAlpha.value=0,this.boltMesh.geometry.setDrawRange(0,0),this.cloudFlash=0}pickCorridor(e){let i=Math.floor(l(e*3.7)*O.length);return i===this.lastCorridor&&(i=(i+1)%O.length),this.lastCorridor=i,O[i]}fireDischarge(e,i,a,v=!1,g=!1,p){let y=0;const m=(s,t,o,r,u,f)=>{for(let c=0;c<s.length-1;c++){if(y>=B)return;const A=s[c],x=s[c+1],d=x.x-A.x,M=x.y-A.y,b=Math.max(.001,Math.hypot(d,M)),w=-M/b,C=d/b,S=c/(s.length-1),k=(c+1)/(s.length-1),R=o*(1-S*.42),P=o*(1-k*.42),q=u+S*f,W=u+k*f,E=y*4;this.posArr.set([A.x-w*R,A.y-C*R,t,A.x+w*R,A.y+C*R,t,x.x-w*P,x.y-C*P,t,x.x+w*P,x.y+C*P,t],E*3),this.uvArr.set([S,0,S,1,k,0,k,1],E*2),this.arrArr.set([q,q,W,W],E),this.brightArr.set([r,r,r,r],E),y++}};if(this.isEdgeArcOnly=v,!v){const s=g?2:1;for(let t=0;t<s;t++){const o=e+t*17.9,r=this.pickCorridor(o),u={x:r.a.x+(l(o*4.1)-.5)*.36,y:r.a.y},f=a?{x:H.lerp(r.a.x,r.b.x,.68),y:H.lerp(r.a.y,r.b.y,.68)}:{x:r.b.x+(l(o*5.7)-.5)*.42,y:r.b.y+(l(o*6.3)-.5)*.34};if(p){const d=Math.sign(this.currentCell);u.x=this.currentCell*p.visHalfW,u.y=p.visHalfH*1.03,f.x=p.visHalfW*d*(.83+.1*l(e)),f.y=p.visHalfH*(a?.24:-.66)}t===0&&(this.strikeOriginX=u.x);let c;if(p){const d=Math.sign(this.currentCell)*p.visHalfW,M=p.visHalfH,b=p.cardAspect==="slim_tarot",w={x:d*((b?.72:.82)+.09*l(e*8.7)),y:M*(.63+.12*l(e*.81))},C={x:d*(b?.69:.81),y:M*(a?.46:.19)};c=F(u,w,3,.31,o*7.1),c.push(...F(w,C,3,.21,o*2.4).slice(1),...F(C,f,3,.13,o*9.4).slice(1))}else c=F(u,f,4,.26,o*7.1);const A=i>=4?.09:a?.056:.076;m(c,r.z,A,t===0?1:.88,t*.07,.62);const x=i>=4?4:a?2:3;for(let d=0;d<x;d++){const M=Math.floor(c.length*((p?.13:.2)+d/x*.58)),b=c[Math.min(c.length-2,M)],w=c[Math.min(c.length-1,M+1)],C=Math.atan2(w.y-b.y,w.x-b.x)+(d%2===0?1:-1)*(.4+l(o*11.3+d*5.7)*.45),S=(a?.54:i>=4?1.08:.88)*(.55+l(o*13.1+d*3.9)*.45),k=F(b,{x:b.x+Math.cos(C)*S,y:b.y+Math.sin(C)*S},3,.3,o*17.3+d*19.1);m(k,r.z-.02,A*.46,.72,t*.07+M/(c.length-1)*.62,.24)}}}if(i>=3){const s=v?i>=4?3:1:i>=4?3:2;for(let t=0;t<s;t++)if(i>=4&&t===s-1){const r=l(e*7.9)>.5?1:-1,u=l(e*11.1)>.5?1:-1,f=F({x:r*1.4,y:u*1.92},{x:r*1.56,y:u*1.24},4,.34,e*31.7);m(f,.58,.022,.94,.05,.2)}else{const r=Math.floor(l(e*8.3+t*13.7)*4),u=.64+l(e*14.1+t*5.3)*.58,f=(l(e*19.7+t*3.1)-.5)*1.02,c=r<2,A=r===0?-1.16:1.16,x=r===2?1.6:-1.44,d=c?{x:A,y:f-u*.5+.08}:{x:f*.7-u*.45,y:x},M=c?{x:A,y:f+u*.5+.08}:{x:f*.7+u*.45,y:x};m(F(d,M,4,.34,e*23.1+t*11.7),-.83,.024,v?.94:.84,v?0:.12,.22)}}const h=this.boltMesh.geometry;h.attributes.position.needsUpdate=!0,h.attributes.uv.needsUpdate=!0,h.attributes.aArrival.needsUpdate=!0,h.attributes.aBrightness.needsUpdate=!0,h.setDrawRange(0,y*6),this.dischargeAge=0,this.dischargeDuration=v?.24:a?.42:i>=4?.66:.56}trigger(e,i,a){this.resetSubLayers(),this.active=e>=2,this.root.visible=this.active,this.active&&(this.dischargeCount=1,this.waiting=!1,this.currentCell=this.nextCell=0,this.stormMat.uniforms.uCell.value.set(0,0),this.stormMat.uniforms.uQuiet.value=0,this.openingSeed=e<4?a*13.7+1.1:void 0,this.dischargeAge=0,e>=4&&this.fireDischarge(a*13.7+1.1,e,!1,!1,!0),this.nextDischargeTimer=e>=4?.56:e>=3?.82:99,this.nextEdgeArcTimer=e>=4?.34:e>=3?.62:99)}update(e){if(!this.active)return;const i=Math.max(e.burstEnvelope,e.breathFloor*e.breathBlend);if(i<.004&&e.age>.25&&this.dischargeAge>=this.dischargeDuration){this.active=!1,this.root.visible=!1,this.cloudFlash=0;return}const a=e.level===4,v=e.level===3;if(this.openingSeed!==void 0){const s=this.openingSeed;this.currentCell=(l(s)<.5?-1:1)*(.18+.26*l(s*4)),this.fireDischarge(s,e.level,!v,!1,!1,e.profile?e:void 0),this.currentCell=0,this.openingSeed=void 0}const g=e.profile?e.breathBlend:0;if(!this.waiting&&g>=.45&&(this.waiting=!0,this.nextDischargeTimer=1.47+l(e.elapsed)*1.28,this.nextCell=(l(e.elapsed*19)<.5?-1:1)*.34),this.dischargeAge+=e.dt,e.level>=3)if(this.nextDischargeTimer-=e.dt,this.nextEdgeArcTimer-=e.dt,this.nextDischargeTimer<=0&&this.waiting){const s=e.elapsed*19.3+ ++this.dischargeCount*7.1;this.currentCell=this.nextCell;const t=this.dischargeCount%3===1;this.fireDischarge(s,e.level,t,!1,!1,e),this.nextDischargeTimer=(a?2.84:3.65)+l(s*3.57)*2.14,this.nextCell=-Math.sign(this.currentCell)*(.14+.43*l(s*1.9)),this.nextEdgeArcTimer=1.1+l(s*7.2)}else if(this.nextDischargeTimer<=0){this.dischargeCount++;const s=a?this.dischargeCount<=3||this.dischargeCount%2===0:this.dischargeCount===2;this.fireDischarge(e.elapsed*19.3+this.dischargeCount*7.1,e.level,!s,!1,a&&this.dischargeCount===2),this.nextDischargeTimer=a?s?1.18:1.42:s?1.65:1.95+l(e.elapsed)*.55,this.nextEdgeArcTimer=a?.34:.68}else this.nextEdgeArcTimer<=0&&(!this.waiting||this.nextDischargeTimer>.55)&&this.dischargeAge>=this.dischargeDuration&&(this.fireDischarge(e.elapsed*29.7+this.dischargeCount*3.3,e.level,!0,!0,!1),this.nextEdgeArcTimer=(a?.34:.68)+g*(a?1.05:1.46)+l(e.elapsed*5.3)*.28);if(this.dischargeAge<this.dischargeDuration){const s=H.clamp(this.dischargeAge/.068,0,1);let t=0,o=1;if(this.dischargeAge>=.068){const r=this.dischargeAge-.068;t=Math.exp(-r*15)*(a?1.28:v?.96:.72);const u=H.clamp((r-.04)/Math.max(.04,this.dischargeDuration-.11),0,1),f=e.profile?.91+.09*Math.cos(r*54):Math.sin(this.dischargeAge*105)>-.35?1:.18;o=Math.pow(1-u,2.2)*f}if(t*=1-.86*g,o*=1-(this.isEdgeArcOnly?.55:.18)*g,this.boltMat.uniforms.uLeader.value=s,this.boltMat.uniforms.uTime.value=e.elapsed,this.boltMat.uniforms.uReturnFlare.value=t,this.boltMat.uniforms.uAfterglow.value=o,this.cloudFlash=this.isEdgeArcOnly?o*(a?.28:.16):Math.min(1,o*(a?.88:.7)+t*.72),e.profile){const r=this.dischargeCount<=2?.63:.32;this.cloudFlash*=r*(1-.93*g)}}else this.boltMat.uniforms.uAfterglow.value=0,this.cloudFlash=0;const p=Math.max(2.4,e.visHalfW*2.48),y=Math.max(4.4,e.visHalfH*2.48);this.stormMesh.scale.set(p,y,1),this.stormMat.uniforms.uAspect.value=p/y,this.stormMat.uniforms.uTime.value=e.elapsed,this.stormMat.uniforms.uAlpha.value=Math.min(1,i*(a?1.02:v?.78:.54)),this.stormMat.uniforms.uFlash.value=this.cloudFlash;const m=this.waiting?1-H.smoothstep(this.nextDischargeTimer,.015,.58):0,h=this.currentCell&&!this.isEdgeArcOnly?Math.exp(-this.dischargeAge*4.6):0;this.stormMat.uniforms.uCell.value.set(m>0?this.nextCell:this.currentCell,(a?1:.82)*(m*.43+h*.88)),this.stormMat.uniforms.uQuiet.value=g*(a?1:.78),this.stormMat.uniforms.uOverload.value=a?1.25:v?.48:0,this.sparkMat.uniforms.uTime.value=e.elapsed,this.sparkMat.uniforms.uAlpha.value=Math.min(1,i*(a?1.08:v?.84:.62)),this.sparkMat.uniforms.uHalfW.value=Math.min(2.15,e.visHalfW),this.sparkMat.uniforms.uDensityCap.value=a?1:v?.68:.36,this.sparkMat.uniforms.uAllowFg.value=a?1:0}clear(e){this.active=!1,this.dischargeAge=99,this.cloudFlash=0,e&&(this.resetSubLayers(),this.root.visible=!1)}dispose(){this.stormMesh.geometry.dispose(),this.stormMat.dispose(),this.boltMesh.geometry.dispose(),this.boltMat.dispose(),this.sparks.geometry.dispose(),this.sparkMat.dispose()}}export{le as LightningTreeVfx};
