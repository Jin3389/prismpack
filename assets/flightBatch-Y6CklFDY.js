import{B as h,H as s,M as w,d as y}from"./three-BGhJ2h_g.js";import{dH as i}from"./index-DfrEm_h6.js";function M(n,m,v,d){const a=new h,o=new Float32Array(12*n),c=new Float32Array(16*n),l=new Uint16Array(6*n);for(let t=0;t<n;t++){const e=t*4,u=i(1.1+t),x=i(31.12+.27*t),g=i(12.32+t*4.7);l.set([e,e+1,e+2,e,e+2,e+3],t*6);for(let r=0;r<4;r++)o[3*(e+r)]=r===1||r===2?1:-1,o[3*(e+r)+1]=r>=2?1:-1,c.set([u,x,g,(t+.5)/n],4*(e+r))}a.setIndex(new s(l,1)),a.setAttribute("position",new s(o,3)),a.setAttribute("scatter",new s(c,4));const f=`
    precision highp float;
    uniform float t,full,royal,asp,uOpen,uStrength;
    varying vec2 corner;
    varying vec4 tint;
    float sq(float x){return x*x;}
  `,p=new w(a,new y({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:f+`
      attribute vec4 scatter;
      void place(vec2 centre,vec2 extent,float angle,vec4 tone){
        corner=position.xy;
        float c=cos(angle),s=sin(angle);
        vec2 local=mat2(c,s,-s,c)*(corner*extent);
        vec2 p=centre+local/vec2(asp,1.);
        tint=vec4(tone.rgb,tone.a*uOpen*(1.-smoothstep(.98,1.05,max(abs(p.x),abs(p.y)))));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p/2.16,0.,1.);
      }
    `+v,fragmentShader:f+d}));return p.frustumCulled=!1,p}export{M as f};
