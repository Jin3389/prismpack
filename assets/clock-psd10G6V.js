import{w as a}from"./particles-DPyuo4lO.js";import{w as t}from"./optics-Do5rthWM.js";import{i as l}from"./ink-CA2BgJmN.js";const o=`  struct Spell{float t;float full;float high;float span;float echo;};
  Spell readSpell(float period){
    Spell s;s.t=uAge;
    s.full=step(2.5,uTier);
    s.high=step(3.5,uTier);
    s.span=period;
    s.echo=s.full*(.245+.256*s.high);
    return s;
  }
  float strike(float x,float a,float b){
    return smoothstep(-a,0.,x)*dFall(.0,b,x);
  }
  float beat(Spell s,float arrival,float a,float b){
    float age=s.t-arrival;
    float phase=mod(age+1.1,s.span)-1.1;
    return strike(age,a,b)+s.echo*step(s.span-1.1,age)*strike(phase,a,b);
  }
`,p=`
  ${t}
  ${l}
${o}${a}`;export{o as a,p};
