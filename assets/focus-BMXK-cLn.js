import{d as e}from"./response-CJbuFSBV.js";import{s as t}from"./sky-B-BaR0YR.js";import{f as a,m as o}from"./heat-D0didjbR.js";import{t as l}from"./tide-CYgNxkNN.js";import"./field-Ckg-GR_Q.js";import"./optics-CUrS9JAq.js";import"./particles-DPyuo4lO.js";import"./clock-Gm1iEBQJ.js";import"./Museum-uUPTyiLT.js";import"./index-B_9a-xoV.js";import"./BgmPlayer-B3KQUpjw.js";import"./cardFrame-DIBVbYyP.js";import"./three-BGhJ2h_g.js";import"./GestureArbiter-ZUA2Ob7p.js";import"./ImprintFan-Jga6JGzx.js";import"./CardMesh-CKsHilxR.js";import"./ProofRedraw-DtKgzPQi.js";const L=e+t+a+o+l+`
  const vec3 cobalt=vec3(.042,.232,.84);
  const vec3 cyan=vec3(.228,.819,1.12);
  const vec3 white=vec3(1.12,1.029,.96);
  const vec3 flame=vec3(1.13,.115,.032);
  const vec3 ember=vec3(1.17,.52,.143);
  const vec3 ink=vec3(.009,.008,.052);

  vec3 ignition(vec3 bg,vec2 p,Cast c,float ready,float charge,float shot){
    float t=c.t;
    float k=c.s;
    float x=abs(p.x);
    float y=p.y;
    float side=step(.0,p.x);
    // Lateral jets are collimated at the inner bevel. Offset the far
    // lip in depth and refract both the hot core and the cool sky.
    float lift=ready*(.024+.026*c.full+.014*c.high);
    float radius=.058+.37*lift;
    float cut=x-.021-lift*(.76-.26*charge)+.17*abs(y)-.024*shot;
    float v=y/radius;
    float apex=sat(1.-v*v);
    float spread=.021+.009*c.high;
    float front=cut-spread*sqrt(apex);
    float back=cut+.65*spread*apex;
    float slice=max(max(-back,front),abs(y)-radius);
    float inside=dFall(-pixel,pixel,slice)*ready;
    float refractY=y*(1.+inside*(.16+1.88*sat(.55-.47*cut/spread)));
    float d=abs(p.x)+inside*(cut-.026);
    float scroll=.146*t+.11*smoothstep(.24,.864,t);
    float eddy=.018*sin(15.*d-1.53*t+k+side);
    float width=.011+.15*x+.008*charge;
    vec2 gas=vec2(d+scroll,refractY+eddy*smoothstep(.002,.134,d)-.106*d);
    vec4 fog=forgeFlow(gas*vec2(16.,55.)+k+6.*side);
    vec4 hair=dTap(gas*vec2(69.,257.)+2.4*fog.xy+k);
    float stripe=gas.y/width+1.8*(fog.z-.5)+.35*(hair.y-.5);
    float sheet=dLobe(1.57*stripe)*(.21+fog.z+.31*hair.w);
    float plasma=dSoft(1.1*stripe)*(.21+.85*fog.y);
    float burn=(.16+.13*c.full+.16*c.high)*ready+.52*charge;
    float tail=dFall(.45,.94,x/uAspect);
    vec3 jet=brFlame(.69*sheet+.28*plasma)*burn;
    jet+=flame*plasma*(.16+charge*.24)*ready;
    jet+=ember*edgeLight(gas.y+width*(fog.g-.5),.0016)*(.28+.63*hair.z)*burn;
    bg+=tail*jet*(1.-.66*inside);
    // A second, outward-facing bevel carries the T4 return caustic.
    float rimY=y/(radius*1.17);
    float backLens=cut-.016-spread*1.47*sqrt(max(.0,1.-rimY*rimY));
    float catchLight=c.high*dFall(.86,1.,abs(rimY))*ready;
    float sweep=dLobe((rimY-.52*sin(c.t*1.31+side))*5.2);
    bg+=catchLight*(cyan*(.19+.95*sweep)*edgeLight(backLens,.00136)
        +cobalt*(.38+.37*shot)*dLobe(backLens*105.));
    float reflect=dLobe(9.*(v+.58+.19*sin(t*.77+side)));
    float frost=.24+reflect+.57*dLobe(5.9*(v-.68));
    float primary=edgeLight(front,.00115)*dFall(.92,1.,abs(v));
    float rim=edgeLight(back,.0014)*dFall(.96,1.,abs(v));
    float facet=smoothstep(-.004,.003,cut+.28*y);
    vec3 glass=ink+cobalt*(.18+.57*frost)*(.59+.55*facet);
    glass+=cyan*.37*dLobe(95.*(cut+.26*y))*frost;
    glass+=ember*(.15+.77*charge)*dLobe(cut*54.)*dLobe(v*3.);
    bg=mix(bg,glass+jet*.57,.86*inside);
    bg+=ready*(primary*cyan*(.32+1.45*frost)+rim*mix(ember,white,reflect)*(.51+frost));
    float flare=charge+.81*shot;
    bg+=cobalt*ready*edgeLight(slice,.017)*.18;
    bg+=flame*dSpot(p*vec2(19.,21.))*(.34*ready+.73*flare);
    bg+=ember*dSpot(p*vec2(39.,52.))*(.57*ready+.52*flare);
    bg+=white*glint(p,.009+.015*flare)*(.54*ready+.77*flare);
    float tongue=edgeLight(y,.0007)*dSoft(9.*x);
    bg+=white*shot*tongue;
    return bg;
  }

  // The volley follows two parabolic fans on the visible shoulders.
  // A head, a cooling wake and a restrained reflection in the lens
  // are evaluated along the same path, with no permanent wire trail.
  vec3 salvo(vec2 p,Cast c,float dt,float power){
    float span=horizon()-(ground()-.046);
    float h=(horizon()-p.y)/span;
    if(h<-.036||h>1.03||dt<-.06||dt>1.12)return vec3(.0);
    float v=sat(h);
    float side=step(.0,p.x);
    float k=c.s+4.4*side;
    vec3 lit=vec3(.0);
    for(int i=0;i<3;i++){
      if(i>0&&c.high<.5)break;
      float bank=float(i);
      float delay=.063*bank+.019*side;
      float time=dt-delay-(.81-delay)*sqrt(.038+.96*v)+.14*(1.-v);
      float width=shoulder()+.017*(bank-.68)+.005*sin(k);
      float outward=1.-pow(1.-v,9.);
      float inward=1.-pow(v,8.);
      float line=width*outward*inward+.006*sin(7.*v+k+3.*bank)*sin(3.14159*v);
      float tip=abs(p.x)-line;
      float grad=width*(9.*pow(1.-v,8.)-8.*pow(v,7.))/span;
      float normal=tip*inversesqrt(1.+grad*grad);
      float head=envelope(time,.026,.035);
      float exhaust=envelope(time,.029,.144);
      float size=.001+.0014*head;
      vec3 hot=mix(ember,cyan,bank*.43);
      lit+=hot*.63*edgeLight(normal,size)*exhaust+white*head*dLobe(normal*260.);
      lit+=mix(flame,cobalt,bank*.41)*.61*exhaust*dLobe(normal*64.);
    }
    return lit*power*smoothstep(-.024,.007,h)*dFall(1.,1.025,h);
  }

  vec3 impact(vec3 bg,vec2 p,Cast c,float lag,float power){
    float ready=smoothstep(1.32,1.71,c.t)*c.full;
    vec2 plane=vec2(p.x,p.y*2.87);
    float r=length(plane);
    float arrive=lag-r*1.17;
    float hit=power*envelope(lag,.095,.44);
    float swell=power*envelope(arrive,.056,.49);
    vec4 a=dTap(plane*14.+c.s);
    vec4 b=dTap(plane*48.+a.zx*1.04+c.s);
    float grit=.64*a.x+.36*b.y;
    float humid=.33+.4*grit+.09*sin(c.t*1.41+5.*a.g);
    bg+=cobalt*dLobe(p.y*16.)*humid*(.27+.49*ready);
    bg+=flame*hit*dSpot(p*vec2(8.,17.))*.74;
    float loop=arrive+.042*(a.b-.5)+.014*(b.w-.5);
    bg+=cyan*edgeLight(loop,.0045)*swell*(.34+.86*grit);
    if(ready>.0){
      // A heated pool in a cold refractory bed. The outgoing compression
      // crest leaves behind a torn incandescent rim only on the high tier.
      float weight=.6+.4*c.high;
      float charge=power*envelope(lag-.207,.31,.68);
      float radius=.044+.079*c.high+.037*charge;
      vec2 dir=plane*inversesqrt(dot(plane,plane)+.00123);
      float warp=.046*(a.g-.5)+.022*(b.y-.5);
      float travel=r-.087*c.t-.056*smoothstep(1.514,1.994,c.t);
      vec4 flow=dTap(dir*2.8+vec2(22.*travel,c.s)+a.wy);
      vec4 fine=dTap(dir*7.34+vec2(67.*travel,flow.b*1.9)+1.1*flow.xy);
      float rim=r-radius+warp+.025*(flow.r-.5);
      float heat=.46*flow.b+.28*fine.x+.26*b.x;
      float reach=dFall(-.03,.04,rim)*(.31+.57*heat)*weight;
      float trough=abs(rim+.025+.03*(fine.z-.5));
      float hotFront=edgeLight(rim,.003)+.44*edgeLight(trough,.0035);
      float halo=dSoft(57.*rim);
      float bed=dSoft(r*21.)*(.21+.56*heat);
      vec3 glass=mix(cobalt,cyan,heat*.81)*(.24+.65*heat);
      bg+=glass*(.19+.57*c.high)*dLobe(rim*17.)*humid;
      float flux=reach*(.64+.79*charge);
      float slag=smoothstep(.26,.71,heat+.18*(a.x-.5));
      bg+=brFlame(.17+.67*slag)*flux;
      bg+=mix(ember,white,heat)*(.14+.47*charge)*dSpot(plane*vec2(33.,27.));
      bg+=cyan*flux*edgeLight(heat-.52,.037)*(.11+.37*grit);
      bg+=ember*bed*(.52+.26*hit);
      bg+=mix(flame,ember,grit)*(.54*halo+hotFront)*heat*(.53+.46*c.high+.61*charge);
      bg+=white*glint(p,.012+.021*hit)*(.46+hit);
      bg+=cyan*dLobe(175.*p.y)*dSoft(18.*p.x)*(.16+.47*hit);
      bg+=ember*motes(vec2(p.x,p.y-.057*c.t)*vec2(39.,23.)+c.s,2.,.82,c.t)
          *dLobe(6.*p.x)*smoothstep(.0,.065,p.y)*(.23*c.high+.94*swell);
    }
    return impression(bg,p-vec2(.0,.046),c,ember,humid,.44*swell+.47*hit,.61);
  }

  vec3 renderScene(vec2 uv){
    pixel=max(.0001,fwidth(uv.y));
    Cast c=readCast();
    vec2 p=vec2((uv.x-.5)*uAspect,uv.y);
    float phase=beatTime(c);
    float power=rankPower(c)*impulse(c);
    float shot=phase-.85;
    float ready=smoothstep(.12,.68,c.t);
    float charge=power*envelope(shot+.037,.483,.284);
    float flash=power*envelope(shot,.073,.226);
    vec4 n=billow(p*vec2(8.,13.)+c.s,.12*c.t);
    vec3 col=ink+night(p,.54*c.t,c.s,cyan,white)*.46;
    col+=cobalt*(.056+.15*n.x)*dSoft((abs(p.x)-shoulder())*18.);
    col+=flame*(.21*charge+.12*ready)*n.w*dSoft(7.*(p.y-horizon()));
    vec2 high=vec2(p.x,(p.y-horizon())/roomScale());
    if(abs(high.y)<.18)col=mix(col,ignition(col,high,c,ready,charge,flash),dFall(.11,.18,abs(high.y)));
    vec2 low=p-vec2(.0,ground()-.046);
    if(abs(low.y)<.18)col=mix(col,impact(col,low,c,shot-.81,power*c.full),dFall(.098,.18,abs(low.y)));
    col+=salvo(p,c,shot,power*c.full);
    col=strike(col,p,c,cyan,.196,n.g,charge*.57);
    return col*(.18+.82*smoothstep(.049,.16,p.y));
  }
`;export{L as focus};
