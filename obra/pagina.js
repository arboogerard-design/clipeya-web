// Resto de la página: el escaparate cambia con la fila que lees; los vídeos solo corren si se ven; el formulario abre WhatsApp y no guarda nada.
(()=>{const A=[...document.querySelectorAll('.fila')],V=document.querySelector('.vent');
A.forEach((f,i)=>V.append(f.querySelector('figure').cloneNode(true)));
const c=document.createElement('div');c.className='cur';c.setAttribute('aria-hidden','true');c.innerHTML='<svg viewBox="0 0 22 22"><path d="M3 2l15 7-6.6 2.2L8.6 18z" fill="var(--c)" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></svg><span></span>';V.append(c);
const F=[...V.querySelectorAll('figure')],P=[[.62,.3],[.2,.64],[.7,.7],[.34,.24],[.6,.55],[.25,.4]],K=['#ffb454','#7fd1ff','#b7f07a','#ff9ecf'];let ya=-1;
function pon(i){if(i===ya)return;ya=i;A.forEach((f,k)=>f.classList.toggle('on',k===i));F.forEach((f,k)=>{f.classList.toggle('on',k===i);const v=f.querySelector('video');if(v)k===i?v.play().catch(()=>{}):v.pause()});
 c.style.setProperty('--c',K[i%4]);c.lastChild.textContent=A[i].dataset.quien;const r=V.getBoundingClientRect(),p=P[i%6];c.style.transform=`translate(${p[0]*r.width}px,${p[1]*r.height}px)`}
const barra=document.querySelector('.barra'),obra=document.querySelector('.obra');
function mira(){let m=1e9,j=0;A.forEach((f,i)=>{const r=f.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<m){m=d;j=i}});if(innerWidth>760&&m<innerHeight)pon(j);barra.classList.toggle('llena',obra.getBoundingClientRect().bottom<90)}
addEventListener('scroll',mira,{passive:true});addEventListener('resize',()=>{ya=-1;mira()});mira();
const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting?x.target.play().catch(()=>{}):x.target.pause()),{threshold:.35});A.forEach(f=>{const v=f.querySelector('video');if(v&&innerWidth<=760)o.observe(v)});
document.querySelector('.fin form').addEventListener('submit',e=>{e.preventDefault();const t=e.target.elements.texto,v=t.value.trim();if(!v){t.focus();return}window.open('https://wa.me/'+e.target.dataset.wa+'?text='+encodeURIComponent(e.target.dataset.hola+v),'_blank','noopener')})})();
