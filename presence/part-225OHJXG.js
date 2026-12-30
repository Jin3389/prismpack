import{a as e}from"./part-DHTNE4B5.js";import"./part-EX55IEOE.js";import"./part-K4CUX6EG.js";var o=e+`
float arrive(float t){
  float r=sat((t-.111)/.988);
  return r*r*r*(4.-3.*r);
}

vec3 renderScene(vec2 uv){
  float y=uv.y,x=(uv.x-.5)*clamp(uAspect,.43,.61);
  float t=uReveal,top=uCard.w,base=uCard.y;
  float mid=step(2.5,uTier),high=step(3.5,uTier);
  float seed=9.5*uSeed,air=breath(t);
  float fall=arrive(t),rise=smoothstep(.373,1.134,t);
  float contact=smoothstep(.944,1.,fall);
  float press=stroke(t,.726,1.081,2.286);
  float strike=stroke(t,.959,1.135,1.645);
  float ignition=stroke(t,.018,.353,.894);
  float power=.616+.245*mid+.147*high;
  float axis=.013*(uSeed-.5)+.018*(1.-fall);
  float dx=x-axis;
  float z=y-base;
  float h=y-top;
  float px=max(fwidth(y),.0001);
  vec4 airField=atmosphere(vec2(5.91*x+seed,6.55*y+.025*t),.312*t);
  float density=sat(.498+.931*airField.g+.642*airField.b);

  // Diffuse, oblique backlight. During the fall it only survives in
  // a narrowing strip between the low ceiling and the advancing shadow.
  float attenuation=bell((y-.701)*2.65);
  float beamU=(x+.11-.267*h)/(1.215-y);
  vec4 beams=cloud(vec2(9.6*beamU+.106*air+seed,2.44*y)+.69*airField.xz);
  float aperture=sat(.448+.641*beams.z+.801*airField.g);
  float shaft=attenuation*bell(beamU*1.6)*aperture;
  float sunlight=power*(.42+.77*ignition+.067*air);
  vec3 sky=ink*(.67+.414*density)+dusk*attenuation*(.26+.53*density);
  sky+=sunlight*glow*(.49*shaft+.84*bell((h-.08-.13*x)*14.1)*(.27+.83*aperture));
  sky+=iris*attenuation*(.115+.195*ignition)*density;
  sky*=.56+.651*density;

  float width=.176+(.012+.033*mid+.029*high)*rise+(.012+.023*high)*press;
  float nx=dx/width;
  float sink=stroke(t,.757,1.093,1.895);
  float crest=top+.128-.024*mid-.039*high-(.017+.013*mid+.024*high)*sink+.004*air;
  float curve=.058*nx*nx+.041*nx-.006*nx*air;
  float trailing=crest+curve-y+.18*(1.-smoothstep(.242,.942,t));
  float ground=base-.071;
  float leading=mix(1.151,ground,fall)+.089*nx*nx-.031*dx;
  float lower=y-leading;
  float flare=bell((dx+.091-.031*air)*14.57);
  float surge=stroke(t,.759,1.07,1.659);
  float bleed=bell((dx-.104+.018*air)*9.8)*high;
  vec3 chroma=mix(iris,ember,bleed);
  vec3 bright=mix(glow,ruby,bleed);
  float cover=smoothstep(-.012,.018,lower+.063*airField.x);
  vec3 c=sky;
  if(h>-.48){
    float bend=trailing/(1.+.26*abs(nx));
    vec2 q=vec2(6.73*dx+seed+.042*t-.773*bend-.119*rise,11.64*bend-.023*t);
    vec4 storm=atmosphere(q+.729*airField.zw,.398*t);
    vec4 smoke=cloud(3.72*q+1.512*storm.xy+.384*airField.xy);
    vec4 wind=cloud(mat2(-9.,13.,-13.,-9.)*q+.94*smoke.zy);
    float wav=.05*storm.x+.033*storm.z+.024*airField.g+.0097*smoke.x+.0032*wind.g;
    float line=bend+wav;
    float soft=max(.812*px,.671*fwidth(line));
    float core=1.-smoothstep(-soft,soft,line);
    float halo=falloff(line,.024);
    float tip=falloff(line,max(.0016,.88*soft));
    float contour=falloff(line,.066);
    float lit=sat(.439+1.36*storm.r+.51*smoke.b+.274*wind.g);
    float fibre=sat(.413+1.25*storm.a+.973*smoke.g+.38*wind.x);
    float flash=stroke(t-.173*nx*nx,.78,1.151,1.857);
    float edgeLight=power*(.69+.089*air+.357*flash+.161*flare);

    // Only the side that faces the light picks up a silver edge.
    float incidence=sat(.423+.962*storm.g+1.18*airField.x+.514*smoke.b);
    vec3 underside=coal+ink*(.098+.157*lit);
    underside+=chroma*contour*(.073+.53*fibre*fibre)*(.57+.19*press);
    underside+=bright*halo*lit*(.116+.171*fibre);
    // Thin sheets catch the same light inside the dark cloud. Their
    // spacing changes with depth; none forms a second continuous lip.
    float fold=line+.058+.063*storm.g+.056*airField.b+.015*smoke.z;
    float bank=falloff(fold,.019);
    float wisp=falloff(fold+.026*wind.b,.0047);
    float scattering=sat(.12+.77*storm.a+.74*airField.x+.62*smoke.g);
    underside+=chroma*bank*scattering*(.53+.54*flash);
    underside+=bright*wisp*scattering*lit*(.314+.57*flash);
    vec3 shadow=mix(sky,underside,core);
    shadow+=edgeLight*incidence*(bright*tip*(.71+1.88*lit)+chroma*halo*(.28+.52*fibre));
    shadow+=mix(chroma,bright,.26)*bell((line-.022)*15.)*lit*(1.-core)*(.385+.321*flash);
    shadow+=pearl*flare*falloff(line,.0064)*(.179+.753*fibre)*edgeLight;
    // Light escaping below the bank follows the angle of the occluder.
    // Tilt the rays away from the centre as they get closer to the floor.
    float slope=dx/(.31+.92*max(.0,bend));
    float shaftU=slope-.087*air+.114*storm.b;
    vec4 striae=cloud(vec2(8.46*shaftU+seed,.787*bend+.064*t));
    float rays=sat(.411+1.12*striae.g+.93*storm.a+.19*smoke.r);
    float beam=bell((slope+.18)*4.1)*falloff(line,.091);
    vec3 transmitted=mix(chroma,pearl,.32+.49*flare);
    float apertureLight=(.463+.678*flash+.071*air)*power;
    shadow+=transmitted*beam*apertureLight*(.18+.637*rays)*(1.-core);
    float charge=bell((dx+.065-.164*(1.-press))*11.86);
    float glint=falloff(line,max(.00133,soft));
    shadow+=pearl*charge*glint*(.408+1.26*incidence)*(.34+.88*surge)*high;
    shadow+=bright*charge*halo*lit*surge*.49;
    // The wake lengthens towards the floor; light peels off sideways.
    float slip=1.11-y;
    vec2 w=vec2((dx-.132*slip+.011*air)/(slip+.11)*5.3+seed,5.91*y+.091*t);
    vec4 drift=atmosphere(w+.976*airField.xw,.41*t);
    float span=abs(nx)+.39*max(.0,.726-y)+.38*drift.g+.171*airField.b;
    float angle=sat(.467+1.87*drift.r+.74*drift.b+.391*storm.x);
    float band=falloff(span-1.,.175);
    float reflex=bell((span-.65)*2.87);
    vec3 wake=coal+ink*(.057+.35*density);
    wake+=chroma*(band*(.13+.23*angle)+reflex*(.086+.22*angle*angle));
    wake+=bright*falloff(span-1.11,.056)*angle*(.157+.329*press);
    float ribbon=falloff(span-.889+.065*storm.g,.081);
    wake+=mix(chroma,bright,.218)*ribbon*angle*(.202+.296*press);
    // Crepuscular light continues around the receding margins.
    wake+=mix(chroma,pearl,.35)*(.098+.18*press)*rays*band*high;
    float veil=smoothstep(.008,.143,line+.061*drift.r);
    shadow=mix(shadow,wake,veil);
    float penumbra=smoothstep(.032,.184,line+.046*drift.r);
    shadow+=chroma*bell(10.3*(line-.08))*shaft*angle*penumbra*(.69+.531*flash);
    c=mix(sky,shadow,cover*smoothstep(-.475,-.381,h));
  }
  float sideMask=bell(dx*6.)*bell((y-.412)*3.02);
  float path=lower+.081*airField.r+.048*airField.z;
  c=mix(c,coal+ink*(.02+.22*density),cover*sideMask*.672);
  float front=bell((path+.052)*12.);
  float hard=falloff(path,.01);
  float leadingLight=(1.-smoothstep(.915,1.,fall))*power;
  float dim=1.-smoothstep(-.104,-.003,path);
  c+=leadingLight*(bright*front*(.089+.513*density)*dim+pearl*hard*(.114+.257*density));

  // A single displacement travels out from the point of contact.
  if(z<.14){
    float near=z+.117+.04*x;
    float plane=bell(near*12.1);
    float radial=length(vec2(dx+.014,near*3.46));
    float push=advance((t-.98)/1.025);
    float rip=high*stroke(t,1.012,1.328,2.221);
    float wave=radial-.433*push;
    float lift=bell(23.*wave)*rip;
    vec2 p=vec2(8.81*x+seed,45.8*near-.067*t-.209*lift);
    vec4 floorGrain=atmosphere(p+.85*airField.zw,.284*t);
    vec4 crystal=cloud(vec2(p.x*9.32,p.y*5.33)+1.72*floorGrain.yx+.84*airField.ar);
    float rough=.079*floorGrain.y+.026*crystal.z;
    float contour=radial+rough-.046-contact*(.068+.053*mid+.063*high+.029*strike+.012*air);
    float lit=sat(.411+1.37*floorGrain.z+.67*crystal.y);
    float shimmer=lit*lit*lit;
    float reflected=bell((dx+.044+.75*rough)*12.);
    float open=mix(1.,smoothstep(-.077,.026,contour),contact);
    vec3 floorLight=dusk*(.211+.413*lit)*(.79+.46*density);
    floorLight+=glow*reflected*(.13+.945*shimmer)*(.781+.247*ignition);
    floorLight*=open;
    float arcLight=contact*falloff(contour,.049)*power;
    float reaction=stroke(t-.59*radial,.942,1.11,1.857);
    vec3 edge=mix(iris,ember,bleed*.91);
    floorLight+=mix(edge,pearl,.23)*arcLight*(.241+1.24*shimmer)*(.91+1.18*reaction);
    floorLight+=mix(edge,pearl,.51)*rip*falloff(wave+rough,.022)*(.361+1.35*shimmer);
    floorLight+=edge*lift*(.256+.51*lit);
    float airAtBase=bell((near-.061)*14.);
    vec3 haze=mix(dusk,ember,bleed*.58)*density*(.31+.88*reaction);
    c=mix(c,coal+floorLight*plane,1.-smoothstep(-.068,.116,z));
    c+=haze*airAtBase*contact*smoothstep(-.111,.081,contour)*(1.-smoothstep(.095,.139,z));
  }
  return c*smoothstep(.0,.132,y)*(1.-.317*smoothstep(.936,1.,y));
}
`;export{o as overcast};
