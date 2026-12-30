import{d as i,D as o,M as c}from"./three-Dt-ddIHR.js";const m=`
  vec4 projectField(vec2 p){
    vec4 mid=projectionMatrix*modelViewMatrix*vec4(.0,.0,.0,1.);
    return vec4(2.*p-1.,mid.z/max(.001,mid.w),1.);
  }
`;function l(t,a,s,d,n){const r=new i({uniforms:t,vertexShader:s,fragmentShader:d,transparent:!0,depthTest:!0,depthWrite:!1,side:o,toneMapped:!1});r.forceSinglePass=!0;const e=new c(a,r);return e.frustumCulled=!1,e.renderOrder=n,e}export{m as a,l as p};
