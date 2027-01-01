import{d as e}from"./response-CJBImqjX.js";import"./field-DgYb8iS4.js";import"./optics-Do5rthWM.js";import"./particles-DPyuo4lO.js";import"./sky-B-BaR0YR.js";import"./clock-Gm1iEBQJ.js";const r=e+`
  const vec3 brass=vec3(1.15,.55,.166);
  const vec3 amberLight=vec3(1.18,.80,.419);
  const vec3 innerLight=vec3(1.18,1.022,.832);

  // Pressure is transmitted to the near rim first, the ceiling next and
  // the distant banks last. The original impulse never loops in idle.
  // x is displacement, y is the rolling lip, z is the illumination phase.
  vec3 shoulder(Cast c,float delay){
    float t=c.t*(1.33-.33*c.full);
    float travel=t-.756-delay;
    float brace=smoothstep(.04,.664,t-.23*delay);
    float drive=smoothstep(.0,.726,travel);
    float weight=.728+.147*c.full+.125*c.high;
    float roll=envelope(travel-.47,.41,.887);
    float settle=envelope(travel-.749,.428,1.018);
    float breath=sin(travel*1.055-1.37)+.24*sin(travel*2.11+.38);
    float openSky=.48*(1.-brace)+weight*(drive+.061*settle+.057*breath*c.rest);
    float gust=roll+.108*c.rest*(1.+cos(1.055*travel-1.37));
    return vec3(openSky,gust,drive-.37*settle);
  }

  // Broad coherent lobes and two scales of condensation on the surface.
  // Flow displaces a whole air mass. Fine detail uses this same coordinate.
  vec4 mass(vec2 p,float age){
    vec4 a=dTap(spin2(.34)*p+vec2(.039,.019)*age);
    vec2 q=p+.31*(a.zw-.5);
    vec4 b=dTap(spin2(-.69)*q*2.16-vec2(.057,.028)*age);
    q+=.094*(b.yw-.5);
    vec4 m=dTap(spin2(.72)*q*4.71+.109*age);
    vec4 n=dTap(spin2(-.45)*q*10.47+.29*m.xw);
    vec4 e=dTap(spin2(1.21)*q*22.51+.33*n.zy);
    return .422*a+.283*b+.164*m+.088*n+.043*e;
  }
  float vapour(vec4 d){
    return d.r*.68+d.g*.22+d.b*.10-.5;
  }

  // Local frame follows the wind. h increases into this bank. Lighting
  // traces a short step toward the opening then a longer one to test
  // occlusion by the neighbouring lobe. No white stroke on the silhouette.
  vec3 bank(vec3 back,vec2 uv,float h,vec2 toSky,float proximity,
            vec3 impulse,Cast c,float seed,float exposure){
    if(h<-.202)return back;
    vec2 dim=mix(vec2(14.,20.),vec2(5.98,7.02),proximity);
    float curl=dLobe(10.*(h+.013));
    float age=c.t*(.137+.134*proximity);
    vec2 loc=uv*dim+seed;
    vec2 axial=vec2(-toSky.y,toSky.x);
    vec4 whorl=dTap(loc*.83-.13*age);
    vec2 wind=toSky*(.22*impulse.x+.19*impulse.y)+axial*(.41*impulse.y+.094*age);
    loc+=curl*(wind+.41*(whorl.xy-.5));
    vec4 air=mass(loc,age);
    vec4 dew=dTap(spin2(.52)*loc*37.+air.zw*1.08);
    float v=vapour(air);
    float scale=.18+.134*proximity;
    float d=h+scale*v+.007*(dew.g-.5);
    float mist=.011+.016*(1.-proximity);
    float fill=smoothstep(-mist*1.82,mist*.83,d);
    if(fill<.0003)return back;
    vec2 beam=toSky*vec2(.915,1.09);
    float mid=vapour(mass(loc+.112*beam,age));
    vec4 shade=dTap(spin2(.34)*(loc+.405*beam)+vec2(.039,.019)*age);
    float shield=smoothstep(-.082,.072,d+.146*(shade.r-.5));
    float shaping=smoothstep(-.091,.128,v-mid+.017*(dew.x-.5));
    float soft=exp2(-max(.0,d)*18.);
    float scatter=exp2(-max(.0,d+.015)*(36.+16.*shield));
    float sun=exposure*(.88+.31*whorl.y)*(.52+.17*c.full+.18*c.high+.37*impulse.y);
    float sideLight=smoothstep(.29,.71,whorl.a+.51*(air.b-.5));
    float sheen=shaping*(.37+.63*shaping);
    float volume=(.3+.70*shaping)*(.25+.44*air.g+.67*sideLight);
    vec3 floorColour=mix(vec3(.164,.21,.306),vec3(.029,.034,.069),proximity);
    vec3 haze=mix(vec3(.219,.239,.299),vec3(.34,.225,.22),soft);
    vec3 col=floorColour+haze*volume*(.54+.74*soft);
    col+=vec3(.484,.191,.088)*(.13+.56*soft)*volume*sun;
    col+=brass*sun*(.32+.66*sheen)*soft*(1.-.53*shield);
    col+=amberLight*sun*scatter*(.37+.94*sheen+.49*impulse.y);
    col+=innerLight*scatter*sheen*sun*.48;
    return mix(back,col,fill);
  }
  vec3 renderScene(vec2 uv){
    pixel=fwidth(uv.y);
    Cast c=readCast();
    float t=c.t;
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    vec2 q=p-vec2(.0,.54);
    q.y-=.068*step(.56,uAspect)*smoothstep(.0,.358,q.y);
    float k=c.s;
    vec3 centre=shoulder(c,.0);
    // The light is fixed in the sky. Clouds occlude it as they close in.
    vec2 sun=vec2(-.058+.025*cos(k),.326);
    vec2 ray=q-sun;
    float lengthRay=length(ray);
    vec2 toward=-ray/max(.0001,lengthRay);
    vec4 air=mass(q*vec2(5.8,11.3)+vec2(-.021*t,k),.071*t);
    float line=dLobe(7.36*(ray.y+.112*ray.x+.08*(air.b-.5)));
    float radiance=dSoft(7.4*lengthRay);
    float openness=.24+.74*centre.x;
    vec3 sky=mix(vec3(.037,.092,.197),vec3(.248,.357,.525),air.r);
    sky+=vec3(.75,.358,.155)*line*openness*(.32+.33*air.g);
    vec4 shafts=dTap(toward*6.1+k-.013*t);
    float beam=.35+.53*shafts.w+.12*dTap(toward*21.15+.61*shafts.zw).y;
    float pass=.48+.52*smoothstep(.2,.72,air.r);
    float light=radiance*openness*(.42+1.54*beam*beam*pass+.33*centre.y);
    sky+=mix(amberLight,innerLight,.81*radiance)*light;
    sky+=innerLight*dSpot(ray*vec2(10.,19.))*openness*(.46+.52*c.high);

    // Parallax comes from the depth of each moving bank. Lateral inflow
    // turns up and rolls over as it reaches the pressure front.
    vec3 deep=shoulder(c,.443+.1*abs(q.x));
    vec2 far=q+vec2(.006*t+.014*deep.x,.051*deep.x);
    float shelf=-far.y+.042-.18*far.x+.036*cos(15.6*far.x+.76);
    sky=bank(sky,far,shelf,vec2(-.22,.98),.06,deep,c,k+16.,.52);

    vec3 roof=shoulder(c,.22+.17*abs(q.x)+.126*max(.0,q.y));
    vec2 high=q+vec2(.007*t-.034*roof.x,-.179*roof.x);
    float ceiling=high.y-.216+.106*high.x+.037*sin(13.5*high.x+1.67);
    sky=bank(sky,high,ceiling,vec2(.09,-.99),.65,roof,c,k+7.6,
             .48+.94*dLobe((q.x-sun.x)*4.8));

    if(c.full>.5){
      // Sample mass and silhouette in the same outward-moving frame.
      // The two sides see different rolls and never meet on a mirror seam.
      float flank=q.x<.0?-1.:1.;
      vec3 side=shoulder(c,.019+.357*abs(q.y)+.049*flank);
      float along=flank*q.x;
      float retreat=.108*side.x;
      vec2 wall=vec2(along-retreat,q.y+.088*side.x-.008*t);
      float slope=.033*cos(14.3*wall.y+1.88*flank)+.029*sin(8.9*wall.y-.91*flank);
      float face=wall.x-.121-.055*wall.y+slope+.12*max(.0,-wall.y);
      face-=.23*dFall(.0,.096,along);
      sky=bank(sky,wall,face,vec2(-.966,.258),1.,side,c,k+17.*flank,.76);
    }
    vec3 core=shoulder(c,.086+.262*abs(q.x)+.103*abs(q.y));
    vec2 low=q+vec2(.031*core.x-.006*t,.185*core.x);
    float mound=-low.y-.147-.074*low.x+.044*sin(13.*low.x+.783)-.037*cos(14.1*low.x-.23);
    sky=bank(sky,low,mound,vec2(-.19,.98),.91,core,c,k-2.2,.87);
    // A slow foreground roll catches the same pressure after the main
    // crest. It stays below the opening, with its dark underside intact.
    if(q.y<-.164 && c.full>.5){
      vec2 near=q+vec2(.011*t-.061*core.x,.103*core.x);
      float rim=-near.y-.33+.057*sin(13.*near.x-1.52)+.097*near.x;
      vec3 floorCloud=bank(sky,near,rim,vec2(-.23,.971),.98,core,c,k+8.8,.56);
      sky=mix(sky,floorCloud,dFall(-.247,-.164,q.y));
    }
    return strike(sky,p,c,brass,.326,air.g,.088*centre.y);
  }
`;export{r as firmament};
