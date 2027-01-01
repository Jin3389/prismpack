import{f as e}from"./flow-C156_0bs.js";import{w as c}from"./optics-Do5rthWM.js";import{i as t}from"./ink-CA2BgJmN.js";import{a}from"./clock-Gm1iEBQJ.js";import{c as o}from"./particles-DPyuo4lO.js";const u=e+`
const vec3 coal=vec3(.008,.004,.016);
const vec3 ink=vec3(.076,.047,.144);
const vec3 dusk=vec3(.212,.161,.403);
const vec3 iris=vec3(.471,.278,.906);
const vec3 glow=vec3(.74,.624,1.13);
const vec3 pearl=vec3(1.01,.966,1.154);
const vec3 ember=vec3(.882,.118,.235);
const vec3 ruby=vec3(1.12,.367,.394);

// Each channel has already been filtered on a torus. Sample continuously
// and rotate the axes at every scale, with no cell-wise coordinate easing.
vec4 cloud(vec2 p){
  return texture2D(uNoise,mat2(.0179,-.0117,.0117,.0179)*p)-.5;
}
vec4 atmosphere(vec2 p,float t){
  vec4 a=cloud(p+vec2(.041*t,.019*t));
  p=mat2(1.83,-1.48,1.48,1.83)*p+1.36*a.zw;
  vec4 b=cloud(p+vec2(-.102*t,.027*t));
  p=mat2(.92,2.17,-2.17,.92)*p+.97*b.zy;
  vec4 c=cloud(p+vec2(.104*t,-.08*t));
  vec4 d=cloud(mat2(1.58,-1.67,1.67,1.58)*p+.73*c.xz-.113*t);
  return .574*a+.292*b+.143*c+.076*d;
}
float breath(float t){
  return .68*sin(.916*t+.295*sin(.61*t))+.32*sin(1.22*t-.69);
}
`,s=`  Cast veilCast(){
    Cast c=readCast();
    if(uB==15.){
      c.first*=smoothstep(-.42,-.08,c.lapse);
      c.tail=envelope(c.lapse-.69,.41,1.17)*c.full;
    }
    if(uB==17.){
      c.rise=-.93;
      c.aim=.32+.28*smoothstep(.22,1.29,c.t)+.07*sin(c.t*.93+c.s);
      c.first=envelope(c.lapse-.24,.67,.91);
    }
    if(uCut==12.){
      // Lifelink returns energy after contact, leaving the incoming
      // phase and its direction intact.
      c.tail=max(c.tail,.92*envelope(c.lapse-1.04,.36,.74)*c.full);
    }
    return c;
  }
`,i=`  float reachTime(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float reachForce(Cast c){
    return c.t<2.88?.68+.18*c.full+.14*c.high:c.full*(.27+.42*c.high);
  }
`,f=`
  ${c}
  ${t}
  ${a}
${s}${i}${o}`;export{u as s,f as v};
