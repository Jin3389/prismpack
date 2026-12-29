import{w as t}from"./optics-CUrS9JAq.js";import{g as o,w as a}from"./particles-DPyuo4lO.js";import{b as r}from"./sky-B-BaR0YR.js";import{i as e}from"./ink-CA2BgJmN.js";import{c}from"./clock-Gm1iEBQJ.js";const f=t+o+a+r+e+c(`
  c.t=uAge;beat=.69;duration=.83;
`,"")+`
  // Two scales ride the same flow. The smaller octave only cuts the rim.
  vec4 bank(vec2 uv,float t,float s){
    vec4 fog=billow(uv+vec2(s,0.),t);
    vec4 curl=dTap(uv*29.1+1.9*fog.wy+vec2(.2*t,s));
    return fog+.059*(curl-.5);
  }
  float summit(){
    return clamp(.5*(1.+uCard.w)-.008,.856,.892);
  }
  float contact(){
    return clamp(uCard.y-.014,.185,.253);
  }
`;export{f as a};
