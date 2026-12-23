// Kullanım: node build.mjs  ->  site/ klasörünü üretir (bağımlılık yok)
import {readFileSync,writeFileSync,mkdirSync,rmSync,cpSync} from 'node:fs'
const R=new URL('.',import.meta.url),D=p=>new URL(p,R)
const alanlar=JSON.parse(readFileSync(D('src/alanlar.json'),'utf8'))
const B={tel:['+90 543 660 99 91','+90 536 363 05 99'],mail:'info@akchukuk.com',adres:['Atatürk Mah. Ataşehir Bulvarı','42 Ada Gardenya 7/1 Blok, Kat 18, Daire 108','34758 Ataşehir, İstanbul'],saat:'Pazartesi - Cuma, 09.00 - 18.00'}
// Portre seti: 'takim' (üçü aynı takım elbise) ya da 'gemini' (kendi kıyafetleri)
const foto='takim'
// Harita: büronun Google Haritalar'daki kendi kaydı (AKC Hukuk Bürosu)
const harita='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010!2d29.1282918!3d40.9932561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac98ae1e4f85f%3A0x2782fde50054100a!2sAKC%20Hukuk%20B%C3%BCrosu!5e0!3m2!1str!2str'
const telh=t=>'tel:'+t.replace(/ /g,'')
const ekip=[
 {id:'alagoz',h:'A',ad:'Alpertunga ALAGÖZ',un:'Av. Arb.',mail:'alperalagoz@akchukuk.com',lis:['İstanbul Üniversitesi Hukuk Fakültesi','2013 - 2017']},
 {id:'kir',h:'K',ad:'Eren KIR',un:'Av.',mail:'eren@akchukuk.com',lis:['İstanbul Üniversitesi Hukuk Fakültesi','2013 - 2017']},
 {id:'can',h:'C',ad:'M. Buğra CAN',un:'Av. Arb.',mail:'mubugracan@akchukuk.com',lis:['Doğuş Üniversitesi Hukuk Fakültesi','2013 - 2017']}]
const avukat=[{id:'aycicek-takim',ad:'Ahmet AYÇİÇEK',mail:'ahmet@akchukuk.com',lis:['İstanbul Üniversitesi Hukuk Fakültesi','2018 - 2022']}]
const stajyer=[{id:'aydin',ad:'M. Suat AYDIN',mail:'mehmetsuat@akchukuk.com',lis:['MEF Üniversitesi Hukuk Fakültesi','2020 - 2026']},{id:'kaya',ad:'Özge KAYA',mail:'ozgekaya@akchukuk.com',lis:['Anadolu Üniversitesi Hukuk Fakültesi','2020 - 2026']}]
// Fotoğrafın üzerinde (dokunmatik ekranda adın altında) görünen bilgiler
const kim=e=>`<dl class="kim" tabindex="0"><div><dt>Bağlı Bulunduğu Baro</dt><dd>İstanbul Barosu</dd></div><div><dt>Lisans</dt><dd>${e.lis.join('<br>')}</dd></div></dl>`
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const ok='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M3 16h25M18 6l10 10-10 10"/></svg>'
const mask=t=>t.split(' ').map((w,i)=>`<span class="mask" style="--n:${i}"><span>${esc(w)}</span></span>`).join(' ')
const sayfalar=[['about.html','Hakkımızda'],['team.html','Ekibimiz'],['practice-areas.html','Faaliyet Alanları'],['career.html','Kariyer'],['contact.html','İletişim']]
const adimlar=[
 ['Analiz','Hukuki analiz ve risk değerlendirmesi','Dosya önce okunur. Hukuki durum ve olası riskler birlikte ele alınır.','#2b5288'],
 ['Uyum','Güncel mevzuat takibi ve uyum süreçleri','Konuyu ilgilendiren güncel mevzuat izlenir, gereken uyum adımları belirlenir.','#21426f'],
 ['Çözüm','Alternatif çözüm yöntemleri ve dava','Uyuşmazlığın dava yoluyla mı, alternatif yöntemlerle mi ele alınacağı değerlendirilir.','#183155'],
 ['Takip','Her aşamada takip ve yönlendirme','Süreç boyunca dosya takip edilir, müvekkil her aşamada bilgilendirilir.','var(--navy)']]
const dosyalar=(h='h2')=>`<section class="files sec wrap"><div class="files-g"><div class="files-h"><${h}>Bir dosya nasıl ilerler?</${h}><p class="lead">Konu ne olursa olsun, çalışma dört adımda yürür.</p></div>
<ol class="stack">${adimlar.map(([t,b,p,c],i)=>`<li class="file dark" data-tab="${t}" style="--i:${i};--bg:${c}"><div><h3>${b}</h3><p>${p}</p></div></li>`).join('')}</ol></div></section>`
const ara=r=>`<section class="call dark sec wrap"><div class="call-g"><div><h2>Görüşme için arayın</h2><div class="tels">${B.tel.map(t=>`<a class="tel" href="${telh(t)}">${t}</a>`).join('')}</div></div>
<address><p>${B.adres.join('<br>')}</p><p>${B.saat}</p><p><a href="mailto:${B.mail}">${B.mail}</a></p></address></div></section>`

function sayfa(yol,baslik,aciklama,govde,{cagri=true}={}){
 const r=yol.includes('/')?'../':yol==='404.html'?'/':''
 const html=`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(baslik)}</title><meta name="description" content="${esc(aciklama)}"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="${r}img/ikon.svg" type="image/svg+xml">
<link rel="preload" href="${r}fonts/archivo-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${r}style.css"></head><body>
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="top"><a class="brand" href="${r}index.html"${yol==='index.html'?' aria-current="page"':''}>AKC Hukuk</a>
<button class="burger" type="button" aria-expanded="false" aria-controls="menu">Menü</button>
<nav id="menu" aria-label="Ana menü"><ul>${sayfalar.map(([u,t])=>`<li><a href="${r+u}"${u===yol?' aria-current="page"':''}>${t}</a></li>`).join('')}</ul></nav><div class="bar" aria-hidden="true"></div></header>
<main id="icerik">${govde}${cagri?ara(r):''}</main>
<footer class="foot dark"><div class="foot-g wrap"><p>AKC Hukuk<br>${B.adres[2]}</p><ul>${sayfalar.map(([u,t])=>`<li><a href="${r+u}">${t}</a></li>`).join('')}</ul></div>
<div class="names" aria-hidden="true"><span>Alagöz</span><span>Kır</span><span>Can</span></div></footer>
<script src="${r}site.js" defer onerror="document.documentElement.classList.remove('js')"></script></body></html>`
 writeFileSync(D('site/'+yol),html)
}

rmSync(D('site/'),{recursive:true,force:true});mkdirSync(D('site/areas/'),{recursive:true})
for(const f of ['fonts/archivo-latin-wght-normal.woff2','fonts/archivo-latin-ext-wght-normal.woff2',...ekip.map(e=>`img/${e.id}-${foto}.webp`),...[...avukat,...stajyer].map(e=>`img/${e.id}.webp`),'style.css','site.js'])cpSync(D('src/'+f),D('site/'+f),{recursive:true})
writeFileSync(D('site/img/ikon.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#10213c" d="M0 0h48v48H0z"/><path fill="#fff" d="M9 10h6v28H9zM21 10h6v28h-6zM33 10h6v28h-6z"/></svg>')

sayfa('index.html','AKC Hukuk','AKC Hukuk, İstanbul Ataşehir. Avukatlık ve hukuki danışmanlık.',`
<section class="hero"><div class="hero-t"><h1><span><em style="font-style:normal">A</em>lagöz,</span><span><em style="font-style:normal">K</em>ır,</span><span><em style="font-style:normal">C</em>an.</span></h1>
<div><p class="lead">AKC Hukuk, 2019'da İstanbul'da kurulan, avukatlık ve hukuki danışmanlık hizmeti veren bağımsız bir hukuk bürosudur.</p><div class="btns"><a class="btn" href="contact.html">İletişime geçin</a><a class="btn line" href="practice-areas.html">Faaliyet Alanları</a></div></div></div>
<div class="trio">${ekip.map(e=>`<a class="pan" href="team.html#${e.id}"><span class="sah"><b aria-hidden="true">${e.h}</b><img src="img/${e.id}-${foto}.webp" alt="" style="view-transition-name:p-${e.id}"></span><i>${e.un} ${e.ad}</i></a>`).join('')}</div></section>
<section class="ink sec wrap"><p>Müvekkillerimizle güvene dayalı, şeffaf ve uzun vadeli ilişkiler kurarız. Ülkemizdeki ve dünyadaki hukuki ve ekonomik gelişmeleri yakından izler, her dosyaya çözüm odaklı yaklaşırız.</p></section>
<section class="wrap" style="padding-bottom:clamp(80px,11vw,170px)"><h2 data-r>Faaliyet Alanlarımız</h2><div class="rows">${alanlar.slice(0,6).map(a=>`<a class="row" href="areas/${a.slug}.html"><strong>${a.ad}</strong><span>${a.ozet}</span>${ok}</a>`).join('')}</div>
<p class="after"><a class="btn line" href="practice-areas.html">${alanlar.length} alanın tümünü görün</a></p></section>
${dosyalar()}`)

sayfa('about.html','Hakkımızda - AKC Hukuk','AKC Hukuk hakkında: vizyon, misyon, değerler ve büronun kısa tarihi.',`
<section class="ph wrap field dark"><h1>${mask('Bağımsız bir hukuk bürosu')}</h1><p class="lead" data-r>2019'da İstanbul'da kurulduk. 2024'ten bu yana Ataşehir'deki ofisimizde çalışıyoruz.</p></section>
<section class="time dark"><div class="time-s"><h2>Kısa tarihimiz</h2><ol class="track">${[['2019','Kuruluş','Büromuz İstanbul\'da hizmet vermeye başladı.'],['2024','Ataşehir ofisi','Ataşehir\'deki yeni ofisimize taşındık.'],['2025','Çevrim içi görüşme','Telefon ve video konferansla uzaktan danışmanlık vermeye başladık.']].map(([y,h,p])=>`<li><b>${y}</b><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol><div class="rail" aria-hidden="true"><i></i></div></div></section>
<section class="sec wrap two"><div data-r><h2>Vizyonumuz</h2><p>Hukuki hizmeti uluslararası standartlarda sunmak ve müvekkillerimizin güvendiği bir hukuk bürosu olmayı sürdürmek.</p></div><div data-r style="--n:1"><h2>Misyonumuz</h2><p>Müvekkillerimizin hukuki ihtiyaçlarını pratik çözümlerle karşılamak, haklarını etik kurallara bağlı kalarak korumak ve temsil etmek.</p></div></section>
<section class="wrap" style="padding-bottom:clamp(80px,11vw,170px)"><h2 data-r>Değerlerimiz</h2><ul class="vals">${[['Adalet','Her müvekkilimizin hakkını adil bir yaklaşımla koruruz.'],['Güven','Şeffaf ve uzun vadeli ilişkiler kurarız.'],['Yenilikçilik','Hukuk alanındaki gelişmeleri takip ederiz.'],['İş birliği','Dosyaları ekip olarak ele alırız.']].map(([h,p],i)=>`<li data-r style="--n:${i}"><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></section>`)

const kisiler=(baslik,unvan,l)=>`<section class="wrap staj"><h2 data-r>${baslik}</h2><div>${l.map((e,i)=>`<article id="${e.id.split('-')[0]}" data-r style="--n:${i}"><figure><img src="img/${e.id}.webp" width="900" height="900" loading="lazy" alt="${e.ad}"></figure><h3>${e.ad}</h3><p>${unvan}</p>${kim(e)}${e.mail?`<a class="posta" href="mailto:${e.mail}"><span>${e.mail.replace('@','<wbr>@')}</span>${ok}</a>`:''}</article>`).join('')}</div></section>`
sayfa('team.html','Ekibimiz - AKC Hukuk','AKC Hukuk avukatları: Alpertunga ALAGÖZ, Eren KIR, M. Buğra CAN ve Ahmet AYÇİÇEK; stajyer avukatlar M. Suat AYDIN ve Özge KAYA.',`
<section class="ph wrap field dark"><h1>${mask('Ekibimiz')}</h1></section>
<div class="wrap ekip">${ekip.map(e=>`<section class="who" id="${e.id}"><figure><b aria-hidden="true">${e.h}</b><img src="img/${e.id}-${foto}.webp" alt="${e.un} ${e.ad}" style="view-transition-name:p-${e.id}"></figure>
<h2>${e.ad}</h2><p class="rol">${e.un==='Av.'?'Avukat':'Avukat ve Arabulucu'}</p>${kim(e)}${e.mail?`<a class="posta" href="mailto:${e.mail}"><span>${e.mail.replace('@','<wbr>@')}</span>${ok}</a>`:''}</section>`).join('')}</div>
${kisiler('Avukatlar','Avukat',avukat)}
${kisiler('Stajyer Avukatlar','Stajyer Avukat',stajyer)}`)

sayfa('practice-areas.html','Faaliyet Alanları - AKC Hukuk','AKC Hukuk bürosunun faaliyet gösterdiği alanlar.',`
<section class="ph wrap field dark"><h1>${mask('Faaliyet Alanlarımız')}</h1></section>
<ul class="wrap alan">${alanlar.map((a,i)=>`<li data-r style="--n:${i%3}"><a href="areas/${a.slug}.html"><h2>${a.ad}</h2><p>${a.ozet}</p>${ok}</a></li>`).join('')}</ul>`)

const isler=[['Hukuki danışmanlık ve mütalaa','Sorunuza sözlü ya da yazılı hukuki görüş.'],['Sözleşme ve belge hazırlama','Metinlerin yazılması, incelenmesi ve düzeltilmesi.'],['Yasal uyum süreçleri','İşleyişin yürürlükteki mevzuata uygun hale getirilmesi.'],['Uyuşmazlık çözümü ve dava takibi','Müzakere, arabuluculuk ve yargı aşamaları.'],['Risk analizi ve önleyici hukuki destek','Uyuşmazlık doğmadan önce olası risklerin belirlenmesi.']]
alanlar.forEach((a,i)=>{const oz=a.ozet,rel=[1,2,3,4,5].map(k=>alanlar[(i+k)%alanlar.length])
 sayfa(`areas/${a.slug}.html`,`${a.ad} - AKC Hukuk`,oz,`
<section class="ph wrap field dark"><a class="back" href="../practice-areas.html">Tüm Faaliyet Alanları</a><h1 class="long">${a.ad}</h1><p class="lead">${esc(oz)}</p></section>
<section class="sec wrap split"><h2 data-r>Bu alanda neler yapıyoruz?</h2><ul class="svc">${isler.map(([t,d],n)=>`<li data-r style="--n:${n}"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul></section>
${dosyalar()}
<section class="sec wrap split"><h2 data-r>Diğer alanlar</h2><div class="rel">${rel.map(x=>`<a class="chip" href="${x.slug}.html">${x.ad}</a>`).join('')}</div></section>`)})

sayfa('contact.html','İletişim - AKC Hukuk','AKC Hukuk iletişim bilgileri: adres, telefon, e-posta ve çalışma saatleri.',`
<section class="con"><div class="con-a dark"><h1>${mask('İletişim')}</h1><dl><div><dt>Telefon</dt>${B.tel.map(t=>`<dd><a href="${telh(t)}">${t}</a></dd>`).join('')}</div><div><dt>E-posta</dt><dd><a href="mailto:${B.mail}">${B.mail}</a></dd></div><div><dt>Adres</dt><dd>${B.adres.join('<br>')}</dd><dd><button class="btn line" id="kopyala" type="button" data-t="${B.adres.join(', ')}">Adresi kopyala</button></dd></div><div><dt>Çalışma saatleri</dt><dd>${B.saat}</dd></div></dl></div>
<div class="con-f"><h2>Bize yazın</h2><form id="form" data-to="${B.mail}" action="mailto:${B.mail}" method="post" enctype="text/plain">
<label for="f-ad">Ad soyad<input id="f-ad" name="ad" autocomplete="name" required></label><label for="f-tel">Telefon (isteğe bağlı)<input id="f-tel" name="tel" type="tel" autocomplete="tel"></label>
<label for="f-konu">Konu<select id="f-konu" name="konu"><option>Hukuki danışmanlık</option><option>Randevu talebi</option><option>Bilgi talebi</option><option>Diğer</option></select></label>
<label for="f-alan">Hukuk alanı (isteğe bağlı)<select id="f-alan" name="alan"><option value="">Seçiniz</option>${alanlar.map(a=>`<option>${a.ad}</option>`).join('')}</select></label>
<label class="w" for="f-mesaj">Mesajınız<textarea id="f-mesaj" name="mesaj" required></textarea></label>
<p class="note w">Bu form e-posta programınızda bir taslak hazırlar. Bilgileriniz bu sitede saklanmaz.</p><div class="w"><button class="btn" type="submit">E-posta taslağını aç</button></div><p class="w" id="durum" role="status"></p></form></div></section>
<section class="yer wrap"><div class="yer-h"><h2 data-r>Ofisimizin yeri</h2><p>Gardenya 7/1 Blok, Kat 18, Daire 108<br>Ataşehir, İstanbul</p></div><iframe src="${harita}" title="Google Haritalar: AKC Hukuk Bürosu, Ataşehir" loading="lazy" allowfullscreen></iframe></section>
<section class="sec wrap split"><h2 data-r>Sık sorulanlar</h2><div>${[['Uzaktan görüşme yapabilir miyiz?','Evet. Telefon veya video konferans yoluyla uzaktan danışmanlık veriyoruz.'],['Hangi dillerde görüşebilirim?','Türkçenin yanında İngilizce, Almanca ve Fransızca görüşebilirsiniz.']].map(([s,c])=>`<details><summary>${s}</summary><p>${c}</p></details>`).join('')}</div></section>`,{cagri:false})

sayfa('career.html','Kariyer - AKC Hukuk','AKC Hukuk ekibine katılmak isteyen avukat ve stajyer avukatlar için başvuru bilgileri.',`
<section class="con kar"><div class="con-a dark"><h1>${mask('Kariyer')}</h1><p class="lead">Ekip çalışmasına önem veren, öğrenmeye açık ve özenli çalışan meslektaşlarımızla tanışmak isteriz.</p>
<dl><div><dt>Özgeçmişinizi gönderin</dt><dd><a href="mailto:${B.mail}?subject=${encodeURIComponent('Kariyer başvurusu')}">${B.mail}</a></dd></div></dl></div>
<div class="con-f"><h2>Başvuru yapın</h2><form id="form" data-to="${B.mail}" action="mailto:${B.mail}" method="post" enctype="text/plain">
<label for="f-ad">Ad soyad<input id="f-ad" name="ad" autocomplete="name" required></label><label for="f-tel">Telefon<input id="f-tel" name="tel" type="tel" autocomplete="tel" required></label>
<label class="w" for="f-konu">Başvuru türü<select id="f-konu" name="konu"><option>Avukat başvurusu</option><option>Stajyer avukat başvurusu</option><option>Diğer kariyer başvurusu</option></select></label>
<label class="w" for="f-mesaj">Kendinizden kısaca söz edin<textarea id="f-mesaj" name="mesaj" required></textarea></label>
<p class="note w">Bu form e-posta programınızda bir taslak hazırlar. Göndermeden önce özgeçmişinizi taslağa ekleyin. Bilgileriniz bu sitede saklanmaz.</p><div class="w"><button class="btn" type="submit">E-posta taslağını aç</button></div><p class="w" id="durum" role="status"></p></form></div></section>`)

sayfa('404.html','Sayfa bulunamadı - AKC Hukuk','Aradığınız sayfa bulunamadı.',`<section class="ph wrap field dark"><h1>${mask('Sayfa bulunamadı')}</h1><p class="lead">Bağlantı değişmiş olabilir.</p><p class="after"><a class="btn" href="/index.html">Ana sayfaya dönün</a></p></section>`)
console.log('tamam:',alanlar.length+7,'sayfa')
