(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// page transitions
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(a.target||e.ctrlKey||e.metaKey)return;e.preventDefault();document.body.classList.add('leave');setTimeout(()=>location.href=a.href,330)}));
addEventListener('pageshow',e=>{if(e.persisted)document.body.classList.remove('leave')});
// floating hearts / butterflies / sparkles
const fx=$('#fx'),em=['💗','💖','🦋','✨','⭐','💜','🌸'];
const lite=matchMedia('(max-width:760px)').matches;
function spawn(){const s=document.createElement('span');s.className='fl';s.textContent=em[Math.random()*em.length|0];
s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*22}px;animation-duration:${7+Math.random()*7}s;--dx:${(Math.random()-.5)*160}px;--r:${(Math.random()-.5)*90}deg`;
fx.appendChild(s);setTimeout(()=>s.remove(),15000)}
setInterval(spawn,lite?900:500);for(let i=0;i<6;i++)setTimeout(spawn,i*150);
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.12+'s';io.observe(el)});
// animated title letters
$$('.title').forEach(t=>{const txt=t.textContent;t.innerHTML='';[...txt].forEach((c,i)=>{const s=document.createElement('span');s.textContent=c===' '?'\u00a0':c;s.style.animationDelay=i*.05+'s';t.appendChild(s)})});
// typing
function type(el,text,speed,done){const ch=Array.from(text);let i=0;el.classList.add('caret');
(function t(){el.firstChild.nodeValue=ch.slice(0,++i).join('');if(i<ch.length)setTimeout(t,speed);else{el.classList.remove('caret');done&&done()}})()}
// letter
const env=$('#env');if(env){const paper=$('#paper'),txt=paper.dataset.t;let used=0;
const go=()=>{if(used)return;used=1;env.classList.add('open');$('.hint').style.display='none';
setTimeout(()=>{paper.classList.add('show');
const holder=$('#txt');holder.appendChild(document.createTextNode(''));type(holder,txt,35)},900)};env.addEventListener('click',go)}
// gift
const gift=$('#gift');if(gift){let used=0;gift.addEventListener('click',()=>{if(used)return;used=1;$('.gift').classList.add('open');$('.label').style.display='none';
confetti(110);setTimeout(()=>{const m=$('#msg');m.classList.add('show');const b=$('#mb');b.appendChild(document.createTextNode(''));
type(b,m.dataset.t,38,()=>{$('.final').classList.add('show');confetti(60)})},1100)})}
function confetti(n){const c=['#ff7eb6','#b99cff','#ffd9a0','#9fe3e0','#fff'];for(let i=0;i<n;i++){const d=document.createElement('i');d.className='cf';
d.style.cssText=`left:${Math.random()*100}%;width:${6+Math.random()*8}px;height:${10+Math.random()*10}px;background:${c[i%5]};border-radius:${Math.random()>.5?'50%':'2px'};animation-duration:${2.5+Math.random()*2.5}s;animation-delay:${Math.random()*.6}s;--dx:${(Math.random()-.5)*300}px`;
document.body.appendChild(d);setTimeout(()=>d.remove(),6000)}for(let i=0;i<14;i++)spawn()}
})();
