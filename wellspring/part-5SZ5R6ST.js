import{a as e,b as t,c as a}from"./part-MYZUOXDH.js";import"./part-K4CUX6EG.js";var s=`  if(high>.5){
    // Vascular folds travel more slowly than the skin. They brighten briefly
    // when the impulse crosses them, then return to the deep green field.
    vec2 path=vec2(2.56*contour.y+2.59*contour.x+.93*mist.y,9.1*(depth-.109*wave)+.81*mist.w);
    vec4 wake=turbulence(path+vec2(1.3+.067*t,3.9),t);
    float w=depth-1.109-.125*wave-.034*air-.089*crossAxis+.177*mist.r+.114*wake.x;
    float darken=1.-.78*smoothstep(.61,.96,side);
    float soft=falloff(w,.052);
    float crest=falloff(w,.006+min(.5*fwidth(w),.021));
    float shine=sat(.46+wake.w+.59*mist.z+.36*rays.r);
    float spread=(.32+.45*wave+.135*first*wave+.19*thrust+.086*air)*arrival;
    float distant=spread*darken*smoothstep(-.082,.077,d);
    col+=distant*vec3(.048,.352,.359)*(.38+shine)*(.96*soft+falloff(w,.137)*shine);
    col+=distant*vec3(.48,.94,.71)*crest*shine*shine;
    vec2 roots=vec2((contour.x+.094*body.x)*13.8,depth*3.3-.64*wave);
    vec4 streak=sampleField(roots+.79*mist.xy+.31*body.zw);
    vec4 glimmer=sampleField(roots*vec2(2.65,2.96)+.82*streak.wy+.47*mist.xy);
    float tuft=sat(.46+.67*streak.g+.46*glimmer.w+.69*wake.x+.38*body.y);
    float reach=bell((depth-.956-.091*wave)*3.42)*smoothstep(.32,.72,depth)*(.31+.69*darken);
    vec3 light=mix(vec3(.035,.67,.38),vec3(1.14,.77,.212),sat(.21+.21*dir.y+.86*mist.y+.86*body.x));
    col+=light*tuft*tuft*reach*spread*(.42+.94*sideLight)*(.34+.83*shine);
    col+=vec3(.88,.96,.51)*pow(tuft,6.)*spread*reach*(.11+sideLight)*.61;
    // Inner strands tense first. Keep their color and lateral flow independent
    // of the far, outward signal, particularly at compression.
    float beat=arrival*(.48+.47*pressure+.33*impulse+.098*air);
    float insideEdge=d+.103+.029*air-.034*drawIn-.036*impulse;
    vec2 channel=vec2(5.3*(dir.x+.46*dir.y)+.86*body.y+.23*t,7.3*insideEdge+.67*tissue.z);
    vec4 cord=turbulence(channel+vec2(2.45,4.56),.71*t);
    float filament=insideEdge+.156*cord.x+.055*body.w+.042*tissue.y;
    float fw=min(.022,.48*fwidth(filament));
    float fringe=falloff(filament,.007+fw)+.61*falloff(filament+.031-.037*cord.w,.004+fw);
    float lamp=sat(.58+cord.z+.57*streak.b+.63*body.w-.44*crossAxis);
    vec3 gold=mix(vec3(.086,.68,.358),vec3(1.23,.823,.214),sat(.43+.83*cord.a+.77*body.g+.39*dir.y));
    float luster=lamp*lamp*(.37+.71*weave);
    col+=gold*beat*(.36*falloff(filament,.041)*lamp+.79*fringe*luster);
    col+=vec3(1.,.83,.38)*beat*luster*pow(sat(.46+fiber.r+.38*cord.b),3.)*falloff(insideEdge,.092);
  }
`,i=e+t+s+a;export{i as pulse};
