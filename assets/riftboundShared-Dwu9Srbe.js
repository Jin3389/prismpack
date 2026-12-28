import{B as h,K as f,c as l}from"./three-CmCihHPk.js";import{dH as e}from"./index-BpyGi63L.js";function w(o,n){const i=new Float32Array(o*3),p=new Float32Array(o),c=new Float32Array(o),r=new Float32Array(o),s=new Float32Array(o),m=new Float32Array(o);for(let t=0;t<o;t++){const v=t>=n;i[t*3]=v?(t%2===0?1:-1)*(.68+e(t*3.1+1.3)*.3):(e(t*3.7+2.1)*2-1)*.98,i[t*3+1]=e(t*5.3+3.7),i[t*3+2]=v?.58:-.44-e(t*2.9+4.1)*.24,p[t]=v?10.5+e(t*7.1+5.2)*9.5:5.5+e(t*6.7+6.4)*9,c[t]=e(t*11.3+7.9),r[t]=e(t*13.7+8.3),s[t]=.55+e(t*17.1+9.1)*1.15,m[t]=v?1:0}const a=new h;return a.setAttribute("position",new f(i,3)),a.setAttribute("aSize",new f(p,1)),a.setAttribute("aPhase",new f(c,1)),a.setAttribute("aColorMix",new f(r,1)),a.setAttribute("aAspect",new f(s,1)),a.setAttribute("aFg",new f(m,1)),a}function A(o,n,i,p){if(o===1)return 0;if(o===2)return l.clamp(n*.74*p,0,1);const c=o===4?n:n*.92,r=i*(o===4?.9:.66),s=r*.2;let m=Math.max(c,r);if(Math.abs(c-r)<s){const a=(c-r+s)/(2*s);m=r+s*a*a}return l.clamp(m*p,0,1)}const b=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,d=`
  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 34.53);
    return fract(p.x * p.y);
  }
  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }
  vec3 softShoulder(vec3 c, float k) {
    float m = max(c.r, max(c.g, c.b));
    return c / (1.0 + max(m, 0.0) * k);
  }
  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float domainFbm(vec2 p) {
    float v = 0.0;
    float amp = 0.54;
    for (int i = 0; i < 3; i++) {
      v += amp * smoothNoise(p);
      p = mat2(0.80, -0.60, 0.60, 0.80) * p * 2.06 + vec2(13.1, 7.7);
      amp *= 0.48;
    }
    return v;
  }
  float viewportEdgeFade(vec2 uv) {
    return smoothstep(0.0, 0.09, uv.x) * (1.0 - smoothstep(0.91, 1.0, uv.x))
         * smoothstep(0.0, 0.08, uv.y) * (1.0 - smoothstep(0.93, 1.0, uv.y));
  }
`;export{d as R,b as a,A as b,w as c};
