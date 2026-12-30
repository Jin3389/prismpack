import{a as e}from"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var s=e+`
const vec3 pearl=vec3(1.05,.978,.866),gold=vec3(1.162,.693,.251);
const vec3 skyBlue=vec3(.316,.497,.772),dusk=vec3(.035,.051,.116);

// Normalised distance down a bowed spine, with the light facing the
// upper half of the vane. No screen-space deformation of the contour.
vec3 facet(vec3 c,vec2 p,vec2 root,vec2 tip,float arc,float width,float id,float tilt,float sun,float hold){
  vec2 axis=tip-root;
  float span=max(.001,length(axis));
  vec2 dir=axis/span;
  vec2 d=p-root;
  float u=dot(d,dir)/span;
  if(u<=.0||u>=1.)return c;
  float arch=u*(1.-u)*4.;
  float crossD=dot(d,vec2(-dir.y,dir.x))-arc*arch*(.82+.44*u);
  float w=width*sqrt(arch)*(.96+.08*u)*(1.-.52*smoothstep(.39,1.,u));
  float dist=crossD/max(.0005,w);
  if(abs(dist)>1.51)return c;
  float edge=abs(dist);
  float fibre=u-.119*edge-.071*dist*dist;
  vec4 satin=sampleField(vec2(38.*fibre+id*9.,2.*dist+4.*id));
  vec4 comb=sampleField(vec2(112.*fibre+id,.71*dist+2.17*id));
  float serration=.071*comb.b+.082*satin.a+.16*smoothstep(.28,.49,satin.x);
  float flight=edge+.03*satin.r+serration*smoothstep(.24,.84,edge);
  float penumbra=bell(2.68*(dist+1.04));
  float socket=smoothstep(.0,.33,u)*hold;
  c*=1.-.34*penumbra*socket;
  float mask=(1.-smoothstep(.909,1.026,flight))*smoothstep(0.,.142,u)*(1.-smoothstep(.962,1.,u));
  float turn=sat(.39+.31*dist+.31*tilt+.18*satin.g+.09*comb.b);
  float rib=falloff(crossD,.0013)*(1.-smoothstep(.64,1.,u));
  float line=bell((flight-.818)*8.2);
  float transmission=bell(3.41*(u-.712+.23*dist));
  float glow=bell(5.1*(dist-.29-.38*tilt));
  vec3 material=mix(skyBlue,pearl,turn);
  material*=.26+.24*u+.31*turn+.12*tilt+.19*comb.g+.22*satin.r;
  material+=mix(gold,pearl,.46)*transmission*(.19+.21*turn+.52*sun+.226*satin.y);
  material+=pearl*(.12*glow+rib*.31+line*(.121+.136*sun));
  material+=gold*falloff(flight-.95,.04)*(.22+.24*sun);
  float gleam=bell(2.21*(u-.64-.18*tilt));
  float bevel=falloff(flight-.89,.159);
  float rim=sat(.42+.54*comb.r+.38*tilt+.41*sun);
  material+=mix(pearl,gold,.47)*glow*gleam*(.142+.32*sun);
  c+=pearl*bevel*gleam*sun*socket*.33;
  return mix(c,material,mask*hold*sat(.25+.53*smoothstep(.0,.58,u)+.21*sun-.084*id*.1))
         +gold*bevel*rim*transmission*socket*.206;
}

vec3 renderScene(vec2 uv){
  float t=uReveal,mid=step(2.5,uTier),high=step(3.5,uTier);
  float x=(uv.x-.5)*.5,y=uv.y,side=smoothstep(-.052,.052,x);
  float a=abs(x),top=uCard.w,low=uCard.y*.62;
  float age=t-.039*side;
  float rise=advance((age-.043)/.78);
  float swell=stroke(age,.118,.74,1.88);
  float turn=high*advance((age-.487)/.973);
  float breath=sin(.917*t+.57*side+.19*sin(.477*t));
  float aperture=.19+.45*rise+.12*mid+.14*turn+.18*swell+.043*breath;
  vec2 p=vec2(x,y);
  vec4 air=sampleField(vec2(x*6.4-.038*t,y*5.3+.014*t));
  vec3 c=dusk*(.57+.57*y+.133*air.x);
  float gap=.09+.044*rise+.034*turn;
  float beacon=bell(x/gap)*bell((y-top+.07)*5.22);
  c+=skyBlue*beacon*aperture*(.33+.32*swell);
  float haze=bell((a-.148)*10.12)*bell((y-.851)*10.03);
  c+=mix(skyBlue,gold,.374)*haze*aperture*(.412+.21*air.g);
  float litEdge=bell((a-.139)*12.)*bell((y-top-.085)*17.);
  float sunbeam=(a-.177)/(1.059-y+.11);
  vec4 sky=sampleField(vec2(13.9*sunbeam,6.24-.081*t));
  float shafts=bell(2.54*sunbeam)*(.56+.53*sky.r+.35*sky.g)*rise;
  c+=mix(pearl,skyBlue,.56)*shafts*(.124+.176*turn)*bell((y-top-.021)*8.7);
  c+=gold*rise*litEdge*(.125+.19*swell+.113*turn);

  if(y>top-.39&&a>.006){
    // The shoulder leads. The outer tips trail the sweep, with a slight
    // change of normal as the fan settles. No independent floating matter.
    vec2 q=vec2(a,y);
    vec3 behind=c;
    float open=advance((age-.16)/.93);
    float swivel=.009*breath+.017*swell;
    for(int i=5;i>=0;i--){
      float j=float(i),s=j*.2;
      if((i>=3&&mid<.5)||(i>=5&&high<.5))continue;
      float f=advance((age-.127-.208*s)/(.765+.147*s));
      float bearing=sin(1.16*t+.36*side-1.42*s);
      vec2 root=vec2(.023+.102*s,top-.112+.021*s+.012*sin(s*4.)+swivel*.63);
      float angle=.87-1.21*s-.57*s*s+.057*bearing+.089*swell;
      vec2 folded=vec2(.096+.048*s,top-.094-.084*s);
      float dx=.177+.041*sin(3.12*s)+.007*s;
      float dy=.111+.016*mid+.017*turn-.179*s-.233*s*s+.007*bearing+.011*swell;
      vec2 tip=mix(folded,vec2(dx+.006*bearing,min(.969,top+dy)),f);
      float bow=.012+.024*s+.004*breath;
      float w=(.031+.013*sin(3.*s)-.012*s*s)*(.66+.34*f);
      float illum=stroke(age,.16+.29*s,.73+.22*s,1.47+.37*s);
      float reflect=bell((s-.46-.38*breath)*3.7);
      float tilt=.46+.36*cos(angle+1.23*breath+.67*s);
      c=facet(c,q,root,tip,bow,w,j,tilt,.516*illum+.294*reflect,f);
    }
    // A second, higher plane turns into the light only at T4. Its
    // transmission travels along the shoulder, never around the card.
    if(turn>.0){
      vec2 r=vec2(.034,top-.102+swivel);
      vec2 tip=vec2(.161+.003*turn+.009*breath,min(.968,top+.036+.133*turn+.009*breath));
      float rim=stroke(age,.70,1.18,2.26);
      c=facet(c,q,r,tip,-.011,.031,7.,.48+.31*breath,.51*rim+.11,turn);
      c+=pearl*turn*bell((a-.118)*21.)*bell((y-top-.036)*15.)*(.095+.086*rim);
    }
    float joint=smoothstep(.027,.073,a)*smoothstep(top-.284,top-.087,y);
    c=mix(behind,c,joint*(.91+.09*open));
  }

  if(y<.66){
    // One bank of clouds lit through the gap. Light moves across a fixed
    // relief. The cast shadows are wider near the viewer.
    float ray=(x+.023)/(1.05-y);
    float slope=ray+.033*swell+.019*breath-.029*turn;
    vec4 rays=sampleField(vec2(26.47*slope,1.27));
    float slit=bell(9.7*(slope-.083))+.46*bell(11.3*(slope+.144));
    float light=(.63+.31*rays.y+.32*slit+.14*rays.b)*aperture;
    vec2 terrain=vec2(10.84*x-.103*t,19.51*(y-low));
    vec4 mass=turbulence(terrain,.116*t);
    vec4 tufts=sampleField(terrain*vec2(3.8,2.6)+1.3*mass.rg);
    float depth=low-y+.011+.11*x-.024*sin(11.*x)+.168*mass.r+.028*tufts.g;
    float sunlit=light*bell((x+.018)*5.4);
    float near=low-y-.044+.146*x+.168*mass.z+.036*tufts.w;
    float atmosphere=bell((y-low-.021)*7.24);
    float lit=bell(14.83*(depth+.016));
    vec3 cloud=mix(skyBlue,pearl,.17+.16*mass.y);
    vec3 sky=c+cloud*atmosphere*light*(.48+.77*mass.x);
    sky+=mix(gold,pearl,.22)*sunlit*lit*(.79+.92*mass.y);
    sky+=pearl*sunlit*falloff(depth,.008)*(.51+.57*tufts.g);
    float shade=smoothstep(-.008,.014,near);
    sky=mix(sky,cloud*(.31+.48*mass.z+.24*tufts.g)*light,shade);
    sky+=mix(pearl,gold,.64)*falloff(near,.018)*(.49+.52*tufts.y)*light;
    float beam=light*(.12+.35*slit+.42*rays.w)*bell((y-.317)*5.86);
    sky+=skyBlue*beam*smoothstep(.115,.243,y);
    c=mix(sky,c,smoothstep(.423,.657,y));
  }
  return c*smoothstep(.003,.138,y);
}
`;export{s as ascension};
