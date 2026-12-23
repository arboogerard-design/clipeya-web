// La obra se construye con el scroll. Posiciones de cursores y marcos en % de la IMAGEN, para que sigan al edificio en cualquier pantalla.
const C=window.OBRA,$=s=>document.querySelector(s),obra=$('.obra'),cv=$('canvas'),cx=cv.getContext('2d'),F=[],q=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,sua=t=>t*t*(3-2*t);
let W,H,caja={x:0,y:0,w:1,h:1},obj=0,p=0,pint=-1;
function medir(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=$('.fija').clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);pint=-1;leer()}
function leer(){const r=obra.getBoundingClientRect();obj=lim(-r.top/(r.height-H))}
function encaje(t){const mv=W<=760,ah=mv?H*.66:Math.max(H,W*9/16),aw=ah*16/9;const f=mv?mix(C.movil[0],C.movil[1],t):.5;
  return{w:aw,h:ah,x:mv?lim(W/2-aw*f,W-aw,0):(W-aw)/2,y:mv?H-ah:(H-ah)*.5}}
function cuadro(i){for(let k=0;k<C.n;k++){const a=F[i-k],b=F[i+k];if(a&&a.ok)return a;if(b&&b.ok)return b}}
function carga(){let n=0;const orden=[...Array(C.n).keys()].sort((a,b)=>(a%8?1:0)-(b%8?1:0)||a-b);const sig=()=>{const i=orden[n++];if(i===undefined)return;const m=new Image;m.onload=()=>{m.ok=1;F[i]=m;pint=-1;sig()};m.onerror=sig;m.src=C.dir+String(i+1).padStart(3,'0')+'.webp'};for(let k=0;k<6;k++)sig()}
const cur=C.agentes.map(a=>{const e=document.createElement('div');e.className='cur';e.style.setProperty('--c',a.c);e.innerHTML='<svg viewBox="0 0 22 22"><path d="M3 2l15 7-6.6 2.2L8.6 18z" fill="'+a.c+'" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><span></span>';$('.fija').append(e);
  const m=document.createElement('div');m.className='marco';m.style.setProperty('--c',a.c);m.innerHTML='<i></i><i></i><i></i><i></i>';$('.fija').append(m);return{e,m,s:e.lastChild,a}});
const pasos=[...document.querySelectorAll('.p')],pan=[...document.querySelectorAll('.pan')];
const vis=(x,a,b,g=.03)=>Math.min(a<=0?1:lim((x-a)/g),b>=1?1:lim((b-x)/g));
function pinta(ts){p=q?obj:p+(obj-p)*.16;if(Math.abs(obj-p)<.0004)p=obj;
  const t=lim(p/C.fin),i=Math.round(t*(C.n-1));caja=encaje(t);
  if(i!==pint||1){const m=cuadro(i);if(m){cx.fillStyle=C.cielo;cx.fillRect(0,0,W,H);cx.drawImage(m,caja.x,caja.y,caja.w,caja.h);
    if(W<=760){const g=cx.createLinearGradient(0,caja.y,0,caja.y+caja.h*.22);g.addColorStop(0,C.cielo);g.addColorStop(1,C.cielo+'00');cx.fillStyle=g;cx.fillRect(0,caja.y-1,W,caja.h*.22+1)}pint=i}}
  pasos.forEach(e=>{const v=vis(p,+e.dataset.a,+e.dataset.b);e.style.opacity=v;e.style.visibility=v?'visible':'hidden';e.style.transform=`translateY(${(1-v)*14}px)`});
  pan.forEach(e=>{const v=sua(vis(p,+e.dataset.a,+e.dataset.b,.045));e.style.opacity=lim(v*1.6);e.style.visibility=v>.01?'visible':'hidden';e.style.transform=`scale(${mix(.16,1,v)})`;const d=e.querySelector('video');if(d){if(v>.3&&d.paused)d.play().catch(()=>{});if(v<.05&&!d.paused)d.pause()}});
  const puestas=[];cur.forEach(({e,m,s,a},k)=>{const K=a.k;let j=0;while(j<K.length-2&&p>K[j+1][0])j++;const A=K[j],B=K[Math.min(j+1,K.length-1)],u=sua(lim((p-A[0])/((B[0]-A[0])||1)));
    const v=vis(p,K[0][0],K[K.length-1][0]);const bx=q?0:Math.sin(ts/900+k*2.1)*5,by=q?0:Math.cos(ts/1100+k*1.7)*4;
    const x=caja.x+mix(A[1],B[1],u)/100*caja.w+bx,y=caja.y+mix(A[2],B[2],u)/100*caja.h+by;s.textContent=u<.5?A[3]:B[3];
    let yy=lim(y,70,H-60);if(W<=760&&v>.05){for(let n=0;n<4;n++){const o=puestas.find(o=>Math.abs(o-yy)<36);if(o===undefined)break;yy=o+36.5}puestas.push(yy)}e.style.opacity=v;const an=s.offsetWidth+20;e.style.transform=`translate(${lim(x,8,W-an-8)}px,${yy}px)`;
    const z=(a.z||[]).find(z=>p>=z[0]&&p<=z[1]);if(z){m.style.opacity=vis(p,z[0],z[1],.015)*.9;m.style.left=caja.x+z[2]/100*caja.w+'px';m.style.top=caja.y+z[3]/100*caja.h+'px';m.style.width=z[4]/100*caja.w+'px';m.style.height=z[5]/100*caja.h+'px'}else m.style.opacity=0});
  requestAnimationFrame(pinta)}
addEventListener('scroll',leer,{passive:true});addEventListener('resize',medir);medir();carga();requestAnimationFrame(pinta);
