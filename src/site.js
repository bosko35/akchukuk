'use strict'
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v))

// Menü
const top_=$('.top'),burger=$('.burger')
const menu=open=>{top_.classList.toggle('open',open);burger.setAttribute('aria-expanded',open);burger.textContent=open?'Kapat':'Menü';document.body.style.overflow=open?'hidden':''}
burger.addEventListener('click',()=>menu(!top_.classList.contains('open')))
addEventListener('keydown',e=>{if(e.key==='Escape'&&top_.classList.contains('open')){menu(false);burger.focus()}})
matchMedia('(min-width:901px)').addEventListener('change',()=>menu(false))
addEventListener('pageshow',e=>{if(e.persisted)menu(false)})

// Görünüme girince beliren öğeler
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
$$('[data-r]').forEach(el=>io.observe(el))

// Paragrafı kelimelere böl
const ink=$('.ink p')
if(ink&&!still){const w=ink.textContent.trim().split(/\s+/);ink.replaceChildren(...w.flatMap((t,i)=>{const s=document.createElement('span');s.textContent=t;return i?[' ',s]:[s]}))}
const words=ink?$$('span',ink):[]

// Kaydırmaya bağlı hareketler, kare başına tek hesap
const files=$$('.file'),time=$('.time'),names=$('.names'),whos=$$('.who')
let queued=false
function frame(){
  queued=false
  const vh=innerHeight,max=document.documentElement.scrollHeight-vh
  top_.style.setProperty('--p',max>0?clamp(scrollY/max):0)
  if(still)return
  if(words.length){const r=ink.getBoundingClientRect(),p=clamp((vh*.85-r.top)/(r.height+vh*.35));words.forEach((w,i)=>w.classList.toggle('on',p*words.length>i))}
  files.forEach((f,i)=>{let s=0;for(let j=i+1;j<files.length;j++)s+=clamp(1-(files[j].getBoundingClientRect().top-f.getBoundingClientRect().top)/(vh*.7));f.style.setProperty('--s',s.toFixed(3))})
  if(time){const r=time.getBoundingClientRect();time.style.setProperty('--t',clamp(-r.top/(r.height-vh)).toFixed(4))}
  whos.forEach(w=>{const r=w.getBoundingClientRect();w.style.setProperty('--k',clamp((vh-r.top)/(vh+r.height)).toFixed(3))})
  if(names){const r=names.getBoundingClientRect(),p=clamp((vh-r.top)/r.height);[...names.children].forEach((s,i)=>s.style.setProperty('--f',clamp(p*1.5-i*.25).toFixed(3)))}
}
const queue=()=>{if(!queued){queued=true;requestAnimationFrame(frame)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);frame()

// İmlecin girdiği yön
$$('.btn').forEach(b=>b.addEventListener('pointerenter',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')}))
$$('.row').forEach(b=>['pointerenter','pointerleave'].forEach(t=>b.addEventListener(t,e=>{const r=b.getBoundingClientRect();b.style.setProperty('--from',e.clientY<r.top+r.height/2?'0%':'100%')})))

// Açılış: soyadların baş harfleri başlıktan kopup panellere büyür
const trio=$('.trio')
if(trio&&!still){
  const run=()=>{
    const ini=$$('.hero h1 em')
    $$('.pan').forEach((p,i)=>{
      const o={duration:1300,delay:250+i*140,easing:'cubic-bezier(.7,0,.15,1)',fill:'backwards'}
      p.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0)'}],{...o,duration:1000,delay:i*140})
      $('img',p).animate([{transform:'translateY(100%)'},{transform:'none'}],{...o,delay:850+i*140,duration:1100,easing:'cubic-bezier(.16,1,.3,1)'})
      $('i',p).animate([{opacity:0},{opacity:1}],{...o,delay:1500+i*140,duration:500})
      const b=$('b',p),B=b.getBoundingClientRect(),A=ini[i].getBoundingClientRect(),k=parseFloat(getComputedStyle(ini[i]).fontSize)/parseFloat(getComputedStyle(b).fontSize)
      b.animate([{transform:`translate(${A.left+A.width/2-B.left-B.width/2}px,${A.top+A.height/2-B.top-B.height/2}px) scale(${k})`},{transform:'none'}],o)
    })
  }
  let seen=false;try{seen=sessionStorage.akc;sessionStorage.akc=1}catch{}
  if(!seen)Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]).then(run)
}

// Alan adı, detay sayfasının başlığına dönüşür
$$('.chip,.row').forEach(a=>a.addEventListener('click',()=>{const t=$('strong',a)||a;t.style.viewTransitionName='alan';setTimeout(()=>t.style.viewTransitionName='',1500)}))

// Alan arama: Türkçe karakterli ya da karaktersiz yazılabilir
const q=$('#ara')
if(q){
  const fold=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  const items=$$('.grp li').map(li=>({li,w:fold(li.textContent).split(/[\s,-]+/),o:fold(li.dataset.o||'').split(/[\s,()-]+/)})),out=$('#sonuc')
  const filter=()=>{
    const k=fold(q.value.trim()).split(/\s+/),old=new Map(items.filter(i=>!i.li.hidden).map(i=>[i.li,i.li.getBoundingClientRect()]))
    let n=0;items.forEach(i=>{i.li.hidden=!k.every(w=>i.w.some(x=>x.startsWith(w))||w.length>3&&i.o.some(x=>x.startsWith(w)));if(!i.li.hidden)n++})
    $$('.grp').forEach(g=>g.hidden=!$('li:not([hidden])',g))
    $('.none').hidden=n>0;out.textContent=n+' alan'
    if(!still)items.forEach(({li})=>{if(li.hidden)return;const a=old.get(li),b=li.getBoundingClientRect(),e={duration:450,easing:'cubic-bezier(.16,1,.3,1)'}
      if(!a)li.animate([{opacity:0,transform:'scale(.85)'},{opacity:1,transform:'none'}],e)
      else if(a.left!==b.left||a.top!==b.top)li.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`},{transform:'none'}],e)})
    queue()
  }
  q.addEventListener('input',filter);if(q.value)filter()
}

// Adres kopyalama
const cp=$('#kopyala')
if(cp)cp.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText(cp.dataset.t)}catch{ok=false}
  cp.textContent=ok?'Adres kopyalandı':'Kopyalanamadı, adresi seçin';setTimeout(()=>cp.textContent='Adresi kopyala',2500)})

// Form hiçbir yere veri göndermez, ziyaretçinin e-posta programında taslak açar
const form=$('#form')
if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form)
  const body=`${d.get('mesaj')}\n\n${d.get('ad')}\n${d.get('tel')||''}`.trim()
  location.href=`mailto:${form.dataset.to}?subject=${encodeURIComponent(d.get('konu')+(d.get('alan')?' - '+d.get('alan'):''))}&body=${encodeURIComponent(body)}`
  $('#durum').textContent='E-posta programınızda bir taslak açılmış olmalı. Mesajınız, siz oradan gönderdiğinizde bize ulaşır. Taslak açılmadıysa '+form.dataset.to+' adresine yazabilirsiniz.'})
