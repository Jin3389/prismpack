import{d as t}from"./part-J7T2HCX4.js";import{a as i}from"./part-UKJP4T3P.js";import{e as c,j as e}from"./part-NOIIWWGO.js";var o=`  Cast veilCast(){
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
`,r=`  float reachTime(Cast c){
    return c.t<2.88?c.lapse:c.cycle;
  }
  float reachForce(Cast c){
    return c.t<2.88?.68+.18*c.full+.14*c.high:c.full*(.27+.42*c.high);
  }
`;var v=`
  ${c}
  ${e}
  ${i}
${o}${r}${t}`;export{v as a};
