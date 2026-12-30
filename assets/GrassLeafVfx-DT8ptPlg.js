var S=Object.defineProperty;var U=(p,e,s)=>e in p?S(p,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):p[e]=s;var n=(p,e,s)=>U(p,typeof e!="symbol"?e+"":e,s);import{j as z,E as O,d as C,D as g,ay as A,M as T,P as w,aP as B,I as F,a as E,C as b,c}from"./three-Dt-ddIHR.js";import{dH as o}from"./index-CmYpL1P1.js";import{c as I}from"./VfxTextures-CjdRMiNA.js";import"./BgmPlayer-B3KQUpjw.js";const _=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,N=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime;
  uniform float uOpacity;
  uniform float uSurge;
  uniform float uAspect;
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
    vec2 p = (vUv - 0.5) * vec2(2.0 * uAspect, 2.0);
    float nx = p.x / max(0.25, uAspect);
    float r = length(vec2(nx * 0.95, (p.y - 0.10) * 0.82));

    // Pure Cartesian botanical canopy glow + dappled sunlit shafts (ZERO atan seam)
    float flankFrame = smoothstep(0.26, 0.92, abs(nx)) * 0.72 + smoothstep(0.32, 0.95, abs(p.y)) * 0.42;
    float foliage = noise(vec2(nx * 2.8, p.y * 2.4 - uTime * 0.14)) * 0.65 + noise(vec2(nx * 5.6, p.y * 4.8 + uTime * 0.18)) * 0.35;
    float halo = exp(-ppSq(abs(r - 0.74) * 5.2)) * (0.45 + 0.55 * foliage) * 0.58;

    float slant = (nx * 0.72 + p.y * 0.48) * 5.4;
    float shaft = pow(max(0.0001, sin(slant + uTime * 0.36 + foliage * 1.6) * 0.5 + 0.5), 2.8);
    float upperFade = smoothstep(-0.85, 0.95, p.y) * (1.0 - smoothstep(0.24, 1.38, r));

    float edgeFade = smoothstep(0.0, 0.08, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x))
                   * smoothstep(0.0, 0.07, vUv.y) * (1.0 - smoothstep(0.93, 1.0, vUv.y));

    float intensity = (halo * (0.52 + uSurge * 0.32) + shaft * upperFade * 0.52 + foliage * flankFrame * 0.28) * edgeFade;
    float alpha = clamp(intensity * uOpacity, 0.0, 0.62);
    if (alpha < 0.008) discard;

    vec3 emerald = vec3(0.10, 0.54, 0.28);
    vec3 sunlitGold = vec3(0.76, 0.86, 0.40);
    vec3 col = mix(emerald, sunlitGold, clamp(shaft * 0.64 + halo * 0.28, 0.0, 1.0));
    col = col / (1.0 + max(col.r, max(col.g, col.b)) * 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`,L=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vInstColor;
  void main() {
    vUv = uv;
    vInstColor = instanceColor;
    vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,V=`
  precision highp float;
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vInstColor;

  void main() {
    vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
    float envWidth = sin(clamp(p.y, 0.0, 1.0) * 3.14159) * (1.0 - 0.18 * p.y);
    float edgeDist = envWidth - abs(p.x);
    if (edgeDist < 0.0) discard;

    float midrib = exp(-abs(p.x) * 28.0);
    float lateral = pow(max(0.0001, sin((p.y * 14.0 - abs(p.x) * 6.5) * 3.14159) * 0.5 + 0.5), 10.0)
                  * smoothstep(0.05, 0.25, abs(p.x)) * (1.0 - smoothstep(0.15, 0.92, p.y));

    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewPos);
    float sss = pow(max(0.0001, 1.0 - abs(dot(n, v))), 1.6);
    float topLit = clamp(dot(n, normalize(vec3(0.4, 0.8, 0.45))) * 0.5 + 0.5, 0.0, 1.0);

    vec3 col = mix(vInstColor * vec3(0.45, 0.68, 0.48), vInstColor * vec3(1.08, 1.12, 0.82), clamp(topLit * 0.65 + sss * 0.55, 0.0, 1.0));
    col = mix(col, vec3(0.84, 0.98, 0.62), clamp(midrib * 0.55 + lateral * 0.35, 0.0, 1.0));

    float alpha = clamp(smoothstep(0.0, 0.14, edgeDist) * uOpacity, 0.0, 0.94);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,d=40,M=34;function G(){const p=new w(.18,.36,2,5),e=p.attributes.position;for(let s=0;s<e.count;s++){const r=e.getX(s),i=e.getY(s)/.18;e.setZ(s,(1-i*i)*.055-Math.abs(r)*.14)}return p.computeVertexNormals(),p}class K{constructor(){n(this,"root",new z);n(this,"canopyMesh");n(this,"canopyMat");n(this,"leafMesh");n(this,"leafMat");n(this,"pollenMesh");n(this,"pollenMat");n(this,"pollenTex");n(this,"leaves",[]);n(this,"pollens",[]);n(this,"dummy",new O);n(this,"active",!1);this.canopyMat=new C({vertexShader:_,fragmentShader:N,uniforms:{uTime:{value:0},uOpacity:{value:0},uSurge:{value:0},uAspect:{value:.46}},transparent:!0,blending:A,depthWrite:!1,side:g}),this.canopyMesh=new T(new w(1,1),this.canopyMat),this.canopyMesh.position.set(0,0,-1.12),this.canopyMesh.frustumCulled=!1,this.leafMat=new C({vertexShader:L,fragmentShader:V,uniforms:{uOpacity:{value:0}},transparent:!0,blending:B,side:g,depthWrite:!1}),this.leafMesh=new F(G(),this.leafMat,d),this.leafMesh.frustumCulled=!1,this.pollenTex=I(),this.pollenMat=new E({map:this.pollenTex,color:"#EAFF96",transparent:!0,opacity:0,blending:A,depthWrite:!1,side:g}),this.pollenMesh=new F(new w(.13,.13),this.pollenMat,M),this.pollenMesh.frustumCulled=!1;const e=[new b("#42C462"),new b("#78E37D"),new b("#C4EC68")];for(let s=0;s<d;s++)this.leafMesh.setColorAt(s,e[s%e.length]),this.leaves.push({x:0,y:0,z:-.82,vx:.6,vy:-.2,rx:0,ry:0,rz:0,vrx:2,vry:2,vrz:2,scale:.8,delay:0,isBreathKeeper:s%2===0});this.leafMesh.instanceColor&&(this.leafMesh.instanceColor.needsUpdate=!0);for(let s=0;s<M;s++)this.pollens.push({x:0,y:0,z:-.78,vy:.32,scale:.5,phase:o(s*15.7)*Math.PI*2,keepInBreath:s%2===0});this.root.add(this.canopyMesh,this.pollenMesh,this.leafMesh),this.root.visible=!1}trigger(e,s,r){this.active=!0,this.root.visible=!0;for(let a=0;a<d;a++){const i=this.leaves[a],h=a%2===0?-1:1,v=a%3,x=v===0?1.55:v===1?.05:-1.55;i.x=h*(.98+o(a*4.3+r)*1.15),i.y=x+(o(a*6.1+r)-.5)*1.1,i.z=-.82+o(a*8.9)*.12,i.vx=h*(.44+o(a*2.7)*.58),i.vy=-.22+(o(a*3.5)-.5)*.42,i.rx=o(a*5.3)*Math.PI*2,i.ry=o(a*7.1)*Math.PI*2,i.rz=o(a*9.7)*Math.PI*2,i.vrx=(o(a*1.9)-.5)*2.8,i.vry=(o(a*2.9)-.5)*2.8,i.vrz=(o(a*3.9)-.5)*2.1,i.scale=.58+o(a*11.1)*.72,i.delay=o(a*4.3)*.22}for(let a=0;a<M;a++){const i=this.pollens[a],h=a%2===0?-1:1;i.x=h*(.95+o(a*7.3+r)*1.55),i.y=-3+o(a*9.1+r)*5.8,i.z=-.78+o(a*11.9)*.1,i.vy=.22+o(a*13.7)*.34,i.scale=.45+o(a*17.1)*.78}this.canopyMat.uniforms.uOpacity.value=0,this.leafMat.uniforms.uOpacity.value=0,this.pollenMat.opacity=0}update(e){if(!this.active)return;const s=e.level===4,r=e.level===3,a=s?1:r?.78:.48,i=s||r?e.breathFloor*e.breathBlend*(.88+.12*Math.sin(e.elapsed*1.25)):0,h=Math.max(e.burstEnvelope,i)*a,v=(6.6+1.12)/6.6;this.canopyMesh.scale.set(e.visHalfW*2.04*v,e.visHalfH*2.04*v,1),this.canopyMat.uniforms.uAspect.value=Math.max(.32,e.visHalfW/Math.max(.1,e.visHalfH)),this.canopyMat.uniforms.uTime.value=e.elapsed,this.canopyMat.uniforms.uSurge.value=e.burstEnvelope,this.canopyMat.uniforms.uOpacity.value=c.clamp(h*(s?.58:r?.5:.36),0,.62),this.leafMat.uniforms.uOpacity.value=c.clamp(h*.96,0,.96);const x=s?d:r?26:14;for(let l=0;l<d;l++){const t=this.leaves[l],m=e.age-t.delay,u=t.isBreathKeeper?1:e.nonKeeperFade;if(l>=x||m<=0||u<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(l,this.dummy.matrix);continue}const y=c.clamp(m/.22,0,1),f=c.lerp(.85,.35,e.breathBlend);if(t.x+=(t.vx*f+Math.sin(e.elapsed*2.1+l)*.2)*e.dt,t.y+=t.vy*f*e.dt,t.rx+=t.vrx*f*e.dt,t.ry+=t.vry*f*e.dt,t.rz+=t.vrz*f*e.dt,Math.abs(t.x)>2.6||Math.abs(t.y)>3.2)if(t.isBreathKeeper&&e.level>=3)t.x=-Math.sign(t.vx||1)*2.1,t.y=(o(l*6.1+e.elapsed)-.5)*3;else{this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(l,this.dummy.matrix);continue}this.dummy.position.set(t.x,t.y,t.z),this.dummy.rotation.set(t.rx,t.ry,t.rz),this.dummy.scale.setScalar(t.scale*y*u),this.dummy.updateMatrix(),this.leafMesh.setMatrixAt(l,this.dummy.matrix)}this.leafMesh.instanceMatrix.needsUpdate=!0,this.pollenMat.opacity=c.clamp(h*.62,0,.66);const P=c.lerp(1,.55,e.breathBlend);for(let l=0;l<M;l++){const t=this.pollens[l],m=t.keepInBreath?1:e.nonKeeperFade;if(m<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.pollenMesh.setMatrixAt(l,this.dummy.matrix);continue}t.y+=t.vy*P*e.dt,t.y>3.2&&(t.y=-3);const u=.4+.6*Math.sin(e.elapsed*3.4+t.phase),y=t.scale*u*e.easeRise*m;this.dummy.position.set(t.x+Math.sin(e.elapsed*1.4+t.phase)*.12,t.y,t.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(y,y,1),this.dummy.updateMatrix(),this.pollenMesh.setMatrixAt(l,this.dummy.matrix)}this.pollenMesh.instanceMatrix.needsUpdate=!0}clear(e){this.active=!1,e&&(this.root.visible=!1)}dispose(){this.canopyMesh.geometry.dispose(),this.canopyMat.dispose(),this.leafMesh.geometry.dispose(),this.leafMat.dispose(),this.pollenMesh.geometry.dispose(),this.pollenMat.dispose(),this.pollenTex.dispose()}}export{K as GrassLeafVfx};
