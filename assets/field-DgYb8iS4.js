import{w as t}from"./optics-Do5rthWM.js";import{g as o,w as a}from"./particles-DPyuo4lO.js";import{b as i}from"./sky-B-BaR0YR.js";import{c as r}from"./clock-Gm1iEBQJ.js";const f=t+o+a+i+r(`
  c.t=uAge;beat=.65;duration=.86;
`,"")+`
  float pixel;
  float headroom(){return clamp(.5*(1.+uCard.w)-.008,.851,.893);}
  float ground(){return clamp(uCard.y-.015,.193,.257);}
  float edgeLight(float d,float width){
    float width2=width*width;
    float w=width2+.45*pixel*pixel;
    return sqrt(width2*w)/(w+d*d);
  }
`;export{f};
