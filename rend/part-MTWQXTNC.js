import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var t=e+`
vec3 renderScene(vec2 uv){
  float t=uReveal;
  float high=step(3.5,uTier), full=step(2.5,uTier);
  vec2 card=(uCard.zw-uCard.xy)*.5;
  vec2 p=uv-.5*(uCard.xy+uCard.zw);
  vec2 xy=p*vec2(uAspect,1.);
  float H=clamp(card.y+.055,.304,.336);
  float y=xy.y;
  // The material is drawn taut below the print and opens diagonally above.
  float load=stroke(t,.0,.235,.505);
  float release=advance((t-.216)/.56);
  float drift=.63*t+.17*sin(.39*t);
  float breath=sin(.94*t+.21*sin(.38*t));
  float slope=.36-.11*load+.053*sin(drift);
  float axis=xy.x-slope*y-.044*sin(7.4*y+.38*sin(drift))+.022*release;
  float along=y+.19*xy.x;
  float origin=bell((along+H+.024)*17.);
  float phase=t-.348-.31*(along+.31)-.084*abs(axis);
  float opened=advance((phase+.112)/.494);
  float pressure=stroke(phase,-.102,.139,.641);
  float trace=stroke(phase,.076,.292,1.07);
  float width=.57+.238*full+.205*high;
  float flare=stroke(t,.484,.666,.974);
  float sweep=release*.13+.047*t;
  float v=along-.078*opened-.029*sin(drift*.57);
  vec2 world=vec2(axis,v);
  vec4 air=turbulence(world*vec2(5.,3.81)+vec2(1.32,5.66),.79*t);
  vec4 bank=turbulence(world*vec2(11.2,7.14)+air.xy*1.61+vec2(-7.,3.-.066*t),.76*t);
  float day=smoothstep(-.26,.34,y);
  float field=sat(.52+.85*air.w+.89*bank.y);
  float volume=sat(.42+.96*air.z+.67*bank.r);
  vec3 shade=mix(vec3(.009,.024,.051),vec3(.006,.032,.043),day);
  vec3 tint=mix(vec3(.021,.381,.376),vec3(.191,.397,.102),day);
  vec3 sky=shade+(.4+.99*field)*volume*tint*(.29+opened*(.26+.33*high+.077*breath)+.6*pressure);
  // Fine ribbons share a widening fan. Keep the folds open at both
  // ends, including where the print normally hides their common root.
  float latitude=smoothstep(-.33,.47,y);
  // The release opens a gap through the upper bank. Fan out abruptly
  // in the air above it but retain a thin compressed core below.
  float spread=smoothstep(.214,.47,along)*high;
  float fan=(.078+.069*latitude)*width*(.54+.65*opened+.22*pressure-.28*load+.71*spread);
  float u=axis/(fan+.014);
  float bend=u+.34*air.x+.43*bank.w+.13*sin(6.2*v-.43*t);
  vec2 coord=vec2(3.35*bend+.31*air.y,4.8*v-sweep*3.66)+vec2(4.54,8.37);
  vec4 silk=turbulence(coord,.82*t);
  vec4 ribs=sampleField(vec2(2.75,1.9)*coord+1.43*silk.yw);
  float d=bend+.41*silk.x+.063*ribs.g;
  float gate=bell(d*1.17);
  float curl=sat(.54+1.13*silk.z+.55*ribs.w+.38*air.y);
  float ridges=sat(.48+1.04*silk.y+.52*ribs.r);
  float act=.069+.97*load*origin+opened*(.36+.132*full+.041*high+.05*breath)
      +pressure*(.53+.24*high)+.136*trace;
  float supply=(.52+.24*volume+.36*curl)*act;
  supply*=1.-.35*high*smoothstep(.126,.32,y);
  supply*=1.-.23*smoothstep(.23,.41,-y);
  vec3 leaf=mix(vec3(.012,.435,.355),vec3(.392,.672,.071),sat(.15+day*.76+.74*silk.w));
  vec3 honey=mix(vec3(.346,1.03,.547),vec3(1.52,.892,.24),sat(.09+.75*day+.77*silk.g));
  float mid=falloff(d+.035,.243);
  float edge=falloff(d+.094,.024+.53*fwidth(d));
  float fin=falloff(d-.17+.39*silk.w,.013+.43*fwidth(d));
  vec3 col=sky+leaf*supply*(gate*(.09+.73*curl)+mid*.54);
  col+=honey*supply*(mid*ridges*ridges+(.84*edge+.53*fin)*curl);
  float travel=phase-.096-.055*abs(axis);
  col+=honey*bell(travel*10.)*gate*(.054+.39*ridges*ridges)*width;
  // A focused source emerges from the dark lower fold. Its highlights
  // use fixed world coordinates even while the surge is still gathering.
  float pool=bell((xy.x+.101)*8.5);
  float lip=xy.x+.092;
  float low=y+H+.004-.256*lip-1.26*lip*lip+.094*air.r+.068*bank.x;
  vec4 flake=sampleField(vec2(16.2*xy.x,32.6*(low-.032*opened))+.98*bank.zw+vec2(3.4,.054*t));
  low+=.015*flake.x;
  float well=falloff(low,.043);
  float foam=falloff(low,.004+.41*fwidth(low));
  float lowerLight=.76*load+.57*pressure+.367*opened+.116*trace;
  col*=1.-.66*smoothstep(-.019,.038,-low);
  col+=mix(vec3(.046,.67,.549),vec3(.87,1.04,.31),pool)
     *lowerLight*(.19+.86*pool)*(.7*well+1.21*foam)*(.39+.81*field+.29*flake.g);
  float track=low+.036+.095*bank.y+.009*flake.z;
  float wet=falloff(track,.016)+.78*falloff(track,.004+.45*fwidth(track));
  col+=vec3(.147,.61,.319)*pool*wet*(.67+.26*flake.r)*lowerLight;
  float tongue=.72*silk.z+.58*ribs.g+.28*bank.w;
  col+=vec3(.28,.78,.525)*gate*sat(tongue)*well*(.82*load+.52*pressure+.24*opened);
  if(full>.5){
    float lift=advance((t-.406)/.492);
    float fill=stroke(t,.437,.86,1.594);
    float across=xy.x-.062;
    float mouth=bell(across*9.);
    float roil=.055*sin(15.*across+.52*drift+.39*sin(5.*y));
    float cap=y-H+.098*across+.41*across*across+.039*(1.-lift)
      +.45*roil+(.053*high+.025)*sqrt(across*across+.002)*2.14-.017*fill;
    float front=cap+.078*air.x+.068*bank.g;
    vec4 grain=sampleField(vec2(across*18.3,front*31.1)+1.27*bank.zw+vec2(2.07,.074*t));
    front+=.016*grain.w+.005*grain.x;
    float lit=sat(.57+.56*grain.b+.72*air.a+.84*bank.z);
    float spotlight=bell(across*(6.7-3.4*high));
    float power=(.06+lift*(.461+.069*breath)+.46*flare+.136*fill)*spotlight;
    float lips=falloff(front,.003+.43*fwidth(front));
    float crest=falloff(front,.023)*(.25+lit);
    col*=1.-.86*smoothstep(-.016,.02,front)*lift;
    col+=vec3(.98,.89,.318)*power*(.49*crest+1.88*lips*lit);
    if(high>.5){
      float open=advance((t-.49)/.3);
      float spark=.55*flare+.319*fill;
      float volumeLight=.436*lift+.784*spark+.072*breath;
      // A fan of lit folds seen obliquely through the torn cloud bank.
      vec2 fanRay=vec2(across,y-.244);
      vec2 tangent=fanRay*inversesqrt(dot(fanRay,fanRay)+.00093);
      float angle=tangent.x+.171*tangent.y+.111*bank.r+.07*air.w;
      float distanceUp=length(fanRay);
      vec4 veins=turbulence(vec2(angle*9.84+3.17,distanceUp*3.58-.169*t-.54*open),.74*t);
      vec4 threads=sampleField(vec2(angle*31.5,8.2*distanceUp-.2*t)+veins.yx*.8);
      float rays=sat(.44+1.08*veins.z+.49*threads.r+.47*air.y);
      float lengthFade=smoothstep(.22,.323,y)*bell(3.41*distanceUp);
      vec3 lime=mix(vec3(.113,.74,.266),vec3(1.17,.96,.41),sat(.48+.43*tangent.y+.9*veins.x));
      float escape=.36+.64*smoothstep(-.01,.046,front);
      float radiance=escape*lengthFade*volumeLight*(.153+.92*rays*rays+pow(rays,6.)*.91);
      col+=lime*radiance*(.66+.72*field);
      col+=vec3(1.11,.94,.438)*mouth*falloff(front,.026)*(.11*open+.57*spark);
      float fold=front+.044+.132*bank.w+.019*grain.g;
      float shadeFold=falloff(fold+.018,.017);
      col*=1.-.51*shadeFold*lift;
      col+=vec3(.16,.72,.35)*falloff(fold,.009+.45*fwidth(fold))*lift*lit*spotlight;
      float lip2=front-.032+.106*air.b+.062*bank.r+.012*grain.x;
      col+=vec3(.53,.73,.197)*falloff(lip2,.005+.53*fwidth(lip2))*lift*lit*spotlight*sat(.61+.84*veins.w);
      float base=low-.067+.101*bank.z;
      col+=vec3(.103,.61,.39)*falloff(base,.018+.36*fwidth(base))*lit*(.387*opened+.39*trace);
    }
  }
  float luma=dot(col,vec3(.22,.66,.12));
  col=mix(col,luma*vec3(1.,1.,.9),.61*smoothstep(.47,1.45,luma));
  return col*(.29+.71*smoothstep(0.,.167,uv.y))*(1.-.56*smoothstep(.88,1.,uv.y));
}
`;export{t as previous};
