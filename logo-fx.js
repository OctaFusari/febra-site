/* Febra — logo che emerge dalle fiamme (WebGL). Usa media/logo-letters.png e media/logo-field.png */
window.FebraLogo=function(canvas,opts){
  opts=opts||{};
  const gl=canvas.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});
  if(!gl)return null;
  const VS=`attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
  const FS=`precision highp float;
varying vec2 v;uniform sampler2D uL,uF;uniform float uT,uE,uH;uniform vec2 uA;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
vec3 ramp(float h){
 vec3 c=mix(vec3(.6,.03,.03),vec3(.95,.1,.05),smoothstep(.04,.2,h));
 c=mix(c,vec3(1.,.3,.06),smoothstep(.18,.38,h));
 c=mix(c,vec3(1.,.52,.1),smoothstep(.36,.56,h));
 c=mix(c,vec3(1.,.76,.3),smoothstep(.55,.76,h));
 c=mix(c,vec3(1.,.95,.78),smoothstep(.78,.97,h));
 return c;}
void main(){
 float t=uT;
 float e=clamp(uE,0.,1.);
 float rise=1.-smoothstep(.2,.95,e);rise=rise*rise;
 vec2 lv=v-vec2(0.,rise*.07);
 vec2 uv=lv;
 float ign=smoothstep(0.,.45,e);
 float boost=1.+(1.-smoothstep(.3,1.,e))*.55+uH*.35;
 /* distorsione orizzontale morbida che sale, più forte lontano dalle lettere */
 vec3 f0=texture2D(uF,uv).rgb;
 float far=1.-clamp(max(f0.r,f0.g)*1.2,0.,1.);
 float w1=fbm(vec2(uv.x*6.,uv.y*4.+t*1.1))-.5;
 float w2=fbm(vec2(uv.x*6.+7.,uv.y*4.-t*.9))-.5;
 vec2 du=vec2(w1*.022*(.35+far),0.);vec2 dd=vec2(w2*.02*(.35+far),0.);
 float U=texture2D(uF,uv+du).r;
 float D=texture2D(uF,uv+dd).g;
 float G=texture2D(uF,uv+du*.5).b;
 /* lingue di fuoco: colonne che salgono (sopra) e colano (sotto) */
 /* colonne verticali stabili (come nel logo) che respirano */
 float cA=fbm(vec2(uv.x*18.,t*.22));
 float cB=fbm(vec2(uv.x*18.+11.,t*.18));
 float colU=mix(.12,1.,smoothstep(.36,.66,cA));
 float colD=mix(.1,1.,smoothstep(.38,.68,cB));
 /* lunghezza delle lingue che cambia salendo / colando */
 float lu=fbm(vec2(uv.x*18.,uv.y*1.4+t*1.15));
 float ld=fbm(vec2(uv.x*18.+4.,uv.y*1.3-t*.8));
 float up=pow(U,mix(2.4,.62,smoothstep(.25,.75,lu))/boost)*colU;
 float dn=pow(D,mix(2.6,.7,smoothstep(.25,.75,ld))/boost)*colD;
 float core=max(up,dn);
 float h=(core*1.0+G*.2)*ign;
 h*=1.-.3*smoothstep(.55,1.,G);
 h*=smoothstep(0.,.14,v.y)*smoothstep(1.,.86,v.y)*smoothstep(0.,.05,v.x)*smoothstep(1.,.95,v.x);
 h=clamp(h,0.,1.);
 float L=texture2D(uL,lv).r;
 h=mix(h,(G*.5+.12)*ign,L);
 vec3 fire=ramp(h);float fa=smoothstep(.035,.32,h);
 /* lettere: si accendono dal basso con un fronte incandescente */
 float nz=(fbm(vec2(lv.x*9.,lv.y*6.+t*.4))-.5)*.16;
 float F=mix(.98,.02,smoothstep(.22,.85,e));
 float vis=smoothstep(F-.015,F+.015,lv.y+nz);
 float edge=exp(-abs(lv.y+nz-F)*38.)*(1.-smoothstep(.8,.9,e));
 float warm=(fbm(uv*vec2(30.,12.)+t*.15)-.5)*.12;
 vec3 lc=mix(vec3(1.,.985,.95),vec3(1.,.86,.62),clamp(warm+.06+(1.-smoothstep(.55,1.,e))*.7,0.,1.));
 lc=mix(lc,vec3(1.,.72,.25),edge);
 lc=mix(lc,vec3(1.,.84,.6),clamp(core-.75,0.,.25)*.5*smoothstep(.3,.7,lu));
 float la=L*vis;
 vec3 c=fire*fa*(1.-la)+lc*la;
 float a=fa*(1.-la)+la;
 c+=vec3(1.,.55,.15)*edge*L*.6*(1.-la);a=max(a,edge*L*.6);
 gl_FragColor=vec4(c,a)*smoothstep(0.,.12,e);
}`;
  function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const U={};['uL','uF','uT','uE','uH','uA'].forEach(n=>U[n]=gl.getUniformLocation(pr,n));
  function tex(img,unit){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  const load=s=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=s});
  const st={e:0,h:0,hov:0,on:true,t0:0,run:false,dur:opts.duration||3200};
  function size(){const r=canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);let w=Math.round(r.width*d),h=Math.round(r.height*d);const k=Math.min(1,1900/w);w=Math.round(w*k);h=Math.round(h*k);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h)}
  function draw(t){
    size();gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.uT,t/1000);gl.uniform1f(U.uE,st.e);st.h+=(st.hov-st.h)*.06;gl.uniform1f(U.uH,st.h);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  function frame(t){if(!st.run)return;if(st.on){st.e=Math.min(1,(t-st.t0)/st.dur);draw(t);if(st.e>.6&&opts.onLit&&!st.lit){st.lit=1;opts.onLit()}}requestAnimationFrame(frame)}
  return Promise.all([load(opts.letters||'media/logo-letters.png'),load(opts.field||'media/logo-field.png')]).then(([l,f])=>{
    tex(l,0);tex(f,1);gl.uniform1i(U.uL,0);gl.uniform1i(U.uF,1);
    const api={
      start(){st.t0=performance.now();if(opts.still){st.e=1;draw(4200);opts.onLit&&opts.onLit();return}st.run=true;requestAnimationFrame(frame)},
      visible(v){st.on=v},hover(v){st.hov=v?1:0},
      redraw(){if(opts.still)draw(4200)}
    };
    return api;
  });
};
