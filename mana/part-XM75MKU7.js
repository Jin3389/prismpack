var l=`
float bell(float x){return exp2(-x*x);}
float peak(float x,float rise,float fallTime){
  return smoothstep(-rise,0.,x)*(1.-smoothstep(.0,fallTime,x));
}
float high(){return step(3.5,uTier);}
float full(){return step(2.5,uTier);}
float speed(){return .67+.23*full()+.1*high();}
float moment(){return mod(1.+uAge/speed(),7.36)-1.;}
float scale(){return uAge/speed()<6.36?1.:full()*(.25+.18*high());}
vec3 energy(float depth){
 float t=moment(),s=.24+1.45*depth;
 float a=peak(t-s,.235,.512)*(.48+.52*full());
 float b=peak(t-(2.12+.97*(1.-depth)),.34,.83)*high();
 float light=peak(t-s,.17,1.64)*(.34+.41*full()+.25*high());
 return vec3(a,b,light)*scale();
}
`;export{l as a};
