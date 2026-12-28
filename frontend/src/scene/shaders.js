// The GPU does the choreography. Each block knows where it is (aFrom), where it
// is going (aTo) and when to leave, so the CPU only sends a handful of numbers.

const PLACEMENT = /* glsl */ `
layout(location=0) in vec3 aVertex;
layout(location=1) in vec3 aNormal;
layout(location=2) in vec4 aFrom;
layout(location=3) in vec4 aTo;
layout(location=4) in vec4 aSeed;

uniform float uTime, uMove, uStagger;
uniform vec4 uStateA, uStateB;   // wave, disorder, yaw, orange scale
uniform vec4 uPinch;             // point every block passes through, amount
uniform vec4 uRipples[6];        // x, z, age, strength
uniform vec3 uRayFrom, uRayDir;
uniform float uPush;
uniform vec4 uHero;              // final position of the orange block, amount
uniform vec4 uHeroPose;          // yaw, pitch, scale

mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 spin(vec3 k, float a){
  float c=cos(a), s=sin(a); vec3 t=(1.-c)*k;
  return mat3(t.x*k+vec3(c,s*k.z,-s*k.y), t.y*k+vec3(-s*k.z,c,s*k.x), t.z*k+vec3(s*k.y,-s*k.x,c));
}

float water(vec2 p){
  float h = sin(p.x*.13+uTime*.7)*.9 + sin(p.y*.17-uTime*.55+p.x*.05)*.8 + sin((p.x+p.y)*.27+uTime*1.1)*.28;
  for(int i=0;i<6;i++){
    vec4 r=uRipples[i];
    if(r.w<=0.) continue;
    float d=distance(p,r.xy), front=r.z*15.;
    float band=(d-front)/3.6;
    h += r.w*2.1*exp(-band*band)*cos(band*2.2)*exp(-r.z*.85)*smoothstep(1.,5.,d);
  }
  return h;
}

vec3 place(vec3 p, vec4 state){
  if(state.x > .001) p.y += water(p.xz)*state.x;
  p += (sin(uTime*.6+aSeed.xyz*6.28)*.45)*state.y;
  return rotY(state.z)*p;
}

void locate(out vec3 world, out vec3 normal, out float lift){
  bool orange = gl_InstanceID==0;
  float p = clamp(uMove*(1.+uStagger) - aFrom.w*uStagger, 0., 1.);
  p = p*p*(3.-2.*p);

  vec3 a = place(aFrom.xyz, uStateA), b = place(aTo.xyz, uStateB);
  float far = clamp(distance(a,b)/8., 0., 1.);
  vec3 bend = mix(a,b,.5) + (vec3(aSeed.xy-.5, aSeed.z-.5)*vec3(9.,7.,9.) + vec3(0.,5.,0.))*far;
  vec3 gate = uPinch.xyz + (aSeed.xyz-.5)*2.6;
  bend = mix(bend, 2.*gate-.5*(a+b), uPinch.w);
  vec3 c = mix(mix(a,bend,p), mix(bend,b,p), p);

  vec3 toRay = c-uRayFrom; toRay -= uRayDir*dot(toRay,uRayDir);
  float near = length(toRay);
  float push = orange ? 0. : uPush*exp(-near*near*.09);
  c += toRay/max(near,.3)*push*(1.6+aSeed.w*2.2);

  float mess = mix(uStateA.y, uStateB.y, p);
  vec3 axis = normalize(aSeed.xyz-.5+vec3(.001,.002,.003));
  float turn = far*p*6.2832 + mess*(aSeed.w*6.28+uTime*.25) + push*(aSeed.w-.5)*2.5;
  mat3 R = rotY(mix(uStateA.z,uStateB.z,p))*spin(axis,turn);

  float size = 1.;
  if(orange){
    size = mix(uStateA.w,uStateB.w,p);
    c.y += 1.5*mix(uStateA.x,uStateB.x,p); // floats on the lake rather than in it
    float h = uHero.w;
    c = mix(c,uHero.xyz,h);
    size = mix(size,uHeroPose.z,h*h*h);
    if(h>0.) R = rotY(uHeroPose.x)*rotX(uHeroPose.y);
  }
  lift = mix(a.y*uStateA.x, b.y*uStateB.x, p);
  world = c + R*(aVertex*size);
  normal = R*aNormal;
}
`;

export const blockVertex = `#version 300 es
precision highp float;
${PLACEMENT}
uniform mat4 uView, uProjection, uLight;
out vec3 vNormal, vWorld;
out vec4 vShadow;
flat out vec3 vTone;
void main(){
  vec3 world, normal; float lift;
  locate(world, normal, lift);
  vNormal = normal; vWorld = world;
  vShadow = uLight*vec4(world+normal*.12,1.);
  vTone = vec3(gl_InstanceID==0 ? 1. : 0., aSeed.w, lift);
  gl_Position = uProjection*uView*vec4(world,1.);
}`;

export const shadowVertex = `#version 300 es
precision highp float;
${PLACEMENT}
uniform mat4 uLight;
void main(){
  vec3 world, normal; float lift;
  locate(world, normal, lift);
  gl_Position = uLight*vec4(world,1.);
  if(gl_InstanceID==0 && uHero.w>.05) gl_Position = vec4(2.,2.,2.,1.);
}`;

export const shadowFragment = `#version 300 es
precision mediump float;
void main(){}`;

const SHADOW = /* glsl */ `
uniform highp sampler2DShadow uShadow;
uniform float uTexel;
float lit(vec4 s){
  vec3 q = s.xyz*.5+.5;
  if(any(greaterThan(abs(q-.5),vec3(.5)))) return 1.;
  q.z -= .0016;
  float sum = texture(uShadow,q)*2.;
  sum += texture(uShadow,q+vec3(2.2,1.,0.)*uTexel);
  sum += texture(uShadow,q+vec3(-2.2,-1.,0.)*uTexel);
  sum += texture(uShadow,q+vec3(-1.,2.2,0.)*uTexel);
  sum += texture(uShadow,q+vec3(1.,-2.2,0.)*uTexel);
  return sum/6.;
}
vec3 display(vec3 c){ return pow(c,vec3(1./2.2)); }
`;

export const blockFragment = `#version 300 es
precision highp float;
in vec3 vNormal, vWorld;
in vec4 vShadow;
flat in vec3 vTone;
uniform vec3 uEye, uSun, uGround, uBlock, uOrange;
uniform vec2 uFog;
uniform float uFlat, uFloor;
out vec4 color;
${SHADOW}
void main(){
  vec3 n = normalize(vNormal), v = normalize(uEye-vWorld);
  float shade = lit(vShadow);
  float key = max(dot(n,uSun),0.)*shade;
  float sky = n.y*.5+.5;
  // Pale blocks in a blue room: sunlight shows their colour, shade takes on the room's.
  vec3 pale = uBlock*(.88+vTone.y*.24)*(1.+clamp(vTone.z,-2.5,3.5)*.09);
  vec3 c = pale*key*1.02 + uGround*(.3+.6*sky) + pale*.06*sky;
  c = mix(c, uOrange*(.5+.3*sky+key*.62), vTone.x);
  float gloss = pow(max(dot(n,normalize(uSun+v)),0.),42.)*shade;
  float edge = pow(1.-max(dot(n,v),0.),4.);
  c += mix(vec3(.6,.7,1.),vec3(1.,.75,.55),vTone.x)*(gloss*.22+edge*.05);
  float fog = smoothstep(uFog.x,uFog.y,distance(uEye,vWorld));
  fog = max(fog, smoothstep(33.,43.,abs(vWorld.x))*(1.-uFloor)); // the lake's banks, on very wide screens
  c = mix(c, uGround, fog*(1.-vTone.x));
  c = mix(c, uOrange, vTone.x*uFlat);
  color = vec4(display(c),1.);
}`;

export const floorVertex = `#version 300 es
precision highp float;
uniform mat4 uView, uProjection, uLight;
out vec4 vShadow;
void main(){
  vec2 p = vec2(gl_VertexID%2, gl_VertexID/2)*2.-1.;
  vec4 world = vec4(p.x*400., 0., p.y*400., 1.);
  vShadow = uLight*world;
  gl_Position = uProjection*uView*world;
}`;

export const floorFragment = `#version 300 es
precision highp float;
in vec4 vShadow;
uniform vec3 uGround;
uniform float uFloor;
out vec4 color;
${SHADOW}
void main(){
  float shade = 1.-(1.-lit(vShadow))*.5*uFloor;
  color = vec4(display(uGround*shade),1.);
}`;
