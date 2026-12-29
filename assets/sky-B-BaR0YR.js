const e=`vec3 night(vec2 q,float t,float k,vec3 ice,vec3 white){
 vec2 v=spin2(.42)*q+vec2(k-.003*t,.005*t);
 float specks=dDust(v,79.,.72*t,.068);
 float lights=motes(spin2(.72)*v*34.+vec2(-.12*t,.14*t),1.1,.54,.94*t);
 float stars=dDust(v+vec2(.009*t,.014*t),16.3,1.41*t,.039);
 return ice*(.47*specks+.92*lights)+white*stars*1.35;
}
`,t=`// Rotate the domain between octaves. Only broad, low-frequency currents
// advect the rest of the material. Small scales affect the albedo alone.
vec4 billow(vec2 p,float t){
 vec4 a=dTap(spin2(.69)*p+vec2(.079*t,.041*t));
 vec2 r=p+1.54*(a.zy-.5);
 vec4 b=dTap(spin2(-.54)*r*2.41+vec2(.14*t,-.16*t));
 vec2 s=r+.49*(b.yw-.5);
 vec4 c=dTap(spin2(.23)*s*5.64-vec2(.22*t,.07*t));
 vec4 d=dTap(spin2(-.91)*s*13.2+.88*c.wx+vec2(-.31*t,.26*t));
 vec4 e=dTap(spin2(.95)*s*32.7+1.4*c.yz+.65*d.rb);
 return .432*a+.266*b+.161*c+.091*d+.05*e;
}
float lance(vec2 q,float size){
 vec2 d=q/size;
 return glint(q,size)+.49*dSpot(d*vec2(.045,2.7))+.19*dSpot(d*vec2(.1,.38));
}
`,c=`// A bright star cluster embedded in the outer sky. Evaluate it in the
// material coordinates of that sky on BOTH sides, not in screen space.
// Before the break these two caustics describe a single unbroken feature.
vec3 river(vec2 r,float t,float k,float pressure,float pull,float peak,vec3 ice,vec3 white){
 float h=r.y+.018*sin(17.*r.x+.39*t)-.034*sin(8.*r.x-.23*t);
 float along=r.x+.012*t;
 vec2 g=vec2(along,h);
 vec4 w=dTap(spin2(.54)*(g*vec2(8.3,17.))+k);
 vec4 b=dTap(spin2(-.61)*(g*vec2(24.,62.))+.84*w.yz);
 float ridges=h+.033*(w.x-.5)+.007*(b.z-.5);
 vec4 s=dTap(spin2(.32)*(vec2(along,ridges)*vec2(42.,148.))+b.zy*.47);
 float fold=ridges+.022*(b.g-.5);
 float outer=dLobe(fold*33.);
 float core=dLobe((fold+.004)*131.);
 float side=dLobe((fold-.009-.012*w.w)*99.);
 float silk=s.z*s.z*(.56+.79*b.b);
 float scar=.46*core+.33*side;
 vec3 tint=mix(vec3(.265,.396,.946),vec3(.43,.84,1.13),w.b);
 vec3 c=tint*(.19*outer+.39*scar)*(.22+.89*w.g);
 c+=mix(ice,white,w.x)*silk*(.26*outer+.59*scar);
 c+=ice*outer*(.47+.28*b.a)*motes(spin2(.31)*g*69.,1.12,.36,t);
 // Fine stars remain attached to the fold, including during recoil.
 vec2 focal=vec2(r.x,r.y-.003*sin(1.39*t));
 float bright=dSpot(focal*vec2(28.,66.));
 c+=mix(ice,white,.57)*(bright*(.11+.42*pressure+.34*peak)+
    dSpot(focal*vec2(104.,246.))*(.48+.86*pressure+.61*peak));
 c+=tint*pull*(.08+.63*silk)*dLobe((h-.012*w.r)*48.);
 return c;
}

`;export{c as a,t as b,e as s};
