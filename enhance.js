(function(){
var cnt=document.querySelector('.count');if(!cnt)return;
var N=+(cnt.textContent.match(/\d+/)||[1])[0],T=15,BU=!!document.getElementById('dyn');
function go(n){if(BU)location.hash='s'+n;else location.href=n===1?'index.html':'slide_'+('0'+n).slice(-2)+'.html'}
function el(t,h,c){var e=document.createElement(t);if(h!=null)e.innerHTML=h;if(c)e.className=c;return e}
function $(s,r){return (r||document).querySelector(s)}
function img(n){return(BU&&window.DATA)?DATA.imgs[n]:'gambar/'+n}
var TT=['Cover','Latar Belakang dan Tujuan','Pengertian Color Theory','Color Harmony dan Temperature','Color Contrast','Color Psychology','Studi Kasus 1: Warna Peta','Studi Kasus 1: Lalu Lintas','Studi Kasus 2: Konsistensi','Studi Kasus 2: Keterbacaan','Studi Kasus 3: Merek','Studi Kasus 3: Ikon','Perbandingan dan Kesimpulan','Referensi','Terima Kasih'];
var pb=el('div');pb.id='ct-prog';pb.style.width=(N/T*100)+'%';document.body.appendChild(pb);
var ov=el('div','<div id="ct-box" role="dialog" aria-modal="true"><button id="ct-x" aria-label="Tutup">×</button><div id="ct-c"></div></div>');ov.id='ct-ov';document.body.appendChild(ov);
var C=$('#ct-c');function close(){ov.classList.remove('on')}function open(){ov.classList.add('on')}
$('#ct-x').onclick=close;ov.addEventListener('click',function(e){if(e.target===ov)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
var mn=cnt;mn.textContent=mn.textContent.trim()+' ▾';mn.style.cursor='pointer';mn.title='Daftar slide';mn.setAttribute('role','button');
mn.onclick=function(){C.innerHTML='<h2>Loncat ke slide</h2>';TT.forEach(function(t,i){var b=el('button',(i+1)+'. '+t,'ct-opt');if(i+1===N)b.style.borderColor='#2F4FC8';b.onclick=function(){close();go(i+1)};C.appendChild(b)});open()};
function rgb(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
function lum(h){var c=rgb(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function hx(r,g,b){return '#'+[r,g,b].map(function(v){return ('0'+Math.round(v).toString(16)).slice(-2)}).join('').toUpperCase()}
function hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mi=Math.min(r,g,b),l=(mx+mi)/2,d=mx-mi,h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return{h:h,s:s,l:l}}
/* ---- kuis ---- */
function lab(o){return typeof o==='string'?o:o.t}
function run(L,title){var i=0,res=[];
 function show(){var it=L[i],ix=it.o.map(function(_,k){return k}).sort(function(){return Math.random()-.5});
  C.innerHTML='<h2>'+title+' ('+(i+1)+' dari '+L.length+')</h2><p><b>'+it.q+'</b></p>';
  if(it.img){var im=el('img');im.src=img(it.img);im.alt='Gambar soal';im.style.cssText='width:110px;height:110px;object-fit:contain;display:block;margin:6px 0 10px;border:1px solid #DDE1EA;border-radius:14px;background:#fff';C.appendChild(im)}
  if(it.sw){var r=el('div','','ct-row');it.sw.forEach(function(c){var d=el('div','','ct-sw');d.style.background=c;r.appendChild(d)});C.appendChild(r)}
  var fb=el('div','','ct-fb');fb.style.display='none';
  ix.forEach(function(k){var o=it.o[k],b=el('button',lab(o),'ct-opt');if(o.bg){b.style.background=o.bg;b.style.color=o.fg;b.style.borderColor='#1B2340'}
   b.onclick=function(){var g=k===it.a;[].forEach.call(C.querySelectorAll('.ct-opt'),function(x,j){x.disabled=true;if(ix[j]===it.a)x.classList.add('ok')});if(!g)b.classList.add('no');
    res.push({q:it.q,g:g,c:lab(it.o[it.a])});fb.style.display='block';fb.className='ct-fb '+(g?'good':'bad');
    fb.innerHTML='<b>'+(g?'Benar.':'Salah.')+'</b>'+(g?'':' Jawaban yang benar: <b>'+lab(it.o[it.a])+'</b>.')+'<br>'+it.e;
    var nx=el('button',i<L.length-1?'Soal berikutnya':'Lihat skor','ct-btn');nx.onclick=function(){i++;i<L.length?show():fin()};C.appendChild(nx)};C.appendChild(b)});
  C.appendChild(fb);open()}
 function fin(){var ok=res.filter(function(r){return r.g}).length,nl=Math.round(ok/L.length*100);C.innerHTML='<h2>Skor kamu</h2><p style="font-size:2.6rem;font-weight:800;color:#2F4FC8;margin:0">'+ok+' / '+L.length+'</p><p style="font-size:1.1rem;margin:2px 0 12px">Nilai: <b>'+nl+'</b></p>';
  res.forEach(function(r,k){C.appendChild(el('div','<b>'+(k+1)+'. '+(r.g?'Benar':'Salah')+'</b> – '+r.q+(r.g?'':'<br>Jawaban yang benar: <b>'+r.c+'</b>'),'ct-fb '+(r.g?'good':'bad')))});
  var b=el('button','Ulangi kuis','ct-btn');b.onclick=function(){i=0;res=[];show()};C.appendChild(b)}
 show()}
function O(t,bg,fg){return{t:t,bg:bg,fg:fg}}
var BR=[{q:'Palet warna ini milik brand apa?',sw:['#4285F4','#EA4335','#FBBC05','#34A853'],o:['Google','Spotify','Netflix'],a:0,e:'Biru, merah, kuning, dan hijau adalah palet khas Google.'},
{q:'Palet warna ini milik brand apa?',sw:['#25D366','#075E54'],o:['WhatsApp','Netflix','Facebook'],a:0,e:'Hijau adalah identitas utama WhatsApp.'},
{q:'Palet warna ini milik brand apa?',sw:['#E50914','#000000'],o:['Spotify','Netflix','Facebook'],a:1,e:'Merah dan hitam identik dengan Netflix.'},
{q:'Palet warna ini milik brand apa?',sw:['#1DB954','#191414'],o:['Spotify','Netflix','Facebook'],a:0,e:'Hijau terang dengan hitam adalah Spotify.'},
{q:'Warna ini identik dengan brand apa?',sw:['#EE4D2D'],o:['Shopee','Tokopedia','Instagram'],a:0,e:'Oranye kemerahan yang menyala adalah warna khas Shopee.'}];
var FQ=[{q:'Mana yang BUKAN warna primer?',o:['Merah','Hijau','Biru'],a:1,e:'Primer: merah, kuning, biru. Hijau adalah warna sekunder.'},
{q:'Kuning dan ungu termasuk harmoni apa?',o:['Analogous','Triadic','Complementary'],a:2,e:'Keduanya saling berseberangan pada roda warna.'},
{q:'Warna manakah yang termasuk Cool Colors?',o:['Oranye','Hijau','Merah'],a:1,e:'Biru, hijau, dan ungu memberi kesan sejuk.'},
{q:'Berapa rasio kontras minimum WCAG AA untuk teks normal?',o:['2 : 1','4,5 : 1','10 : 1'],a:1,e:'Standar WCAG AA adalah 4,5 : 1.'},
{q:'Warna tombol HAPUS AKUN yang paling tepat?',o:[O('Merah','#E01E26','#fff'),O('Hijau','#3FBF1C','#fff'),O('Kuning','#FFD600','#1B2340')],a:0,e:'Merah menandakan bahaya dan urgensi.'},
{q:'Di Google Maps, jalan berwarna merah tua berarti?',o:['Lancar','Mulai padat','Macet parah'],a:2,e:'Merah tua menandakan lalu lintas sangat padat.'},
{q:'Mengapa WhatsApp memakai gelembung berwarna berbeda untuk pesan terkirim dan diterima?',o:['Agar pengguna mudah membedakan pengirim','Agar aplikasi lebih ringan','Agar baterai hemat'],a:0,e:'Warna pembeda membantu membaca percakapan dengan cepat.'},
{q:'Mengapa semua produk Google terasa satu keluarga?',o:['Bentuk ikonnya sama persis','Memakai palet warna yang saling berkaitan','Semua ikon hitam putih'],a:1,e:'Palet warna yang konsisten menjaga identitas merek.'},
{q:'Ikon ini milik aplikasi apa?',img:'g8_maps.png',o:['Google Maps','Gmail','Google Drive'],a:0,e:'Pin dengan warna merah, kuning, hijau, dan biru adalah ikon Google Maps.'},
{q:'Ikon ini milik aplikasi apa?',img:'g8_drive.png',o:['Google Photos','Google Drive','Google Maps'],a:1,e:'Segitiga tiga warna adalah ikon Google Drive.'},
{q:'Ikon Gmail ini termasuk versi yang mana?',img:'bf_gmail.png',o:['Versi lama','Versi baru'],a:0,e:'Amplop merah dan putih adalah ikon Gmail versi lama.'},
{q:'Ikon Gmail ini termasuk versi yang mana?',img:'af_gmail.png',o:['Versi lama','Versi baru'],a:1,e:'Huruf M dengan empat warna Google adalah versi baru yang lebih sederhana.'},
{q:'Warna ini termasuk hangat atau dingin?',sw:['#FF8A00'],o:['Hangat','Dingin'],a:0,e:'Oranye termasuk warm color.'},
{q:'Merah + kuning menghasilkan warna apa?',o:['Oranye (sekunder)','Hijau (sekunder)','Ungu (sekunder)'],a:0,e:'Merah dan kuning menghasilkan oranye.'},
{q:'Biru-hijau termasuk kelompok warna apa?',o:['Primer','Sekunder','Tersier'],a:2,e:'Warna tersier berasal dari campuran primer dan sekunder yang bersebelahan.'}];
/* ---- roda warna gaya cover ---- */
var RC=['#FFE500','#FFB800','#FF8A00','#F05A28','#E01E26','#D81B7A','#8B2BA6','#5E35B1','#2F4FC8','#14BFC9','#3FBF1C','#A4D918'],RN=['Kuning','Kuning-oranye','Oranye','Merah-oranye','Merah','Merah-ungu','Ungu','Biru-ungu','Biru','Biru-hijau','Hijau','Kuning-hijau'];
function TIER(i){return i%4===0?'Primer':i%2===0?'Sekunder':'Tersier'}function RR(i){return i%4===0?172:i%2===0?150:136}
function ring(svg,o){var P=Math.PI/180,r0=46,pop=o.pop==null?-1:o.pop,sel=o.sel,seq=[],g='';
 for(var i=0;i<12;i++)if(i!==pop)seq.push(i);if(pop>-1)seq.push(pop);
 seq.forEach(function(i){var a1=(i*30-104.5)*P,a2=(i*30-75.5)*P,rr=RR(i),on=o.show?o.show(i):1,is=pop===i,dim=(pop>-1&&!is)||(sel&&sel.indexOf(i)<0),ang=i*30-90,c=Math.cos(ang*P),s=Math.sin(ang*P);
  g+='<g data-i="'+i+'" style="cursor:pointer;opacity:'+(dim?.4:1)+'"'+(is?' transform="scale(1.1)" filter="url(#rsh)"':'')+'><path d="M'+r0*Math.cos(a1)+' '+r0*Math.sin(a1)+'L'+rr*Math.cos(a1)+' '+rr*Math.sin(a1)+'A'+rr+' '+rr+' 0 0 1 '+rr*Math.cos(a2)+' '+rr*Math.sin(a2)+'L'+r0*Math.cos(a2)+' '+r0*Math.sin(a2)+'A'+r0+' '+r0+' 0 0 0 '+r0*Math.cos(a1)+' '+r0*Math.sin(a1)+'Z" fill="'+(on?RC[i]:'#E3E6EE')+'" stroke="'+(is?'#fff':'#fff')+'" stroke-width="'+(is?3:2)+'"/>';
  if(on&&!sel){var rm=(r0+rr)/2;g+='<text transform="translate('+rm*c+' '+rm*s+') rotate('+(ang>90?ang+180:ang)+')" text-anchor="middle" dominant-baseline="central" font-size="'+(is?12:10.5)+'" font-weight="700" fill="'+(lum(RC[i])>.35?'#1B2340':'#fff')+'">'+TIER(i).toUpperCase()+'</text>'}
  if(on&&!o.nolabel&&(!sel||sel.indexOf(i)>-1)){var lr=rr+16,x=lr*c,y=lr*s;g+='<text x="'+x+'" y="'+(Math.abs(x)<12?(y<0?y-2:y+12):y)+'" text-anchor="'+(x>12?'start':x<-12?'end':'middle')+'" dominant-baseline="'+(Math.abs(x)<12?'auto':'central')+'" font-size="'+(is||sel?18:15)+'" font-weight="800" fill="#1B2340">'+RN[i].toUpperCase()+'</text>'}
  g+='</g>'});
 svg.innerHTML='<defs><filter id="rsh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-opacity=".5"/></filter></defs>'+g+'<circle r="'+(r0-2)+'" fill="#fff"/>'+(o.center?'<text text-anchor="middle" dominant-baseline="central" font-size="22" font-weight="800" fill="#1B2340">'+o.center+'</text>':'');
 [].forEach.call(svg.querySelectorAll('g[data-i]'),function(e){e.onclick=function(ev){ev.stopPropagation();o.click&&o.click(+e.getAttribute('data-i'))}});svg.onclick=function(){o.click&&o.click(-1)}}
var VB='viewBox="-285 -195 570 390"';
/* ---- slide 1 ---- */
function cover(){var h=$('.imgbox');if(!h)return;var pop=-1;h.innerHTML='<svg viewBox="'+(h.closest('.hero,.end')?'-292 -212 584 424':'-310 -232 620 464')+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Color wheel interaktif"></svg>';var sv=$('svg',h);function d(){ring(sv,{pop:pop,click:function(i){pop=i===pop?-1:i;d()}})}d()}
/* ---- slide 2 ---- */
function s2(){var boxes=document.querySelectorAll('.s2box');if(!boxes.length)return;
 function tog(b){var on=!b.classList.contains('open');[].forEach.call(b.parentNode.children,function(x){x.classList.remove('open');x.setAttribute('aria-expanded','false')});if(on){b.classList.add('open');b.setAttribute('aria-expanded','true')}}
 [].forEach.call(boxes,function(b){b.addEventListener('click',function(e){if(e.target.closest('.s2go')||e.target.closest('.d3'))return;tog(b)});b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog(b)}})});
 var m=document.querySelector('.d3');if(m)m.addEventListener('click',function(){var v=m.getAttribute('data-mood')==='0'?'1':'0';m.setAttribute('data-mood',v);m.firstChild.textContent=v==='0'?'Hangat dan bersemangat':'Dingin, tenang, dan nyaman'});
}
/* ---- slide 3 ---- */
function s3(){[].forEach.call(document.querySelectorAll('.s3l .card'),function(c){c.classList.add('popc');c.tabIndex=0;c.onclick=function(){var on=c.classList.contains('pop');[].forEach.call(document.querySelectorAll('.s3l .card'),function(x){x.classList.remove('pop')});if(!on)c.classList.add('pop')}});
 var h=$('.imgbox');if(!h)return;var found={0:1,4:1,8:1},sel=[],pop=-1,R=[['Primer',[0,4,8]],['Sekunder',[2,6,10]],['Tersier',[1,3,5,7,9,11]]];
 h.style.cssText='display:block;padding:6px;height:100%';h.innerHTML='<div class="m3top"><div id="m3o" class="m3o"></div><button type="button" id="m3rf" class="m3reset">&#8635; Refresh</button></div><div class="m3w"><svg viewBox="-194 -194 388 388" id="m3"></svg><div id="m3r"></div></div>';var out=$('#m3o'),sv=$('#m3'),rw=$('#m3r');
 function info(i,t){out.innerHTML='<span class="m3b" style="background:'+RC[i]+';color:'+(lum(RC[i])>.35?'#1B2340':'#fff')+'">'+TIER(i)+'</span><b class="m3n">'+RN[i]+'</b>'+(t?'<span class="m3t">'+t+'</span>':'')}
 function draw(){ring(sv,{nolabel:1,show:function(i){return found[i]},pop:pop,center:(Object.keys(found).length-3)+' / 9',click:function(i){if(i>-1&&found[i]){pop=i;sel=[];info(i,'');draw();rows()}else{pop=-1;draw()}}})}
 var HINT='Pilih dua warna primer untuk dicampur.';
 function home(){out.innerHTML='<span class="m3t">'+(Object.keys(found).length===3?HINT:'Pilih dua warna untuk dicampur.')+'</span>'}
 function rows(){rw.innerHTML='';R.forEach(function(r){var row=el('div','<span class="m3l">'+r[0]+'</span>','m3row');var dw=el('div','','m3dw');row.appendChild(dw);r[1].forEach(function(i){var b=el('button','','m3d'+(found[i]?'':' empty'));if(found[i]){b.style.background=RC[i];b.setAttribute('aria-label',RN[i]);if(sel.indexOf(i)>-1)b.classList.add('on');b.onclick=function(){if(r[0]==='Tersier'){pop=i;sel=[];info(i,'');draw();rows();return}if(sel.indexOf(i)>-1&&sel.length===1){sel=[];pop=-1;home();draw();rows();return}sel.push(i);if(sel.length>2)sel=[i];pop=-1;mixit()}}else b.disabled=true;dw.appendChild(b)});rw.appendChild(row)});
  }
 function mixit(){if(sel.length<2){info(sel[0],'Pilih satu warna lagi untuk dicampur.');draw();rows();return}
  var a=sel[0],b=sel[1],f=(b-a+12)%12,d=Math.min(f,12-f),mid=(f<=6?a+f/2:b+(12-f)/2)%12,pa=a%4===0,pb2=b%4===0;
  if(a===b)out.innerHTML='<span class="m3t">Pilih dua warna yang berbeda.</span>';
  else if((d===4&&pa&&pb2)||(d===2&&pa!==pb2)){found[mid]=1;pop=mid;info(mid,RN[a]+' + '+RN[b])}
  else out.innerHTML='<span class="m3t"><b>'+RN[a]+' + '+RN[b]+'</b> menghasilkan warna kusam kecokelatan karena keduanya berlawanan pada roda warna.</span>';
  draw();rows()}

 $('#m3rf').onclick=function(){found={0:1,4:1,8:1};sel=[];pop=-1;home();draw();rows()};
 home();draw();rows()}
/* ---- slide 4 ---- */
function wheel(){var h=$('.harms');if(!h)return;var D=[['comp','Complementary','Kombinasi dua warna yang saling berlawanan pada roda warna.'],['ana','Analogous','Kombinasi warna yang letaknya berdekatan.'],['tri','Triadic','Kombinasi tiga warna dengan jarak seimbang.']],mode='comp',base=0,drag=false;
 h.innerHTML='<div class="hw"><div class="hwv"><svg viewBox="-285 -214 570 428" id="hs"></svg></div><div id="hl"></div></div>';
 var svg=$('#hs'),hl=$('#hl'),rows=D.map(function(d){var b=el('button','<b>'+d[1]+'</b>'+d[2],'hrow'+(d[0]===mode?' on':''));b.onclick=function(){mode=d[0];rows.forEach(function(x){x.classList.remove('on')});b.classList.add('on');draw()};hl.appendChild(b);return b});
 function idx(){return mode==='comp'?[base,(base+6)%12]:mode==='ana'?[(base+11)%12,base,(base+1)%12]:[base,(base+4)%12,(base+8)%12]}
 function draw(){var on=idx();ring(svg,{sel:on});var P=Math.PI/180;svg.insertAdjacentHTML('beforeend','<polygon points="'+on.map(function(i){var a=(i*30-90)*P;return (100*Math.cos(a)).toFixed(1)+','+(100*Math.sin(a)).toFixed(1)}).join(' ')+'" fill="none" stroke="#1B2340" stroke-width="2.5" stroke-linejoin="round" style="pointer-events:none"/>')}
 function pick(e){var r=svg.getBoundingClientRect(),a=Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2))*180/Math.PI,i=(Math.round((a+90)/30)+12)%12;if(i!==base){base=i;draw()}}
 svg.addEventListener('pointerdown',function(e){drag=true;svg.setPointerCapture(e.pointerId);pick(e)});svg.addEventListener('pointermove',function(e){if(drag)pick(e)});svg.addEventListener('pointerup',function(){drag=false});draw()}
/* ---- slide 5: warna bisa diganti ---- */
function c5(){var ch={t:$('#chipText'),b:$('#chipBg'),k:$('#chipBtn')},pv=$('#preview');if(!pv||!ch.t)return;
 function cur(c){var m=(c.style.backgroundColor||getComputedStyle(c).backgroundColor).match(/\d+/g);return hx(+m[0],+m[1],+m[2])}
 function apply(){var t=cur(ch.t),b=cur(ch.b),k=cur(ch.k),r=ratio(t,b);pv.style.background=b;$('#pvTitle').style.color=t;$('#pvText').style.color=t;var bt=$('#pvBtn');bt.style.background=k;bt.style.color=lum(k)>.4?'#1B2340':'#fff';
  var rs=(Math.round(r*10)/10).toString().replace('.',',');$('#ratio').innerHTML='Rasio teks dan latar: <b>'+rs+' : 1</b>';$('#verdict').innerHTML='<b style="padding:10px 18px;border-radius:99px;background:'+(r>=4.5?'#E6ECFB':'#FDEBEC')+';color:'+(r>=4.5?'#2F4FC8':'#C62828')+'">'+(r>=4.5?'Lolos WCAG AA':'Belum lolos WCAG AA')+'</b>'}
 Object.keys(ch).forEach(function(k){var c=ch[k],li=c.parentNode,code=el('code','','hexl'),inp=el('input');inp.type='color';inp.setAttribute('aria-label','Ganti warna');inp.className='hexp';c.style.cursor='pointer';c.title='Klik untuk mengganti warna';
  var box=el('span','','hexw');li.replaceChild(box,c);box.appendChild(code);box.appendChild(c);box.appendChild(inp);
  function sync(){var v=cur(c);code.textContent=v;inp.value=v.toLowerCase()}
  c.onclick=function(){inp.click()};inp.oninput=function(){c.style.background=inp.value;sync();apply()};new MutationObserver(sync).observe(c,{attributes:true,attributeFilter:['style']});sync()});
 var hint=el('p','Klik kotak warna untuk menggantinya. Tampilan di kolom kanan ikut berubah.');hint.style.cssText='font-size:.85rem;margin:8px 0 0;color:#374151';$('.pick').parentNode.insertBefore(hint,$('#verdict'))}
/* ---- slide 6 ---- */
function p6(){var pal=$('#palette');if(!pal)return;var M=[['Tepercaya dan profesional',[1]],['Energi dan urgensi',[0]],['Alami dan sehat',[2]],['Mewah dan misterius',[5,6]],['Ceria dan optimis',[3]],['Bersih dan sederhana',[7]]],NM=['Merah','Biru','Hijau','Kuning','Oranye','Ungu','Hitam','Putih'],want=null,sc=0,tot=0;
 var box=el('div','<h3 style="margin:14px 0 6px">Uji pemahaman: pilih kesan, lalu klik warna yang cocok</h3><div id="mood"></div><p id="mfb" class="ct-fb" style="margin:8px 0 0">Pilih salah satu kesan di atas.</p>');$('#res').appendChild(box);var md=$('#mood',box),fb=$('#mfb',box);
 M.forEach(function(m,i){var b=el('button',m[0],'ct-tab');b.onclick=function(){want=i;[].forEach.call(md.children,function(x){x.classList.remove('on')});b.classList.add('on');fb.className='ct-fb';fb.textContent='Sekarang klik warna yang menurutmu cocok dengan kesan "'+m[0]+'".'};md.appendChild(b)});
 [].forEach.call(pal.children,function(b,j){b.addEventListener('click',function(){if(want===null)return;tot++;var ok=M[want][1].indexOf(j)>-1;if(ok)sc++;fb.className='ct-fb '+(ok?'good':'bad');fb.innerHTML='<b>'+(ok?'Benar.':'Belum tepat.')+'</b> '+(ok?NM[j]+' memang cocok untuk kesan ini.':'Kesan "'+M[want][0]+'" lebih cocok dengan '+M[want][1].map(function(k){return NM[k]}).join(' atau ')+'.')+' (Skor: '+sc+' dari '+tot+')'})})}
/* ---- klik gambar peta ---- */
function probe(im,cls,host,R0){var cv,cx,ok=false,box=im.parentNode;box.style.position='relative';var mk=el('span','','pmk');mk.style.display='none';box.appendChild(mk);
 function ready(){cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;cx=cv.getContext('2d');cx.drawImage(im,0,0);ok=true}
 if(im.complete&&im.naturalWidth)ready();else im.addEventListener('load',ready);im.style.cursor='crosshair';
 im.addEventListener('click',function(e){if(!ok)return;var r=im.getBoundingClientRect(),nw=im.naturalWidth,nh=im.naturalHeight,s=Math.min(r.width/nw,r.height/nh),ox=r.left+(r.width-nw*s)/2,oy=r.top+(r.height-nh*s)/2,px=(e.clientX-ox)/s,py=(e.clientY-oy)/s;if(px<0||py<0||px>=nw||py>=nh)return;
  var R=R0||Math.max(2,Math.round(nw/150)),d;try{d=cx.getImageData(Math.max(0,px-R),Math.max(0,py-R),2*R+1,2*R+1).data}catch(er){host.innerHTML='Fitur klik gambar perlu dibuka lewat server atau versi online.';return}
  var best=null,mid=((d.length/4-1)/2|0)*4;for(var k=0;k<d.length;k+=4){var c=hsl(d[k],d[k+1],d[k+2]);c.hex=hx(d[k],d[k+1],d[k+2]);if(R0?k===mid:(!best||c.s>best.s))best=c}
  var res=cls(best),b=box.getBoundingClientRect();mk.style.cssText='display:block;left:'+(e.clientX-b.left)+'px;top:'+(e.clientY-b.top)+'px';
  host.innerHTML='<span class="pk" style="background:'+best.hex+'"></span><span>'+res+'</span>'})}
function cls7(c){if(c.s<.14)return c.l>.88?'<b>Putih</b>: bangunan, area perkotaan, dan jalan kecil.':'<b>Abu-abu</b>: bangunan dan area perkotaan.';var h=c.h;
 if(h>=185&&h<=255)return '<b>Biru</b>: perairan seperti laut, sungai, dan danau.';if(h>=70&&h<=170)return '<b>Hijau</b>: taman, hutan, atau area terbuka.';if(h>=25&&h<70&&c.s>.4)return '<b>Kuning atau oranye</b>: jalan utama atau jalan tol.';if((h<20||h>330)&&c.s>.4)return '<b>Merah atau pink</b>: penanda lokasi tempat.';return '<b>Warna daratan</b>: area umum di sekitar kota.'}
function cls8(c){if(c.l>.82||c.s<.3)return 'Bagian ini bukan jalur lalu lintas. Klik <b>garis berwarna</b> pada jalan.';var h=c.h;
 if(h>=95&&h<=175)return '<b>Hijau</b>: lalu lintas lancar. Kendaraan bergerak bebas.';if(h>=20&&h<65)return '<b>Oranye atau kuning</b>: lalu lintas mulai padat. Kecepatan mulai menurun.';if(h<20||h>340)return c.l<.3?'<b>Merah tua</b>: lalu lintas sangat padat, macet parah.':'<b>Merah</b>: lalu lintas macet. Kendaraan bergerak lambat.';return 'Klik <b>garis berwarna</b> pada jalan.'}
function s7(){var pi=$('#mi'),pw=$('#mw'),host=$('#mapinfo'),lg=$('#mleg');if(!pi||!window.G4MAP)return;var M=G4MAP,im=$('.pbase',pi),hls=pi.querySelectorAll('.phl'),dim=$('.pdim',pi),call=$('.pcall',pi),grid=new Uint8Array(M.w*M.h),p=0,cur=0;
 for(var i=0;i<M.r.length;i+=2){var v=M.r[i],n=M.r[i+1];if(v)grid.fill(v,p,p+n);p+=n}
 var T={1:['Biru','#0B6FB0','#8FDAED','perairan, yaitu laut atau sungai. Di peta ini: Laut Jawa di sebelah utara.','perairan'],
  2:['Hijau','#1B7F45','#C4F1D6','taman dan area terbuka. Di peta ini: kawasan Wisata Pantai Boom.','taman / area terbuka'],
  3:['Abu-abu','#3C5478','#C5D5E2','jalan. Di peta ini: Jl. Sumur Srumbung dan jalan-jalan di sekitarnya.','jalan'],
  4:['Abu-abu','#5B6372','#E1E3EA','semua bangunan dan permukiman di area perkotaan.','semua bangunan'],
  5:['Kuning','#9A6A00','#FBEBB0','area komersial: bangunan toko, warung, dan tempat usaha.','area komersial'],
  6:['Kuning/Oranye','#B45F00','linear-gradient(90deg,#FFE066 50%,#FF8A00 50%)','penanda titik tempat atau area komersial. Oranye untuk kuliner, biru untuk penginapan, ungu untuk tempat wisata.','titik tempat / area komersial']};
 var DEF='Klik area pada peta (biru, hijau, abu-abu, kuning/oranye) untuk melihat artinya. Klik di luar gambar untuk melihat peta utuh.';
 lg.innerHTML=Object.keys(T).filter(function(k){return k!=='5'}).map(function(k){var t=T[k];return '<button type="button" class="mlc" data-k="'+k+'"><i style="background:'+t[2]+'"></i><span><b>'+t[0]+'</b><small>'+t[4]+'</small></span></button>'}).join('');
 function fit(){var nw=im.naturalWidth||1080,nh=im.naturalHeight||925,aw=pw.clientWidth,ah=pw.clientHeight,s=(window.innerWidth<=860||ah<60)?aw/nw:Math.min(aw/nw,ah/nh);pi.style.width=Math.floor(nw*s)+'px';pi.style.height=Math.floor(nh*s)+'px'}
 fit();im.addEventListener('load',fit);window.addEventListener('resize',fit);
 function reset(msg){cur=0;dim.classList.remove('on');call.style.display='none';[].forEach.call(hls,function(x){x.classList.remove('on')});[].forEach.call(lg.children,function(x){x.classList.remove('on')});host.innerHTML=msg||DEF}
 function pick(k,e){cur=k;var t=T[k];dim.classList.add('on');[].forEach.call(hls,function(x){x.classList.toggle('on',+x.getAttribute('data-k')===k)});[].forEach.call(lg.children,function(x){x.classList.toggle('on',+x.getAttribute('data-k')===k)});
  host.innerHTML='<span class="pk" style="background:'+t[2]+';border:1px solid rgba(0,0,0,.25)"></span><span><b style="color:'+t[1]+'">'+t[0]+'</b>: '+t[3]+'</span>';
  if(e){var r=pi.getBoundingClientRect();call.innerHTML='<b style="color:'+t[1]+'">'+t[0]+'</b>: '+t[4];call.style.display='block';call.style.borderColor=t[1];
   var cx=e.clientX-r.left,cy=e.clientY-r.top;call.style.left=Math.max(4,Math.min(r.width-call.offsetWidth-4,cx+12))+'px';call.style.top=Math.max(4,Math.min(r.height-call.offsetHeight-4,cy-call.offsetHeight-12))+'px'}else call.style.display='none'}
 pi.addEventListener('click',function(e){e.stopPropagation();var r=pi.getBoundingClientRect(),cw=r.width/M.w,gx=(e.clientX-r.left)/cw,gy=(e.clientY-r.top)/cw,R=Math.ceil(9/cw),best=0,bd=1e9;
  for(var y=Math.max(0,Math.floor(gy-R));y<=Math.min(M.h-1,Math.ceil(gy+R));y++)for(var x=Math.max(0,Math.floor(gx-R));x<=Math.min(M.w-1,Math.ceil(gx+R));x++){var v=grid[y*M.w+x];if(v){var d=(x-gx)*(x-gx)+(y-gy)*(y-gy)+(v===3?(R*R)/3:0)+(v===1||v===2?(R*R)/6:0);if(d<bd){bd=d;best=v}}}
  if(!best||bd>R*R){reset('Bagian putih ini adalah daratan kosong. Klik area <b>biru, hijau, abu-abu, atau kuning/oranye</b>.');return}
  pick(best,e)});
 [].forEach.call(lg.children,function(b){b.addEventListener('click',function(e){e.stopPropagation();var k=+b.getAttribute('data-k');if(cur===k)reset();else pick(k,null)})});
 document.addEventListener('click',function(e){if(!e.target.closest||e.target.closest('.nav'))return;if(cur||host.innerHTML!==DEF)reset()})}
function s8(){var pi=$('#pi'),pw=$('#pw'),host=$('#trinfo');if(!pi||!window.G5MAP)return;var M=G5MAP,im=$('.pbase',pi),hls=pi.querySelectorAll('.phl'),dim=$('.pdim',pi),call=$('.pcall',pi),grid=new Uint8Array(M.w*M.h),p=0;
 for(var i=0;i<M.r.length;i+=2){var v=M.r[i],n=M.r[i+1];if(v)grid.fill(v,p,p+n);p+=n}
 var T={1:['Hijau','#1E8E3E','#2EB85C','lalu lintas lancar. Kendaraan bergerak bebas.','lancar'],2:['Oranye','#C26A00','#FF9800','lalu lintas mulai padat. Kecepatan kendaraan mulai menurun.','mulai padat'],3:['Merah','#C62828','#E53935','lalu lintas macet. Kendaraan bergerak lambat.','macet']};
 var DEF='Klik garis hijau, oranye, atau merah pada jalan untuk melihat artinya.';
 function fit(){var nw=im.naturalWidth||1264,nh=im.naturalHeight||1292,aw=pw.clientWidth,ah=pw.clientHeight,s=(window.innerWidth<=860||ah<60)?aw/nw:Math.min(aw/nw,ah/nh);pi.style.width=Math.floor(nw*s)+'px';pi.style.height=Math.floor(nh*s)+'px'}
 fit();im.addEventListener('load',fit);window.addEventListener('resize',fit);
 function reset(msg){dim.classList.remove('on');call.style.display='none';[].forEach.call(hls,function(h){h.classList.remove('on')});host.innerHTML=msg||DEF}
 pi.addEventListener('click',function(e){var r=pi.getBoundingClientRect(),cw=r.width/M.w,gx=(e.clientX-r.left)/cw,gy=(e.clientY-r.top)/cw,R=Math.ceil(14/cw),best=0,bd=1e9;
  for(var y=Math.max(0,Math.floor(gy-R));y<=Math.min(M.h-1,Math.ceil(gy+R));y++)for(var x=Math.max(0,Math.floor(gx-R));x<=Math.min(M.w-1,Math.ceil(gx+R));x++){var v=grid[y*M.w+x];if(v){var d=(x-gx)*(x-gx)+(y-gy)*(y-gy)+(v===3?(R*R)/3:0)+(v===1||v===2?(R*R)/6:0);if(d<bd){bd=d;best=v}}}
  if(!best||bd>R*R){reset('Bagian ini bukan jalur lalu lintas. Klik <b>garis berwarna</b> pada jalan.');return}
  var t=T[best];dim.classList.add('on');[].forEach.call(hls,function(h){h.classList.toggle('on',+h.getAttribute('data-k')===best)});
  host.innerHTML='<span class="pk" style="background:'+t[2]+'"></span><span><b style="color:'+t[1]+'">'+t[0]+'</b>: '+t[3]+'</span>';
  call.innerHTML='<b style="color:'+t[1]+'">'+t[0]+'</b>: '+t[4];call.style.display='block';call.style.borderColor=t[2];
  var cx=e.clientX-r.left,cy=e.clientY-r.top;call.style.left=Math.max(4,Math.min(r.width-call.offsetWidth-4,cx+12))+'px';call.style.top=Math.max(4,Math.min(r.height-call.offsetHeight-4,cy-call.offsetHeight-12))+'px'})}
/* ---- warnai peta ---- */
function mapGame(){var pal=[['Biru','#5B9CF0'],['Hijau','#5DBB63'],['Abu-abu','#B8BEC9'],['Kuning','#FFD54F']],cur=null,paint={};
 var OB=[['air','Sungai','<path d="M0 70C80 60 120 120 200 130S320 170 360 160L360 190C310 205 220 175 190 165C120 150 90 100 0 105Z"/>'],['air','Danau','<ellipse cx="290" cy="50" rx="45" ry="28"/>'],['taman','Taman kota','<rect x="30" y="140" width="90" height="70" rx="8"/>'],['taman','Hutan kota','<rect x="20" y="8" width="95" height="42" rx="8"/>'],['gedung','Gedung perkantoran','<rect x="130" y="20" width="50" height="36"/>'],['gedung','Pusat belanja','<rect x="190" y="20" width="45" height="36"/>'],['gedung','Perumahan','<rect x="135" y="190" width="60" height="38"/>'],['gedung','Rumah sakit','<rect x="210" y="190" width="50" height="38"/>'],['jalan','Jalan raya utara-selatan','<rect x="117" y="0" width="10" height="240"/>'],['jalan','Jalan raya timur-barat','<rect x="0" y="176" width="360" height="9"/>']],AN={air:'#5B9CF0',taman:'#5DBB63',gedung:'#B8BEC9',jalan:'#FFD54F'},AL={air:'Biru',taman:'Hijau',gedung:'Abu-abu',jalan:'Kuning'};
 C.innerHTML='<h2>Digitalisasi peta kota</h2><p>Kamu sedang membuat peta digital. Pilih warna layer, lalu ketuk setiap objek. Nama objek tampil di bawah peta.</p>';
 var row=el('div');pal.forEach(function(p){var b=el('button',p[0],'ct-tab');b.style.borderLeft='14px solid '+p[1];b.onclick=function(){cur=p;[].forEach.call(row.children,function(x){x.classList.remove('on')});b.classList.add('on')};row.appendChild(b)});
 var sv=el('div','<svg viewBox="0 0 360 240" style="width:100%;border-radius:12px;background:#F1EEE6">'+OB.map(function(o,i){return '<g class="mo" data-i="'+i+'" fill="#E3E6EE" stroke="#9AA3B5" stroke-dasharray="3" style="cursor:pointer">'+o[2]+'</g>'}).join('')+'</svg>'),nm=el('p','Ketuk sebuah objek pada peta.'),msg=el('div','','ct-fb');msg.style.display='none';nm.style.cssText='font-weight:600;margin:6px 0 0';
 [].forEach.call(sv.querySelectorAll('.mo'),function(g){g.onclick=function(){var i=+g.dataset.i;nm.textContent='Objek: '+OB[i][1]+(cur?'':' (pilih warna dulu)');if(!cur)return;g.setAttribute('fill',cur[1]);g.setAttribute('stroke','#fff');g.removeAttribute('stroke-dasharray');paint[i]=cur[0]}});
 var b=el('button','Periksa jawaban','ct-btn'),rv=el('button','Lihat peta asli','ct-btn');rv.style.marginLeft='8px';
 b.onclick=function(){var g=0,w=[];OB.forEach(function(o,i){var ok=paint[i]===AL[o[0]];if(ok)g++;else w.push(o[1]+' (seharusnya '+AL[o[0]]+')');sv.querySelectorAll('.mo')[i].setAttribute('stroke',ok?'#188038':'#E01E26')});msg.style.display='block';msg.className='ct-fb '+(g===OB.length?'good':'bad');msg.innerHTML='<b>'+g+' dari '+OB.length+' objek benar.</b>'+(w.length?'<br>Perlu diperbaiki: '+w.join(', ')+'.':'<br>Peta digitalmu sudah sama seperti Google Maps.')+'<br>Biru = perairan, hijau = taman, abu-abu = bangunan, kuning = jalan.'};
 rv.onclick=function(){[].forEach.call(sv.querySelectorAll('.mo'),function(g,i){g.setAttribute('fill',AN[OB[i][0]]);g.setAttribute('stroke','#fff');g.removeAttribute('stroke-dasharray')})};
 C.appendChild(row);C.appendChild(sv);C.appendChild(nm);C.appendChild(b);C.appendChild(rv);C.appendChild(msg);open()}
function traffic(){C.innerHTML='<h2>Simulasi lalu lintas</h2><p>Geser jam perjalanan dan perhatikan warna jalan.</p>';
 var d=['M20 150L90 110L150 120','M150 120L210 70L280 60','M20 40L100 60L150 120','M150 120L250 160L285 150'],w=[1,.85,.55,.3],cols=['#3FBF1C','#FF8A00','#E01E26','#8B0F14'],NM=['lancar','mulai padat','macet','macet parah'];
 var sv=el('div','<svg viewBox="0 0 300 190" style="width:100%;border-radius:12px;background:#EEF1F9">'+d.map(function(p){return '<path d="'+p+'" fill="none" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'}).join('')+'</svg>');
 var sl=el('input');sl.type='range';sl.min=5;sl.max=22;sl.value=12;sl.style.cssText='width:100%;accent-color:#2F4FC8';var info=el('div','','ct-fb');
 function g(h,m,s){return Math.exp(-Math.pow(h-m,2)/(2*s*s))}
 function up(){var h=+sl.value,f=Math.max(g(h,7.5,1.4),g(h,17.5,1.7)),tot=0,mx=0;[].forEach.call(sv.querySelectorAll('path'),function(p,i){var x=f*w[i]+.08,l=x<.3?0:x<.55?1:x<.8?2:3;p.setAttribute('stroke',cols[l]);tot+=l;mx=Math.max(mx,l)});
  info.innerHTML='<b>Pukul '+('0'+h).slice(-2)+':00</b> – ruas terpadat: <b>'+NM[mx]+'</b>. Perkiraan tiba <b>'+(12+tot*5)+' menit</b>.<br>Hijau = lancar, oranye = mulai padat, merah = macet, merah tua = macet parah.'}
 sl.oninput=up;C.appendChild(sv);C.appendChild(sl);C.appendChild(info);up();open()}
/* ---- WhatsApp ---- */
function mock(){return el('div','<div class="wa-h">Kelompok Color Theory</div><div class="wa-c"><div class="b in">Warna apa untuk tombol kirim desainnya?</div><div class="b out">Hijau saja, biar terasa berhasil</div><div class="b in">Setuju. Teksnya kita buat gelap supaya jelas</div><div class="b out">Oke, desainnya aku kirim sekarang</div></div><div class="wa-f"><span>Ketuk tombol bulat untuk mengirim</span><i></i></div>','wa')}
function wa9(){var h=$('.s9r .rounded');if(!h)return;var cp=$('.s9r .cap');if(cp)cp.remove();
 var T={hijau:['Hijau WhatsApp','#075E54','#D9FDD3','#25D366','Hijau adalah identitas utama WhatsApp. Dengan warna ini aplikasi langsung dikenali, terasa segar, dan memberi kesan aman serta berhasil.'],
 biru:['Biru','#0B4FD8','#D3E3FF','#1565F0','Biru memberi kesan tenang dan tepercaya, tetapi identitas hijau WhatsApp hilang sehingga aplikasi terasa seperti aplikasi lain.'],
 ungu:['Ungu','#5B21B6','#E6D8FF','#7C3AED','Ungu terkesan kreatif dan mewah, namun jauh dari kesan sederhana dan akrab yang dibangun WhatsApp.'],
 merah:['Merah','#B3121C','#FFD6D9','#F01E2C','Merah identik dengan bahaya dan urgensi. Untuk aplikasi obrolan sehari-hari, warna ini terasa mengganggu dan tidak nyaman.'],
 oranye:['Oranye Shopee','#EE4D2D','#FFD9CE','#FF5722','Oranye identik dengan Shopee. Memakainya membuat pengguna mengira ini aplikasi lain, bukan WhatsApp.']},cur='hijau',n=0;
 h.className+=' wa-host';h.innerHTML='';var m=mock(),ct=el('div','','wa-ctl'),fb=el('div','','ct-fb s9fb');
 var wr=el('div','','s9w'),rc=el('div','','s9c');wr.appendChild(m);var l=el('p','<b>Ganti warna aplikasi</b>');l.style.cssText='margin:0 0 10px';rc.appendChild(l);rc.appendChild(ct);rc.appendChild(fb);wr.appendChild(rc);h.appendChild(wr);
 function set(k){cur=k;var t=T[k];m.style.setProperty('--a',t[1]);m.style.setProperty('--o',t[2]);m.style.setProperty('--s',t[3]);
  [].forEach.call(ct.children,function(b){var on=b.dataset.k===k;b.classList.toggle('on',on);b.style.background=on?T[b.dataset.k][3]:'';b.style.borderColor=on?T[b.dataset.k][3]:'';b.style.color=on?'#fff':''});
  fb.className='ct-fb s9fb';fb.style.borderLeft='6px solid '+t[3];fb.innerHTML='<b style="color:'+t[1]+'">'+t[0]+'</b><br>'+t[4]}
 Object.keys(T).forEach(function(k){var b=el('button',T[k][0],'ct-tab s9t');b.dataset.k=k;b.style.setProperty('--c',T[k][3]);b.onclick=function(){set(k)};ct.appendChild(b)});
 $('.wa-f i',m).onclick=function(){var b=el('div',['Siap!','Sudah terkirim','Mantap, kita lanjut'][n++%3],'b out');$('.wa-c',m).appendChild(b)};$('.wa-f i',m).style.cursor='pointer';set('hijau')}
function wa10(){var h=$('.imgbox');if(!h)return;var bub='beda',txt='tinggi',m=mock(),c1=el('div','','wa-ctl'),c2=el('div','','wa-ctl'),info=el('div','','ct-fb');info.style.cssText='margin-top:10px;font-size:.9rem';
 h.innerHTML='';h.style.cssText='display:block';var w=el('div');w.appendChild(m);w.appendChild(el('p','<b>Pembeda pesan:</b>','')).style.cssText='text-align:center;margin-top:10px';w.appendChild(c1);w.appendChild(el('p','<b>Kontras teks:</b>','')).style.cssText='text-align:center';w.appendChild(c2);w.appendChild(info);h.appendChild(w);
 var MS={'beda,tinggi':'Pesan terkirim dan diterima mudah dibedakan, teks jelas. Inilah yang dipakai WhatsApp.','sama,tinggi':'Teks terbaca, tetapi sulit tahu mana pesanmu dan mana pesan lawan bicara.','beda,rendah':'Warna gelembung membantu, tetapi teks yang pudar melelahkan mata.','sama,rendah':'Kombinasi terburuk: tidak ada pembeda dan teks hampir hilang.'};
 function upd(){var o=bub==='beda'?'#D9FDD3':'#FFFFFF',t=txt==='tinggi'?'#111B21':'#B4BAC8',r=ratio(t,o);m.style.setProperty('--o',o);m.style.setProperty('--t',t);
  info.className='ct-fb '+(r>=4.5?'good':'bad');info.innerHTML='Rasio kontras teks: <b>'+(Math.round(r*10)/10).toString().replace('.',',')+' : 1</b> ('+(r>=4.5?'lolos':'tidak lolos')+' WCAG AA).<br>'+MS[bub+','+txt];
  [].forEach.call(c1.children,function(b){b.classList.toggle('on',b.dataset.v===bub)});[].forEach.call(c2.children,function(b){b.classList.toggle('on',b.dataset.v===txt)})}
 [['beda','Warna berbeda'],['sama','Semua putih']].forEach(function(a){var b=el('button',a[1],'ct-tab');b.dataset.v=a[0];b.onclick=function(){bub=a[0];upd()};c1.appendChild(b)});
 [['tinggi','Gelap (tinggi)'],['rendah','Abu muda (rendah)']].forEach(function(a){var b=el('button',a[1],'ct-tab');b.dataset.v=a[0];b.onclick=function(){txt=a[0];upd()};c2.appendChild(b)});upd()}
function s10(){var L=document.querySelectorAll('.s10i');if(!L.length)return;
 var D={putih:['Latar putih','Warna putih memberi ruang kosong yang lega sehingga daftar percakapan tidak terasa penuh dan mudah dipindai mata.'],
  abu:['Latar abu-abu','Abu-abu sedikit lebih gelap dari putih, jadi gelembung pesan tampak terangkat dari latar dan lebih menonjol.'],
  hijau:['Gelembung hijau','Hijau menandai pesan yang kamu kirim, sekaligus menegaskan identitas WhatsApp. Pengguna langsung tahu mana pesannya sendiri.'],
  gputih:['Gelembung putih','Putih menandai pesan yang kamu terima. Berbeda dengan gelembung hijau, sehingga pengirim mudah dibedakan.'],
  gelap:['Teks gelap','Warna gelap di atas gelembung terang menghasilkan kontras tinggi, jadi tulisan terlihat jelas dan tidak melelahkan mata.']};
 var SEL={putih:'.wa-c .b.in',abu:'.wa-c',hijau:'.wa-c .b.out',gputih:'.wa-c .b.in',gelap:'.wa-c .b'};
 function clear(){[].forEach.call(L,function(x){x.classList.remove('on');$('.s10x',x).innerHTML=''});[].forEach.call(document.querySelectorAll('.wa-hl'),function(x){x.classList.remove('wa-hl')});var m=$('.wa');if(m){m.classList.remove('hlmode','txtmode')}}
 function show(li){var k=li.getAttribute('data-k'),was=li.classList.contains('on');clear();if(was)return;
  li.classList.add('on');$('.s10x',li).innerHTML=D[k][1];
  var m=$('.wa');if(!m)return;m.classList.add('hlmode');if(k==='gelap')m.classList.add('txtmode');
  [].forEach.call(m.querySelectorAll(SEL[k]),function(x){x.classList.add('wa-hl')})}
 [].forEach.call(L,function(li){li.addEventListener('click',function(){show(li)});li.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(li)}})})}
/* ---- slide 11 ---- */
function g11(){var h=$('.s11 .rounded');if(!h)return;
 var GC=['#EA4335','#FBBC05','#34A853','#4285F4'];
 var P=[['Gmail','g8_gmail.png','Huruf M pada amplop memakai merah sebagai warna dominan, dilengkapi biru, kuning, dan hijau.'],
 ['Google Maps','g8_maps.png','Pin lokasi berwarna merah, kuning, hijau, dan biru yang menandai sebuah tempat di peta.'],
 ['Google Drive','g8_drive.png','Segitiga hijau, kuning, dan biru dengan sentuhan merah melambangkan penyimpanan berkas.'],
 ['Google Photos','g8_photos.png','Kincir empat kelopak berwarna merah, kuning, hijau, dan biru yang menyatu seperti bunga.'],
 ['Google Calendar','af_calendar.png','Kotak kalender dengan bingkai biru, kuning, dan hijau serta angka tanggal di tengahnya.'],
 ['Google Docs','af_docs.png','Lembar dokumen dengan kombinasi biru, kuning, hijau, dan merah pada tepinya.'],
 ['Google Meet','af_meet.png','Kamera video yang disusun dari hijau, kuning, merah, dan biru.']];
 h.className+=' wa-host g11h';
 h.innerHTML='<p class="g11l"><b>Tekan tombol empat warna Google</b></p><div class="g11st"><button type="button" class="g4b" aria-label="Gabungkan empat warna Google" aria-expanded="false"><span class="g4s">'+GC.map(function(c){return '<i style="background:'+c+'"></i>'}).join('')+'</span><span class="g4c"></span></button><div class="g4i">'+P.map(function(p,i){return '<button type="button" class="g4p" style="--d:'+(i*.09)+'s" data-i="'+i+'"><img src="'+img(p[1])+'" alt="'+p[0]+'"><b>'+p[0]+'</b></button>'}).join('')+'</div></div><div class="g11n" id="g11n">Empat warna ini adalah identitas semua produk Google. Tekan untuk melihatnya bergabung.</div>';
 var bt=$('.g4b',h),st=$('.g11st',h),nt=$('#g11n',h),tm=[];
 function off(){tm.forEach(clearTimeout);tm=[]}
 bt.onclick=function(){off();var o=st.classList.contains('open');
  if(o){st.classList.remove('open','merged');bt.setAttribute('aria-expanded','false');[].forEach.call(st.querySelectorAll('.g4p'),function(x){x.classList.remove('on')});nt.innerHTML='Empat warna ini adalah identitas semua produk Google. Tekan untuk melihatnya bergabung.';return}
  bt.setAttribute('aria-expanded','true');st.classList.add('open');tm.push(setTimeout(function(){st.classList.add('merged')},750));
  nt.innerHTML='Merah, kuning, hijau, dan biru bergabung menjadi ikon semua produk Google. Ketuk satu ikon untuk melihat artinya.'};
 [].forEach.call(st.querySelectorAll('.g4p'),function(b){b.onclick=function(){var i=+b.getAttribute('data-i');[].forEach.call(st.querySelectorAll('.g4p'),function(x){x.classList.toggle('on',x===b)});nt.innerHTML='<b>'+P[i][0]+'</b>: '+P[i][2]}})}
/* ---- slide 12 ---- */
function g12(){var g=$('.s12');if(!g)return;var first=g.firstElementChild,I=[['Gmail','gmail'],['Google Calendar','calendar'],['Google Drive','drive'],['Google Docs','docs'],['Google Meet','meet']];
 g.className='s12 s12n';g.style.cssText='';g.innerHTML='';g.appendChild(first);var r=el('section','<h3 style="margin:0 0 6px;color:#2F4FC8;font-size:1.05rem">Ketuk ikon lama untuk melihat versi barunya</h3>','card s12r');
 I.forEach(function(it){var row=el('button','<span class="s12n1">'+it[0]+'</span><span class="s12i"><img src="'+img('bf_'+it[1]+'.png')+'" alt="'+it[0]+' versi lama"><small>Sebelum</small></span><span class="s12a">&rarr;</span><span class="s12i af"><b>?</b><small>Sesudah</small></span>','s12row');
  row.onclick=function(){var sl=$('.af',row),on=row.classList.toggle('on');sl.innerHTML=on?'<img src="'+img('af_'+it[1]+'.png')+'" alt="'+it[0]+' versi baru"><small>Sesudah</small>':'<b>?</b><small>Sesudah</small>'};r.appendChild(row)});g.appendChild(r)}
/* ---- slide 13: barcode dan kuis ---- */
function loadQR(cb){if(window.qrcode)return cb();if(BU&&window.DATA&&DATA.qr){var s=document.createElement('script');s.textContent=DATA.qr;document.head.appendChild(s);return cb()}var s2=document.createElement('script');s2.src='qrcode.js';s2.onload=cb;s2.onerror=cb;document.head.appendChild(s2)}
function qrModal(){var url=location.href.split('#')[0]+'#kuis';C.innerHTML='<h2>Masuk ke kuis akhir</h2><p>Scan barcode ini dengan kamera HP untuk membuka kuis, atau tekan tombol di bawah untuk mulai di perangkat ini.</p><div id="qrb" style="width:210px;height:210px;margin:8px auto;background:#fff"></div><p style="font-size:.8rem;word-break:break-all;text-align:center;color:#6b7280">'+url+'</p>';
 loadQR(function(){try{var q=qrcode(0,'M');q.addData(url);q.make();$('#qrb').innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){$('#qrb').innerHTML='<p style="padding:20px">Barcode belum bisa dibuat. Gunakan tombol di bawah.</p>'}});
 var b=el('button','Masuk kuis (15 soal)','ct-btn');b.onclick=function(){run(FQ,'Kuis akhir')};C.appendChild(b);open()}
var F={13:['Kuis akhir (scan barcode)',qrModal]};
if(N===1||N===15)cover();if(N===2)s2();if(N===3)s3();if(N===4)wheel();if(N===7)s7();if(N===8)s8();if(N===9)wa9();if(N===10){wa10();s10()}if(N===11)g11();if(N===12)g12();
var fx={};
if(fx[N]){var f=el('button',fx[N][0]);f.id='ct-fab';f.onclick=fx[N][1];document.body.appendChild(f)}
if(N===13&&location.hash==='#kuis')run(FQ,'Kuis akhir');
/* ---- Mini Games ---- */
(function(){
var gb=el('button','🎮 Mini Games','ct-games');gb.type='button';var gw=el('div');gw.style.cssText='display:flex;align-items:center;gap:0;flex:1 1 auto';cnt.style.flex='0 0 auto';cnt.parentNode.insertBefore(gw,cnt);gw.appendChild(cnt);gw.appendChild(gb);
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function bk(){var b=el('button','← Menu game','ct-tab');b.onclick=menu;return b}
function done(t,again){C.appendChild(el('div',t,'ct-fb good'));var b=el('button','Main lagi','ct-btn');b.onclick=again;C.appendChild(b);var m=bk();m.style.marginLeft='8px';C.appendChild(m)}
/* logo SVG sederhana (bentuk dan warna mirip, bukan logo resmi) */
function LG(k){var g=['#EA4335','#FBBC05','#34A853','#4285F4'],bg=function(c){return '<rect width="100" height="100" rx="22" fill="'+c+'"/>'};
 if(k==='Google')return[0,1,2,3].map(function(i){return '<circle cx="50" cy="50" r="36" fill="none" stroke="'+g[i]+'" stroke-width="17" stroke-dasharray="56.5 169.7" stroke-dashoffset="'+(-56.5*i)+'" transform="rotate(-45 50 50)"/>'});
 if(k==='Spotify')return['<circle cx="50" cy="50" r="48" fill="#1DB954"/>'].concat(['M24 36Q50 27 76 38','M28 51Q50 43 72 52','M32 65Q50 59 68 66'].map(function(d){return '<path d="'+d+'" fill="none" stroke="#191414" stroke-width="7" stroke-linecap="round"/>'}));
 if(k==='Instagram')return['<defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FCAF45"/><stop offset=".5" stop-color="#E1306C"/><stop offset="1" stop-color="#833AB4"/></linearGradient></defs><rect width="100" height="100" rx="26" fill="url(#ig)"/>','<rect x="22" y="22" width="56" height="56" rx="18" fill="none" stroke="#fff" stroke-width="7"/>','<circle cx="50" cy="50" r="13" fill="none" stroke="#fff" stroke-width="7"/>','<circle cx="68" cy="32" r="4.5" fill="#fff"/>'];
 if(k==='Netflix')return[bg('#111'),'<rect x="28" y="14" width="11" height="72" fill="#B20710"/>','<rect x="61" y="14" width="11" height="72" fill="#B20710"/>','<polygon points="28,14 39,14 72,86 61,86" fill="#E50914"/>'];
 return['<circle cx="50" cy="50" r="48" fill="#25D366"/>','<circle cx="50" cy="48" r="26" fill="none" stroke="#fff" stroke-width="7"/>','<polygon points="22,80 28,58 42,70" fill="#fff"/>','<path d="M41 38Q42 56 60 60L63 54 56 50 53 53Q47 50 46 43L49 41 45 35Z" fill="#fff"/>']}
var NB={Google:0,Spotify:1,Instagram:1,Netflix:1,WhatsApp:1};
function svg(k,hide,w){var p=LG(k);return '<svg viewBox="0 0 100 100" width="'+(w||150)+'" height="'+(w||150)+'">'+p.filter(function(_,i){return hide.indexOf(i)<0}).join('')+'</svg>'}
function hid(k,n){var p=LG(k),a=[];for(var i=NB[k];i<p.length;i++)a.push(i);return sh(a).slice(0,n)}
/* 1. Tebak brand dari warna (soal bertingkat, BR di atas) */
BR.push({q:'Palet warna ini milik brand apa?',sw:['#FCAF45','#E1306C','#833AB4'],o:['TikTok','Instagram','Pinterest'],a:1,e:'Gradasi oranye, merah muda, dan ungu adalah ciri Instagram.'},{q:'Warna biru ini identik dengan brand apa?',sw:['#1877F2'],o:['LinkedIn','Twitter','Facebook'],a:2,e:'Biru #1877F2 adalah warna khas Facebook.'});
/* 2. Tebak logo yang hilang */
function g2(){var R=[['Google',1],['WhatsApp',1],['Spotify',2],['Instagram',2],['Netflix',3],['Google',3]],P=['Facebook','Shopee','Gmail','YouTube','Twitter','Tokopedia'],i=0,sc=0;
 function show(){C.innerHTML='<h2>Tebak Logo yang Hilang</h2>';var r=R[i],lv=Math.ceil((i+1)/2);C.appendChild(el('p','Level '+lv+' · Soal '+(i+1)+' dari '+R.length+' · Skor '+sc));
  var d=el('div',svg(r[0],hid(r[0],r[1]),170));d.style.textAlign='center';C.appendChild(d);C.appendChild(el('p','Sebagian bentuk atau warna logo disembunyikan. Logo apakah ini?'));
  var o=sh([r[0]].concat(sh(P).slice(0,lv+1))),fb=el('p','','ct-fb');fb.style.display='none';
  o.forEach(function(n){var b=el('button',n,'ct-opt');b.onclick=function(){[].forEach.call(C.querySelectorAll('.ct-opt'),function(x){x.disabled=true});var ok=n===r[0];if(ok)sc++;b.style.borderColor=ok?'#16a34a':'#dc2626';fb.className='ct-fb '+(ok?'good':'bad');fb.style.display='';fb.innerHTML=(ok?'<b>Benar.</b> ':'<b>Belum tepat.</b> Jawabannya '+r[0]+'. ')+'<br>';d.innerHTML=svg(r[0],[],170);var nx=el('button',i<R.length-1?'Lanjut':'Lihat skor','ct-btn');nx.onclick=function(){if(i<R.length-1){i++;show()}else{C.innerHTML='<h2>Selesai</h2>';done('Skor akhir: '+sc+' dari '+R.length+'.',g2)}};fb.appendChild(nx)};C.appendChild(b)});C.appendChild(fb);C.appendChild(bk())}
 show()}
/* 3. Susun puzzle logo */
function g3(){var L=[['Google',2],['Spotify',3],['Instagram',4]],lv=0;
 function show(){var k=L[lv][0],n=L[lv][1],T=n*n,url='url("data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#fff"/>'+LG(k).join('')+'</svg>')+'")',ord=[],sel=null,mv=0;
  do{ord=sh(Array.apply(null,Array(T)).map(function(_,i){return i}))}while(ord.every(function(v,i){return v===i}));
  C.innerHTML='<h2>Susun Puzzle Logo</h2><p>Level '+(lv+1)+' dari '+L.length+' · Ketuk dua kepingan untuk menukar posisinya hingga membentuk logo.</p>';
  var info=el('p','Langkah: 0'),gd=el('div','','gm-pz');gd.style.cssText='display:grid;grid-template-columns:repeat('+n+',1fr);gap:3px;width:min(100%,300px);aspect-ratio:1;margin:8px auto;background:#DDE1EA;padding:3px;border-radius:12px';
  function draw(){gd.innerHTML='';ord.forEach(function(v,p){var t=el('button','','gm-t');var x=v%n,y=Math.floor(v/n);t.style.cssText='border:2px solid '+(sel===p?'#2F4FC8':'#fff')+';padding:0;cursor:pointer;background:#fff '+url+';background-size:'+n*100+'% '+n*100+'%;background-position:'+(n>1?x*100/(n-1):0)+'% '+(n>1?y*100/(n-1):0)+'%;aspect-ratio:1';t.onclick=function(){if(sel===null){sel=p}else{var q=ord[sel];ord[sel]=ord[p];ord[p]=q;sel=null;mv++;info.textContent='Langkah: '+mv}draw();if(ord.every(function(v,i){return v===i})){gd.style.pointerEvents='none';var m=el('div','<b>Selesai dalam '+mv+' langkah.</b> Logonya '+k+'.','ct-fb good');C.appendChild(m);if(lv<L.length-1){var b=el('button','Level berikutnya','ct-btn');b.onclick=function(){lv++;show()};C.appendChild(b)}else{var b2=el('button','Main lagi','ct-btn');b2.onclick=function(){lv=0;show()};C.appendChild(b2)}C.appendChild(bk())}};gd.appendChild(t)})}
  draw();C.appendChild(info);C.appendChild(gd);if(!C.querySelector('.ct-fb'))C.appendChild(bk())}
 show()}
/* 4. Color memory */
function g4(){var L=[['#E01E26','#2F4FC8','#3FBF1C'],['#E01E26','#2F4FC8','#3FBF1C','#FFD600','#FF8A00','#8B2BA6'],['#E01E26','#F05A28','#FF8A00','#FFB300','#3FBF1C','#1FA37A','#2F4FC8','#5B3FC8']],lv=0;
 function show(){var cs=L[lv],cards=sh(cs.concat(cs)),open=[],lock=false,got=0,mv=0;C.innerHTML='<h2>Color Memory Game</h2><p>Level '+(lv+1)+' dari '+L.length+' · Buka dua kartu dan cocokkan warna yang sama.</p>';
  var info=el('p','Langkah: 0'),gd=el('div');gd.style.cssText='display:grid;grid-template-columns:repeat('+(cards.length>12?4:cards.length>6?4:3)+',1fr);gap:8px;width:min(100%,360px);margin:8px auto';
  cards.forEach(function(c,i){var b=el('button','?','gm-c');b.style.cssText='aspect-ratio:1;border-radius:12px;border:2px solid #DDE1EA;background:#2F4FC8;color:#fff;font-size:1.4rem;font-weight:800;cursor:pointer';
   b.onclick=function(){if(lock||b.dataset.on)return;b.dataset.on=1;b.style.background=c;b.textContent='';open.push(b);if(open.length===2){mv++;info.textContent='Langkah: '+mv;if(open[0].style.background===open[1].style.background){got++;open=[];if(got===cs.length){var m=el('div','<b>Level selesai dalam '+mv+' langkah.</b>','ct-fb good');C.appendChild(m);if(lv<L.length-1){var nb=el('button','Level berikutnya','ct-btn');nb.onclick=function(){lv++;show()};C.appendChild(nb)}else{var ag=el('button','Main lagi','ct-btn');ag.onclick=function(){lv=0;show()};C.appendChild(ag)}C.appendChild(bk())}}else{lock=true;setTimeout(function(){open.forEach(function(x){delete x.dataset.on;x.style.background='#2F4FC8';x.textContent='?'});open=[];lock=false},800)}}};gd.appendChild(b)});
  C.appendChild(info);C.appendChild(gd);C.appendChild(bk())}
 show()}
/* 5. Color hunter */
function g5(){var L=[[3,24],[3,15],[4,10],[4,7],[5,5],[6,4]],lv=0,lives=3;
 function show(){var n=L[lv][0],d=L[lv][1],h=Math.floor(Math.random()*360),odd=Math.floor(Math.random()*n*n),sg=Math.random()<.5?1:-1;C.innerHTML='<h2>Color Hunter</h2><p>Level '+(lv+1)+' dari '+L.length+' · Temukan satu kotak yang warnanya sedikit berbeda. Nyawa: '+'❤'.repeat(lives)+'</p>';
  var gd=el('div');gd.style.cssText='display:grid;grid-template-columns:repeat('+n+',1fr);gap:6px;width:min(100%,320px);margin:8px auto';
  for(var i=0;i<n*n;i++)(function(i){var b=el('button');b.style.cssText='aspect-ratio:1;border:0;border-radius:10px;cursor:pointer;background:hsl('+h+',65%,'+(i===odd?50+sg*d:50)+'%)';b.onclick=function(){if(i===odd){if(lv<L.length-1){lv++;show()}else{C.innerHTML='<h2>Color Hunter</h2>';done('Hebat! Semua level selesai dengan sisa nyawa '+lives+'.',function(){lv=0;lives=3;show()})}}else{lives--;if(lives<1){C.innerHTML='<h2>Color Hunter</h2>';done('Nyawa habis di level '+(lv+1)+'. Latih mata untuk membedakan perbedaan kecil.',function(){lv=0;lives=3;show()})}else{b.style.opacity='.25';b.disabled=true;C.querySelector('p').textContent='Level '+(lv+1)+' dari '+L.length+' · Belum tepat. Nyawa: '+'❤'.repeat(lives)}}};gd.appendChild(b)})(i);
  C.appendChild(gd);C.appendChild(bk())}
 show()}
function menu(){C.innerHTML='<h2>🎮 Mini Games</h2><p>Tingkat kesulitan meningkat di setiap level.</p>';
 [['Tebak Brand dari Warna','Lihat palet warna, tebak brand-nya.',function(){run(BR,'Tebak Brand dari Warna')}],['Tebak Logo yang Hilang','Logo dengan sebagian bentuk atau warna disembunyikan.',g2],['Susun Puzzle','Susun kepingan acak menjadi logo brand.',g3],['Color Memory Game','Cocokkan dua kartu dengan warna yang sama.',g4],['Color Hunter','Temukan kotak yang warnanya sedikit berbeda.',g5]].forEach(function(g){var ic={'Tebak Brand dari Warna':'🎨','Tebak Logo yang Hilang':'🕵️','Susun Puzzle':'🧩','Color Memory Game':'🧠','Color Hunter':'🔍'}[g[0]];var b=el('button','<span style="font-size:2.2rem" aria-hidden="true">'+ic+'</span><span><b>'+g[0]+'</b><br><small>'+g[1]+'</small></span>','ct-opt');b.style.cssText='display:flex;align-items:center;gap:14px';b.onclick=g[2];C.appendChild(b)});open()}
gb.onclick=menu;
})();

/* ---- slide 15: kuis rame-rame (laptop presenter menjadi host) ---- */
if(N===15)(function(){
var P={},conns=[],peer=null,url='',err='';
var kb=el('button','📱 Kuis Akhir (Barcode)','ct-games');kb.type='button';cnt.parentNode.appendChild(kb);
function papan(){return Object.keys(P).map(function(t){var p=P[t];return{id:p.id,nama:p.nama,poin:p.poin,selesai:p.i>=FQ.length}}).sort(function(a,b){return b.poin-a.poin})}
function state(t){var p=P[t],d={papan:papan(),total:FQ.length};if(p){d.saya={id:p.id,nama:p.nama,poin:p.poin,i:p.i,hadiah:p.hadiah,kabar:p.kabar};var q=FQ[p.i];if(q)d.soal={q:q.q,o:q.o,img:q.img,sw:q.sw}}return d}
function terima(c,m){var p=P[c.t],pesan;
 if(m.a==='masuk'){c.t=String(m.t);p=P[c.t];var nama=String(m.nama||'').trim().slice(0,14);if(!p&&nama)P[c.t]={id:Math.random().toString(36).slice(2,8),nama:nama,poin:0,i:0,hadiah:null,kabar:''}}
 else if(p&&m.a==='jawab'&&!p.hadiah&&m.i===p.i&&FQ[p.i]){var s=FQ[p.i++];p.kabar='';pesan='Salah. '+s.e;
  if(m.k===s.a){p.poin+=100;var h=['bonus','curi','bom','kosong'][Math.floor(Math.random()*4)];if((h==='curi'||h==='bom')&&papan().length<2)h='bonus';if(h==='bonus')p.poin+=50;if(h==='curi'||h==='bom')p.hadiah=h;
   pesan='Benar! +100. '+{bonus:'🎁 Bonus +50',curi:'🦹 Kamu bisa MENCURI poin!',bom:'💣 Kamu dapat BOM!',kosong:'📦 Kotak kosong'}[h]}}
 else if(p&&m.a==='serang'&&p.hadiah){Object.keys(P).forEach(function(k){var x=P[k];if(x.id!==m.target||x===p||!p.hadiah)return;var n=Math.min(x.poin,p.hadiah==='curi'?100:150);x.poin-=n;
   if(p.hadiah==='curi'){p.poin+=n;x.kabar='🦹 '+p.nama+' mencuri '+n+' poinmu!'}else x.kabar='💥 BOOM! '+p.nama+' mengebommu, -'+n+' poin';p.hadiah=null})}
 conns.forEach(function(o){if(o.open){var d=state(o.t);if(o===c&&pesan)d.pesan=pesan;o.send(d)}});tampil()}
function tampil(){var box=$('#qrk');if(!box)return;$('#urlk').textContent=err||url||'Menyiapkan barcode...';
 if(url&&!box.firstChild)loadQR(function(){if(box.firstChild)return;var q=qrcode(0,'M');q.addData(url);q.make();box.innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})});
 var ls=$('#lsk');ls.innerHTML='';ls.appendChild(el('p','<b>Pemain: '+papan().length+'</b>'));papan().forEach(function(p,i){var x=el('div',null,'ct-fb');x.textContent=(i+1)+'. '+p.nama+' — '+p.poin;ls.appendChild(x)})}
function mulai(){if(peer)return;
 if(/^(file:|https?:\/\/(localhost|127\.))/.test(location.href)){err='Barcode aktif setelah folder ini di-upload online (lihat README).';return}
 if(!window.Peer){var sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';sc.onload=mulai;sc.onerror=function(){err='Gagal memuat. Cek internet, lalu muat ulang.';tampil()};document.head.appendChild(sc);return}
 err='';peer=new Peer();
 peer.on('open',function(id){url=new URL('kuis.html',location.href).href+'?h='+id;tampil()});
 peer.on('connection',function(c){conns.push(c);c.on('data',function(m){terima(c,m)})});
 peer.on('error',function(){if(!url){err='Gagal tersambung. Muat ulang halaman.';peer=null;tampil()}})}
kb.onclick=function(){C.innerHTML='<h2>📱 Kuis Rame-rame</h2><p>Scan, isi nama, langsung mulai. Biarkan laptop tetap di slide ini.</p><div id="qrk" style="width:210px;height:210px;margin:8px auto;background:#fff"></div><p id="urlk" style="text-align:center;word-break:break-all;font-size:.8rem"></p><div id="lsk"></div>';open();mulai();tampil()};
})();
window.scrollTo(0,0);
})();
