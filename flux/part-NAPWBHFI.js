import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var o=e+`
mat2 spiral(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
float timeFlow(float a){
  return -.345*a+.089*sin(1.13*a)+2.21*smoothstep(.01,.63,a)
       -3.82*smoothstep(.689,1.71,a);
}
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float swell=sin(1.31*t+.26*sin(.771*t));
  float x=(uv.x-.5)*.505;
  float y=uv.y;
  vec2 world=vec2(x,y-.5);
  vec3 deep=vec3(.006,.012,.047),ink=vec3(.092,.046,.156);
  vec3 blue=vec3(.051,.237,.521),aqua=vec3(.19,.731,.855);
  vec3 foam=vec3(1.17,1.32,1.33),sun=vec3(1.17,.818,.582);
  vec4 sky=turbulence(world*vec2(6.8,4.25)+vec2(.02*t,1.42),t*.58);
  vec4 mist=turbulence(world*vec2(16.8,10.73)+1.43*sky.xw+.4,t*.78);
  float fog=sat(.37+1.24*sky.y+.76*mist.w);
  vec3 col=deep+ink*(.18+.91*fog*fog)+blue*fog*fog*.21;
  float lag=.19+.058*x;
  float a=t-lag;
  float pull=advance((a+.173)/.472);
  float arrest=stroke(a,.36,.651,.925);
  float blow=stroke(a,.596,1.023,1.74);
  float echo=advance((a-.66)/.42);
  float phase=timeFlow(a);
  float yaw=.155+.052*stroke(a,.353,.687,1.24)-.013*swell;
  float size=.104+.038*mid+.036*high-.043*arrest+(.038+.028*mid)*blow+.012*swell;
  float cy=uCard.w+.462*(1.-uCard.w);
  vec2 axis=vec2(x+.025,y-cy-yaw*(x+.025));
  vec2 plane=axis*vec2(1.,2.6);
  float rad=length(plane);
  vec2 norm=plane/max(.008,rad);
  float twist=15.87*sqrt(rad+.012);
  vec2 elbow=spiral(twist-phase-.371)*norm;
  float radius=rad+.031*sky.r+.013*mist.b;
  float flex=radius-size+.062*elbow.y;
  vec2 tube=vec2(24.*radius,3.73*elbow.x)+vec2(.47*elbow.y,-.14*t);
  vec4 eddy=turbulence(tube+.41*sky.zx,.62*t);
  vec4 strand=turbulence(tube*vec2(2.22,1.62)+1.14*eddy.rb+.41*elbow,.74*t);
  float curl=flex+.056*eddy.r+.025*strand.z;
  float ribbon=curl-.017*strand.w+.025*eddy.a;
  float band=falloff(ribbon,.024);
  float glint=sat(.48+1.06*eddy.x+.75*strand.b+.42*elbow.x);
  float intensity=pull*(.49+.24*mid+.09*high+.44*blow+.264*arrest+.056*swell);
  float disk=bell((radius-.154-.032*elbow.y)*(10.2-2.4*mid));
  vec3 ring=ink*.431+blue*(.33+.89*glint+.37*mist.g);
  col+=ring*disk*intensity*(.37+.71*fog);
  float vortex=elbow.x+.81*eddy.b+.39*strand.a;
  float trail=disk*intensity*sat(.5+.5*elbow.y);
  col+=mix(blue,sun,.28*high)*trail*(.68*falloff(vortex,.28)+.69*falloff(vortex,.037));
  col+=aqua*disk*intensity*falloff(vortex-.36,.39)*sat(.5-.6*elbow.y)*.79;
  col+=aqua*band*intensity*(.2+.92*glint);
  // The same pearl-white crest goes partway round, stalls and retreats.
  // Keeping it in the flow makes the change of direction readable.
  float crest=bell((radius-.147-.037*elbow.y)*16.);
  vec2 lead=spiral(phase+.21)*vec2(1.,0.);
  float head=dot(norm,lead)+.19*eddy.a-.055*strand.z;
  float shine=mid*pull*crest*smoothstep(.44,1.01,head)*sat(.82+.96*eddy.g+.56*strand.r);
  col+=foam*shine*(.10+.79*falloff(vortex+.29,.34));
  col+=aqua*shine*(.26+.51*glint);
  col+=foam*intensity*falloff(curl,.003+.31*fwidth(curl))*(.13+.68*glint);
  if(mid>.5){
    float turn=radius-.095+.031*elbow.x+.045*eddy.g+.013*strand.z;
    col+=foam*intensity*falloff(turn,.003+.34*fwidth(turn))*(.31+.53*glint);
    col+=aqua*intensity*falloff(turn,.021)*(.41+.48*glint);
  }
  if(high>.5){
    // Secondary tidal arm unfurls in the reversed wake.
    vec2 arm=spiral(1.29*twist-1.11*phase)*norm;
    float upper=radius-.199-.072*arm.x+.054*eddy.b+.018*strand.g;
    float light=echo*sat(.24+.85*arm.y+1.21*eddy.w);
    col+=sun*light*(1.32*falloff(upper,.003+.27*fwidth(upper))+.63*falloff(upper,.018));
    col+=ink*echo*falloff(upper,.046)*(.38+.74*glint);
  }
  float gap=.028+.028*mid+.012*high-.037*arrest+.012*blow;
  float eye=rad-gap+(.017*eddy.w+.009*strand.r)*smoothstep(.01,.046,rad);
  float close=smoothstep(-.024,.022,eye);
  col=mix(deep*.26+ink*glint*.148,col,close);
  col+=sun*falloff(eye,.005+.24*fwidth(eye))*intensity*(.24+.74*glint);
  col+=sun*arrest*bell(rad*18.)*(.52+.3*mid+.36*high);
  // Refracted response is carried down the far side of the tidal column.
  float travel=timeFlow(t);
  float bang=stroke(t,.562,.932,1.476);
  float rolling=advance((t+.023)/.47);
  float swellN=sin(.87*t+.19*travel);
  float depth=y-.151+.007*sin(.31*travel)-.192*x-.772*x*x+.02*swellN;
  float slope=depth+.078*sky.z+.036*mist.x;
  vec2 low=vec2(x*6.48-.66*travel,14.73*slope);
  vec4 tide=turbulence(low+vec2(.37,2.63),t*.714);
  vec4 channel=turbulence(2.3*low+.68*tide.yw+vec2(.31*travel,.34),t*.931);
  float rush=sin(13.5*x-1.17*travel+.42*tide.g);
  float lip=slope+.039*tide.y+.015*channel.x+.014*rush;
  float breakPoint=sat(.1+1.04*rush+.68*channel.y);
  float wet=sat(.45+1.23*tide.a+.81*channel.w+.28*mist.b);
  float surf=(.45+.27*mid+.23*high+.76*bang+.1*swellN)*rolling;
  vec3 face=deep+ink*fog*.5+blue*wet*wet*surf;
  col=mix(col,face,1.-smoothstep(-.019,.031,lip));
  col+=blue*surf*falloff(lip,.051)*(.46+.91*wet);
  col+=aqua*surf*falloff(lip,.012)*(.23+.84*wet);
  col+=foam*surf*falloff(lip,.002+.3*fwidth(lip))*wet;
  col+=mix(aqua,sun,high)*surf*falloff(lip,.026)*breakPoint*(.29+.86*wet)*(.35+.33*mid+.31*high);
  if(high>.5){
    float spray=lip-.056+.058*channel.z+.068*tide.w;
    col+=aqua*surf*falloff(spray,.013)*wet;
    col+=sun*surf*wet*(falloff(spray,.003+.3*fwidth(spray))+.26*falloff(spray,.017));
  }
  float shear=world.x-.192*sin(world.y*8.68+.32*travel)+.082*sky.x+.054*mist.g;
  float deepLight=bell(world.y*3.52);
  float weight=deepLight*surf*(.43+fog)*(.55+.89*mist.a);
  col+=blue*falloff(shear,.077)*weight;
  col+=aqua*falloff(shear,.011)*weight*.54;
  col+=ink*falloff(shear-.068,.029)*deepLight*surf;
  col+=aqua*falloff(shear+.034+.051*mist.g,.013)*weight*.37;
  if(high>.5){
    float wave=world.x+.233*sin(world.y*7.82+.312*travel-.58)-.138*sky.z+.057*mist.x;
    float farGlow=deepLight*surf*echo*(.59+1.15*mist.a);
    col+=mix(ink,aqua,.49+mist.g)*falloff(wave,.042)*farGlow;
    col+=aqua*falloff(wave,.007)*farGlow*.49;
  }
  return col*(.11+.89*smoothstep(.027,.175,y))*(1.-.48*smoothstep(.923,1.,y));
}
`;export{o as chronotide};
