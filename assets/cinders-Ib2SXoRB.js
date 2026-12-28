const e=`
vec3 loftedCinders(vec2 flow,float t,vec3 ember,vec3 incandescent){
 vec4 r=texture2D(uNoise,(floor(flow)+.5)/256.);
 vec2 d=fract(flow)-.5-(r.xy-.5)*.56;
 float fire=.5+.5*sin(6.283*r.x+t*(.51+.82*r.y));
 float reach=r.w*r.w;
 float width=.037+.026*r.w;
 float pixel=max(fwidth(flow.y),.001);
 float spread=width*width+.135*pixel*pixel;
 vec2 q=vec2(d.x-.19*d.y,d.y);
 float tail=max(0.,-q.y);
 q.y+=tail*(.19+.38*reach);
 float k=dot(q,q)/spread;
 float core=exp2(-k)*width*width/spread;
 float halo=.102*exp2(-.21*k);
 float burn=smoothstep(.62,.98,r.z)*(.31+.64*fire+.16*reach);
 float feather=1.-smoothstep(.024,.047,dot(d,d));
 return (mix(ember,incandescent,.56+.44*fire)*core+ember*halo)*burn*feather;
}`;export{e as l};
