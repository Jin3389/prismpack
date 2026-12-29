var N=Object.defineProperty;var _=(m,e,l)=>e in m?N(m,e,{enumerable:!0,configurable:!0,writable:!0,value:l}):m[e]=l;var n=(m,e,l)=>_(m,typeof e!="symbol"?e+"":e,l);import{j as P,H as R,d as A,D as k,ay as S,M as C,P as B,aD as D,E as j,g as E,h as H,I as T,a as G,c as y}from"./three-CmCihHPk.js";import{dH as i}from"./index-B89wxiZ9.js";import{c as O}from"./VfxTextures-BDMW_c3n.js";import"./BgmPlayer-B3KQUpjw.js";const f=26,w=36,K=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Y=`
  precision highp float; float ppSq(float x){return x*x;}
  uniform float uTime;
  uniform float uAlpha;
  uniform float uAspect, uWeather;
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
    vec2 p = (vUv - 0.5) * vec2(max(uAspect, 0.35) * 2.65, 2.65);
    float r = length(p);
    float edgeMask = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.86, 1.0, vUv.x))
                   * smoothstep(0.0, 0.12, vUv.y) * (1.0 - smoothstep(0.88, 1.0, vUv.y));

    // Sunlit underwater god-ray curtains slanting down from the water surface
    float slant = (p.x * 0.85 - p.y * 0.28) * 4.6;
    float ray1 = pow(max(0.0001, sin(slant + uTime * 0.48 + noise(p * 1.8) * 1.6) * 0.5 + 0.5), 3.2);
    float ray2 = pow(max(0.0001, sin(slant * 1.65 - uTime * 0.35 + 1.8) * 0.5 + 0.5), 4.0);
    float topReach = smoothstep(-1.1, 1.05, p.y);
    float shafts = (ray1 * 0.65 + ray2 * 0.45) * topReach * 0.46;

    // Water and Bubbles keep thin-film refraction. Weather moves in a
    // different direction entirely, without a second transparent layer.
    if (uWeather > 0.5) {
      float t = uTime;
      float gain = 0.0;
      vec3 tint = vec3(0.48,0.84,1.0);
      if (uWeather < 1.5) {
        for (int j=0; j<2; j++) {
          float m = float(j);
          float lane = (p.x-0.12*p.y)*(26.0+16.0*m);
          float seed = hash21(vec2(floor(lane),m+5.42));
          float dy = fract(p.y*(1.64+0.6*m)+seed*9.2+t*(1.7+seed*1.25));
          float dx = fract(lane)-0.2-0.6*seed;
          gain += exp(-ppSq(dx*14.0)-ppSq((dy-0.32)*9.0))*(0.44+seed*0.56);
        }
        gain += shafts*0.72;
      } else if (uWeather < 3.5) {
        bool cloud = uWeather > 2.5;
        float height = cloud ? p.y-0.72 : p.y+0.54;
        vec2 q = vec2(p.x*1.8-t*0.22,height*(cloud ? 2.4 : 5.6));
        float wisp = noise(q+noise(q*2.6+t*0.13)*0.56);
        float fold = noise(q*2.1-vec2(0.3*t,0.0));
        gain = (0.24+0.82*wisp*wisp+0.24*fold)*exp(-ppSq((height+0.33*fold)*(cloud?2.3:1.8)));
        tint = mix(vec3(0.39,0.64,0.77),vec3(0.91,0.90,0.96),fold);
      } else {
        float swell = p.y+0.52+0.23*sin(4.2*p.x-t*2.4)+0.05*sin(9.2*p.x+t*1.7);
        float surf = noise(vec2(9.0*p.x-t,11.0*swell+t));
        gain = exp(-abs(swell+0.064*surf)*30.0)+exp(-abs(swell)*5.0)*(0.25+surf*0.55);
        tint += surf*0.27;
      }
      gl_FragColor=vec4(tint, clamp(gain*edgeMask*uAlpha,0.0,0.86));
      return;
    }

    // Gentle expanding concentric water-ripple rings framing the card
    float w1 = fract(uTime * 0.32);
    float w2 = fract(uTime * 0.32 + 0.5);
    float rip1 = exp(-ppSq(abs(r - mix(0.28, 1.08, w1)) * 28.0)) * (1.0 - w1) * smoothstep(0.0, 0.15, w1);
    float rip2 = exp(-ppSq(abs(r - mix(0.28, 1.08, w2)) * 28.0)) * (1.0 - w2) * smoothstep(0.0, 0.15, w2);
    float causticNet = pow(max(0.0001, abs(noise(p * 3.8 + vec2(0.0, uTime * 0.25)) - noise(p * 3.8 + vec2(0.28, -uTime * 0.2)))), 0.65);
    float ripples = (rip1 + rip2) * 0.55 + (1.0 - smoothstep(0.0, 0.24, causticNet)) * (1.0 - smoothstep(0.45, 1.25, r)) * 0.28;

    float total = (shafts + ripples) * edgeMask;
    float alpha = clamp(total * uAlpha * 0.78, 0.0, 0.72);
    if (alpha < 0.008) discard;

    vec3 deepAqua = vec3(0.14, 0.64, 0.92);
    vec3 sunlitCyan = vec3(0.68, 0.96, 1.0);
    vec3 col = mix(deepAqua, sunlitCyan, clamp(shafts * 1.2 + rip1 + rip2, 0.0, 1.0));
    gl_FragColor = vec4(col, alpha);
  }
`,F=`
  attribute float aSeed;
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying float vSeed;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    vec3 displaced = position * (1.0 + 0.042 * sin(position.y * 4.0 + uTime * 4.0 + vSeed * 6.283));
    vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(displaced, 1.0);
    mat3 normalMat = mat3(modelViewMatrix) * mat3(instanceMatrix);
    vNormalView = normalize(normalMat * normal + vec3(1e-5));
    vViewDir = normalize(-mvPos.xyz + vec3(1e-5));
    gl_Position = projectionMatrix * mvPos;
  }
`,U=`
  precision highp float;
  uniform float uTime;
  uniform float uAlpha;
  uniform float uIsFront;
  varying vec3 vNormalView;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying float vSeed;

  float safePow(float x, float p) { return pow(max(0.0001, x), p); }

  void main() {
    vec3 N = normalize(vNormalView + vec3(1e-5));
    if (uIsFront < 0.5) N = -N;
    vec3 V = normalize(vViewDir + vec3(1e-5));
    float ndotv = clamp(dot(N, V), 0.0, 1.0);

    float sin2T = (1.0 - ndotv * ndotv) / (1.33 * 1.33);
    float cosThetaT = sqrt(max(0.0001, 1.0 - sin2T));
    float thickness = mix(230.0, 640.0, sin(vUv.y * 6.283 + uTime * 1.6 + vSeed * 6.283) * 0.5 + 0.5);
    float opd = 2.0 * 1.33 * thickness * cosThetaT;

    vec3 iridescence = 0.5 + 0.5 * cos(6.28318 * opd / vec3(650.0, 510.0, 475.0) + 3.14159);
    vec3 filmCol = mix(vec3(0.38, 0.86, 1.0), iridescence, 0.62);
    float fresnel = safePow(1.0 - ndotv, 2.6);

    float spec1 = safePow(max(0.0, dot(N, normalize(normalize(vec3(-0.52, 0.68, 0.52)) + V))), 64.0) * uIsFront;
    float spec2 = safePow(max(0.0, dot(N, normalize(normalize(vec3(0.55, -0.45, 0.70)) + V))), 24.0) * 0.35 * uIsFront;

    vec3 col = filmCol * (0.28 + fresnel * 1.25) + vec3(1.0) * (spec1 * 1.55 + spec2);
    float alpha = clamp((0.08 + fresnel * 0.72 + spec1 * 0.9) * (uIsFront > 0.5 ? 1.0 : 0.45), 0.0, 0.92);
    gl_FragColor = vec4(col, alpha * uAlpha);
  }
`;class ${constructor(){n(this,"root",new P);n(this,"auraMesh");n(this,"auraMat");n(this,"backMesh");n(this,"frontMesh");n(this,"backMat");n(this,"frontMat");n(this,"fizzMesh");n(this,"fizzMat");n(this,"fizzTex");n(this,"bubbles",[]);n(this,"fizz",[]);n(this,"dummy",new R);this.auraMat=new A({vertexShader:K,fragmentShader:Y,uniforms:{uTime:{value:0},uAlpha:{value:0},uWeather:{value:0},uAspect:{value:.46}},transparent:!0,blending:S,depthWrite:!1,side:k}),this.auraMesh=new C(new B(1,1),this.auraMat),this.auraMesh.position.set(0,0,-.92);const e=new D(1,3),l=new Float32Array(f);for(let a=0;a<f;a++)l[a]=i(a*17.3+1.9);e.setAttribute("aSeed",new j(l,1)),this.backMat=new A({vertexShader:F,fragmentShader:U,uniforms:{uTime:{value:0},uAlpha:{value:0},uIsFront:{value:0}},transparent:!0,depthWrite:!1,side:E}),this.frontMat=new A({vertexShader:F,fragmentShader:U,uniforms:{uTime:{value:0},uAlpha:{value:0},uIsFront:{value:1}},transparent:!0,depthWrite:!1,side:H}),this.backMesh=new T(e,this.backMat,f),this.frontMesh=new T(e,this.frontMat,f),this.backMesh.renderOrder=2,this.frontMesh.renderOrder=3,this.backMesh.frustumCulled=!1,this.frontMesh.frustumCulled=!1,this.fizzTex=O(),this.fizzMat=new G({map:this.fizzTex,color:"#B6F4FF",transparent:!0,opacity:0,blending:S,depthWrite:!1,side:k}),this.fizzMesh=new T(new B(.11,.11),this.fizzMat,w),this.fizzMesh.frustumCulled=!1;for(let a=0;a<f;a++)this.bubbles.push({x:0,y:0,z:0,baseRadius:.08,speedY:.6,wobbleFreq:2,wobbleAmp:.07,phase:i(a*12.1)*Math.PI*2,delay:0,isBreathKeeper:a%3===0&&a<24});for(let a=0;a<w;a++)this.fizz.push({x:0,y:0,z:-.8,vy:.55,scale:.5,phase:i(a*14.3)*Math.PI*2,keepInBreath:a%2===0});this.root.add(this.auraMesh,this.fizzMesh,this.backMesh,this.frontMesh),this.root.visible=!1}trigger(e,l,a){this.root.visible=!0;for(let t=0;t<f;t++){const o=this.bubbles[t],d=t%2===0?-1:1,v=t%3,h=Math.floor(t/3)/Math.ceil(f/3);let p=0,u=1.05,c=.095;v===0?(p=.72+h*1.28+(i(t*3.1+a)-.5)*.22,u=.85+i(t*4.7+a)*.85,c=.085):v===1?(p=-.62+h*1.38+(i(t*5.3+a)-.5)*.22,u=1.18+i(t*6.1+a)*.52,c=.115):(p=-1.95+h*1.15+(i(t*7.3+a)-.5)*.22,u=.42+i(t*8.9+a)*1.02,c=.105),o.x=d*u,o.y=p,o.z=t%3!==0?.58+i(t*8.1)*.26:-.88+i(t*8.1)*.14,o.baseRadius=.048+i(t*3.9)*c,o.speedY=.36+i(t*5.1)*.48,o.wobbleFreq=1.7+i(t*7.7)*1.6,o.wobbleAmp=.055+i(t*9.3)*.07,o.delay=(2-v)*.06+i(t*3.7)*.22}for(let t=0;t<w;t++){const o=this.fizz[t],d=t%2===0?-1:1;o.x=d*(.95+i(t*6.3+a)*1.55),o.y=-3+i(t*8.7+a)*5.8,o.z=-.82+i(t*11.1)*.12,o.vy=.42+i(t*13.7)*.58,o.scale=.4+i(t*17.9)*.72}}update(e){if(!this.root.visible)return;const l=e.level===4,a=e.level===3,t=e.profile?.subject,o=t==="rain"?1:t==="mist"?2:t==="cloud"?3:t==="wave"?4:0,d=l?f:a?18:t==="bubbles"?10:6,v=l?e.breathBlend*.76:a?e.breathBlend*.54:0,h=Math.max(e.burstEnvelope,v)*(l?1:a?.8:.52),p=Math.max(2.4,e.visHalfW*2.48),u=Math.max(4.4,e.visHalfH*2.48);if(this.auraMesh.scale.set(p,u,1),this.auraMat.uniforms.uAspect.value=p/u,this.auraMat.uniforms.uTime.value=o?e.age:e.elapsed,this.auraMat.uniforms.uWeather.value=o,this.frontMesh.visible=this.backMesh.visible=this.fizzMesh.visible=!o,o){this.auraMat.uniforms.uAlpha.value=h*(l?.95:1.28);return}this.auraMat.uniforms.uAlpha.value=h*(l?.96:a?.76:.42),this.backMat.uniforms.uTime.value=e.elapsed,this.frontMat.uniforms.uTime.value=e.elapsed,this.backMat.uniforms.uAlpha.value=h,this.frontMat.uniforms.uAlpha.value=l?h:a?h*.45:0;for(let r=0;r<f;r++){const s=this.bubbles[r],M=e.age-s.delay,b=s.isBreathKeeper?1:e.nonKeeperFade;if(r>=d||M<=0||b<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.backMesh.setMatrixAt(r,this.dummy.matrix),this.frontMesh.setMatrixAt(r,this.dummy.matrix);continue}const x=y.clamp(M/.26,0,1),V=y.lerp(.85+e.burstEnvelope*.55,.48,e.breathBlend);if(s.y+=s.speedY*V*e.dt,s.y>2.45)if(s.isBreathKeeper&&e.level>=3)s.y=-2.25;else{this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.backMesh.setMatrixAt(r,this.dummy.matrix),this.frontMesh.setMatrixAt(r,this.dummy.matrix);continue}const q=s.x+Math.sin(e.elapsed*s.wobbleFreq+s.phase)*s.wobbleAmp,z=1+Math.sin(e.elapsed*4.2+s.phase)*.055,g=s.baseRadius*(1-Math.pow(1-x,3))*y.lerp(1,.9,e.breathBlend)*b;if(t==="bubbles"){const I=r%2?1:-1,W=e.visHalfW*(.86+.12*Math.sin(e.age*1.6+s.phase));this.dummy.position.set(I*W,s.y,s.z)}else this.dummy.position.set(q,s.y,s.z);this.dummy.rotation.set(0,0,0),this.dummy.scale.set(g*z,g/z,g*z),this.dummy.updateMatrix(),this.backMesh.setMatrixAt(r,this.dummy.matrix),this.frontMesh.setMatrixAt(r,this.dummy.matrix)}this.backMesh.instanceMatrix.needsUpdate=!0,this.frontMesh.instanceMatrix.needsUpdate=!0,this.fizzMat.opacity=y.clamp(h*.72,0,.78);const c=y.lerp(1,.5,e.breathBlend);for(let r=0;r<w;r++){const s=this.fizz[r],M=s.keepInBreath?1:e.nonKeeperFade;if(M<.01){this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.fizzMesh.setMatrixAt(r,this.dummy.matrix);continue}s.y+=s.vy*c*e.dt,s.y>3.2&&(s.y=-3);const b=.45+.55*Math.sin(e.elapsed*4.6+s.phase),x=s.scale*b*e.easeRise*M;this.dummy.position.set(s.x+Math.sin(e.elapsed*1.8+s.phase)*.08,s.y,s.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.set(x,x,1),this.dummy.updateMatrix(),this.fizzMesh.setMatrixAt(r,this.dummy.matrix)}this.fizzMesh.instanceMatrix.needsUpdate=!0}clear(e){e&&(this.root.visible=!1)}dispose(){this.auraMesh.geometry.dispose(),this.auraMat.dispose(),this.backMesh.geometry.dispose(),this.backMat.dispose(),this.frontMat.dispose(),this.fizzMesh.geometry.dispose(),this.fizzMat.dispose(),this.fizzTex.dispose()}}export{$ as WaterBubbleVfx};
