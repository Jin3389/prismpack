const t=`
  float canopyFlow(vec2 p){
    float slow=.53*sin(3.1*p.x-1.48*t+1.6*p.y)+.34*sin(7.*p.y+2.13*t+.9*p.x);
    float outbound=exp(-sq((t-.76-.205*(1.-p.x))/.23))*full;
    float reply=exp(-sq((t-1.42-.29*p.x)/.216))*royal;
    float curl=royal*smoothstep(2.13,3.26,t)*exp(-sq((mod(t-.37*p.x,4.37)-1.62)/.412));
    return slow*.36+reply-outbound+curl*.43;
  }
`,o=`
  float rustle(float x){
    float front=.99*t+.34*sin(1.23*t)+1.53*x-1.03;
    float crest=.5+.5*cos(front);
    return smoothstep(2.52,3.51,t)*full*sq(sq(sq(crest)));
  }
`;export{t as b,o as l};
