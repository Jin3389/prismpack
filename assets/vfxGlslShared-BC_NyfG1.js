import{aP as F,P as H,d as M,D as S,M as g,B as L,K as v}from"./three-CmCihHPk.js";import{dH as w}from"./index-57jEkPNf.js";const P=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,x=`
  float sq(float x) { return x * x; }
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  vec3 softShoulder(vec3 c, float k) {
    return c / (1.0 + max(c.r, max(c.g, c.b)) * k);
  }
`,D=`
  ${x}
  float fbm3(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(4.3, 7.1);
      a *= 0.5;
    }
    return v;
  }
`,B=`
  ${x}
  float fbm4(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(5.3, 8.1);
      a *= 0.5;
    }
    return v;
  }
`,U=`
  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }
`;function k(e,a,i,s,o,r=F,l=P){const f=new H(1,1),n=new M({vertexShader:l,fragmentShader:i,uniforms:s,transparent:!0,blending:r,depthWrite:!1,side:S}),u=new g(f,n);return u.position.set(0,0,o),e.add(u),a.push(f,n),{mesh:u,mat:n}}function R(e,a,i,s,o,r,l,f,n,u){const y=new Float32Array(e*3),d=new Float32Array(e),h=new Float32Array(e),A=new Float32Array(e),p=a>0?new Float32Array(e):null,b=Math.max(1,e-a-1);for(let t=0;t<e;t++){d[t]=w(t*i+s);const m=a>0&&t>=e-a;p&&(p[t]=m?1:0),A[t]=m?.5:t/b,h[t]=m?r+w(t*o)*l:n+w(t*f)*u}const c=new L;return c.setAttribute("position",new v(y,3)),c.setAttribute("aSeed",new v(d,1)),c.setAttribute("aSize",new v(h,1)),c.setAttribute("aTierRank",new v(A,1)),p&&c.setAttribute("aIsFg",new v(p,1)),c}function T(e,a,i){const s=Math.max(2.4,i.visHalfW*2.48),o=Math.max(4.4,i.visHalfH*2.48);e.scale.set(s,o,1);const r=s/o;return a.uniforms.uAspect&&(a.uniforms.uAspect.value=r),r}function W(e,a,i,s,o,r,l,f){const n=typeof window<"u"?Math.min(window.devicePixelRatio||1,2):1;e.uniforms.uFlowPhase.value=a,e.uniforms.uAlpha.value=i,e.uniforms.uHalfW.value=s.visHalfW*o,e.uniforms.uHalfH.value=s.visHalfH*o,e.uniforms.uDensityCap.value=r?1:l?.72:f,e.uniforms.uAllowFg&&(e.uniforms.uAllowFg.value=r?1:0),e.uniforms.uDpr.value=n}export{x as G,P as U,R as a,W as b,k as c,B as d,D as e,U as f,T as s};
