import{w as t}from"./optics-Do5rthWM.js";import{i as c}from"./ink-CA2BgJmN.js";import{a as e}from"./clock-Gm1iEBQJ.js";import{c as a}from"./particles-DPyuo4lO.js";const i=`  Cast veilCast(){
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
`,s=`  float reachTime(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float reachForce(Cast c){
    return c.t<2.88?.68+.18*c.full+.14*c.high:c.full*(.27+.42*c.high);
  }
`,p=`
  ${t}
  ${c}
  ${e}
${i}${s}${a}`;export{p as v};
