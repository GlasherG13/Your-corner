'use strict';
const $=selector=>document.querySelector(selector);
const read=key=>{try{return localStorage.getItem('vaa:'+key);}catch{return null;}};
function save(key,value){try{localStorage.setItem('vaa:'+key,value);}catch{}}
const dialog=$('dialog'),content=$('#content');
let toastTimer;
function notify(text){
  const toast=$('#toast');
  toast.textContent=text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),4800);
}
function burst(x,y){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const count=dialog.open?8:11;
  for(let i=0;i<count;i++){
    const star=document.createElement('i');
    star.className='spark';
    star.textContent=i%3?'✦':'♥';
    const a=(i+Math.random()*.4)/count*Math.PI*2,r=32+Math.random()*70;
    star.style.cssText='left:'+x+'px;top:'+y+'px;color:'+['#ed91ae','#b58af1','#ffb938'][i%3]+';--x:'+Math.cos(a)*r+'px;--y:'+(Math.sin(a)*r-48)+'px';
    star.setAttribute('aria-hidden','true');
    star.style.animationDuration=(.7+Math.random()*.4)+'s';
    (dialog.open?dialog:document.body).append(star);
    setTimeout(()=>star.remove(),1200);
  }
}
function celebrate(el){
  const box=el.getBoundingClientRect();
  burst(box.x+box.width/2,box.y+box.height/2);
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);});
const navLinks=[...document.querySelectorAll('nav a')];
const moon=$('#theme').innerHTML;
function theme(isNight){
  document.documentElement.classList.toggle('night',isNight);
  $('#theme').setAttribute('aria-pressed',isNight);
  $('#theme').innerHTML=isNight?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':moon;
  $('meta[name="theme-color"]').content=isNight?'#201931':'#fffbf6';
}
theme(read('theme')==='night');
$('#theme').onclick=()=>{
  const night=!document.documentElement.classList.contains('night');
  if(document.startViewTransition&&!reduced.matches){
    document.startViewTransition(()=>theme(night));
  }else theme(night);
  save('theme',night?'night':'light');
};

// A quiet, original music-box loop. No network, autoplay or recorded audio.
let audio,loop;
$('#sound').onclick=async()=>{
  const button=$('#sound');
  button.disabled=true;
  try{
    if(loop){
      clearInterval(loop);loop=null;
      await audio.close();audio=null;
    } else {
      audio=new (window.AudioContext||window.webkitAudioContext)();
      await audio.resume();
      const melody=[64,71,76,78,79,0,76,71,62,69,74,76,78,0,74,69,60,67,71,74,76,0,71,67,59,66,71,74,71,0,66,0];
      let pos=0;
      function play(){
        if(document.hidden)return;
        const key=melody[pos++%melody.length];
        if(!key)return;
        const now=audio.currentTime;
        const tone=audio.createOscillator(),gain=audio.createGain();
        tone.frequency.value=440*2**((key-69)/12);
        gain.gain.setValueAtTime(0,now);
        gain.gain.linearRampToValueAtTime(.047,now+.055);
        gain.gain.exponentialRampToValueAtTime(.0001,now+2.9);
        tone.connect(gain).connect(audio.destination);
        tone.start();tone.stop(now+3);
      }
      play();loop=setInterval(play,650);
    }
  }catch{notify('Musik belum bisa diputar di browser ini.');}
  button.setAttribute('aria-pressed',!!loop);
  $('#sound span').textContent=loop?'Music on':'Music off';
  button.disabled=false;
};
function lights(container,count){
  const accents=[[5,24,23],[45,13,17],[49,39,27],[54,26,13],[6,65,17]];
  for(let i=0;i<count;i++){
    const el=document.createElement('i');
    const [x,y,size]=container==='.fireflies'?accents[i]||[54+Math.random()*45,30+Math.random()*57,1+Math.random()*3]:[Math.random()*100,Math.random()*100,1+Math.random()*2];
    el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'px;height:'+size+'px;animation-delay:-'+Math.random()*5+'s';
    $(container).append(el);
  }
}
lights('.fireflies',16);lights('#sky',72);
$('#pet').onclick=()=>{celebrate($('#pet'));notify('Prrr… satu elusan diterima. Makasih, Vaa!');};
$('#close').onclick=closeCard;
dialog.addEventListener('cancel',e=>{e.preventDefault();closeCard();});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCard();
});
function openCard(image,title,action,extra=''){
  content.innerHTML='<img alt="" src="assets/'+image+'.webp"><h2 id="dialogTitle">'+title+'</h2>'+extra+'<p aria-live="polite"></p><button class="primary">'+action+'</button>';
  dialog.showModal();
  dialog.scrollTop=0;
  return [$('#content p'),$('#content button'),$('#content img')];
}
const positions={};
function showNotes(image,title,list,label='Pesan lain',start=0){
  const [body,button,img]=openCard(image,title,label);
  const stickers=['cuking','tired','laugh','happy','motivation'];
  let n=positions[image]??start;
  function render(){
    body.textContent=list[n];
    if(image==='cuking')img.src='assets/'+stickers[n%stickers.length]+'.webp';
    n=(n+1)%list.length;
    positions[image]=n;
  }
  render();
  button.onclick=()=>{render();refreshCard(body,img);};
}
$('#pocket').onclick=$('#compliment').onclick=()=>{
  const d=new Date();
  const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
  positions.happyNote=day%compliments.length;
  const [body,next,img]=openCard('happy','Today’s compliment','Satu lagi, dong');
  const render=()=>body.textContent=compliments[positions.happyNote++%compliments.length];
  render();next.onclick=()=>{render();refreshCard(body,img);};
};
function energy(){
  const [body,btn,img]=openCard('wafer','Beng-Beng Energy','Gigit!','<meter min="0" max="100" value="0" aria-label="Energi"></meter>');
  let round=0,stages=snackLines[round];
  let step=0;body.textContent=stages[0];
  btn.onclick=()=>{
    step=(step+1)%stages.length;
    if(!step)stages=snackLines[++round%snackLines.length];
    $('meter').value=step*25;body.textContent=stages[step];
    img.style.transform=step===4?'scale(1.05)':'scale('+(1-step*.1)+')';
    refreshCard(body,img);
    if(step===4)celebrate(img);
    btn.textContent=step===4?'Buka lagi':'Gigit!';
  };
}
function tile(parent,[image,label,color,desc],action){
  const btn=document.createElement('button');
  btn.className='tile';btn.style.setProperty('--tint',color);
  btn.innerHTML='<img alt="" width="160" height="160" src="assets/'+image+'.webp" '+(parent==='#stations'?'loading="lazy"':'')+'><span>'+label+'</span>'+(parent==='#stations'?'<small>'+desc+'</small>':'');
  btn.onclick=action;$(parent).append(btn);
}
moods.forEach(m=>tile('#moods',m,()=>showNotes(m[0],m[3],m[4],m[0]==='laugh'?'Lagi, dong':'Baca lagi')));
stations.forEach(s=>tile('#stations',s,()=>{
  if(s[0]==='wafer')return energy();
  showNotes(s[0],s[1],notes[s[0]],{cuking:'Cuking lagi!',tea:'Pengingat lain',prayer:'Doa lainnya'}[s[0]]);
}));
[[8,52],[22,20],[35,70],[49,39],[62,77],[76,24],[91,58]].forEach(([x,y],i)=>{
  const star=document.createElement('button');
  star.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.7+'s';
  star.textContent=i%2?'★':'✦';
  star.setAttribute('aria-label','Bintang '+(i+1));
  star.setAttribute('aria-pressed',false);
  star.onclick=()=>{
    document.querySelectorAll('#stars button').forEach(el=>el.setAttribute('aria-pressed',el===star));
    $('#wish').textContent=wishes[i];
    liftText($('#wish'));
    ripple(star);
  };
  $('#stars').append(star);
});
$('#secret').onclick=()=>{
  const code='01011001 01101111 01110101 00100111 01110010 01100101 00100000 01100011 01110101 01110100 01100101';
  const [body,decode,img]=openCard('happy','Psst, Vaa…','Decode','<code>'+code+'</code>');
  body.textContent='Ada pesan kecil yang nyasar dari dunia komputer.';
  decode.onclick=()=>{
    body.textContent=code.split(' ').map(x=>String.fromCharCode(parseInt(x,2))).join('')+'.';
    $('#content code').hidden=true;
    $('#content code').style.display='none';
    liftText(body);celebrate(img);decode.textContent='Hehe, tutup ^^';decode.onclick=closeCard;
  };
};
setupTimer({read,save,notify,burst});

// A single click covers touch, mouse and keyboard, including buttons created in dialogs.
const effects = $('#effects');
let sfx, idleTimeout, noteIndex = 0;
function enableEffects(on){
  effects.setAttribute('aria-pressed',String(on));
  effects.title=on?'Matikan bunyi tombol':'Aktifkan bunyi tombol';
}
enableEffects(read('effects')!=='off');
function plop(target){
  const AudioEngine=window.AudioContext||window.webkitAudioContext;
  if(!AudioEngine)return;
  try{
    if(!sfx||sfx.state==='closed')sfx=new AudioEngine();
    if(sfx.state!=='running')sfx.resume().catch(()=>{});
    const t=sfx.currentTime;
    const pitch=target.closest('#stars')?780:target.id==='close'?360:[490,550,520,590][noteIndex++%4];
    const osc=sfx.createOscillator(), volume=sfx.createGain();
    // Short rounded pitch sweep with a soft attack and a click-free tail.
    osc.frequency.setValueAtTime(pitch*.64,t);
    osc.frequency.exponentialRampToValueAtTime(pitch*1.35,t+.029);
    osc.frequency.exponentialRampToValueAtTime(pitch,t+.112);
    volume.gain.setValueAtTime(0,t);
    volume.gain.linearRampToValueAtTime(.077,t+.009);
    volume.gain.exponentialRampToValueAtTime(.0001,t+.155);
    osc.connect(volume).connect(sfx.destination);
    osc.start(t);osc.stop(t+.16);
    clearTimeout(idleTimeout);
    idleTimeout=setTimeout(()=>sfx.suspend().catch(()=>{}),1800);
  }catch{/* Keep controls usable when the browser blocks audio. */}
}
document.addEventListener('click',event=>{
  const target=event.target.closest('button,a[href]');
  if(!target||target.disabled)return;
  if(target===effects){
    const on=effects.getAttribute('aria-pressed')!=='true';
    enableEffects(on);
    save('effects',on?'on':'off');
  }
  if(effects.getAttribute('aria-pressed')==='true')plop(target);
},true);

// Measure the unscaled layout only on resize. Never intercept native scrolling.
const hero=$('.hero'),secret=$('#secret'),header=$('header');
const fullNote=$('#compliment'),pocket=$('#pocket');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let heroHeight,frame=0,lastProgress=-1,foldAt,sectionStarts=[],activeIndex=-1,lastPaint=0;
function dockNote(docked){
  if(fullNote.inert===docked)return;
  const from=docked?fullNote:pocket,to=docked?pocket:fullNote;
  const hadFocus=document.activeElement===from;
  to.inert=false;
  from.inert=true;
  if(hadFocus)to.focus({preventScroll:true});
}
function paintScroll(now){
  frame=0;
  const y=Math.max(0,window.scrollY);
  header.classList.toggle('scrolled',y>4);
  dockNote(y>=foldAt-(fullNote.inert?22:0));
  let index=0;
  while(index+1<sectionStarts.length && y>=sectionStarts[index+1])index++;
  if(index!==activeIndex){
    navLinks.forEach((link,i)=>{
      link.classList.toggle('active',i===index);
      if(i===index)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    activeIndex=index;
  }
  const target=reduced.matches?0:Math.min(1,y/heroHeight);
  if(target===lastProgress)return;
  // Follow the native scroll position, easing only the artwork, never the page.
  const dt=Math.min(34,now-lastPaint);
  lastPaint=now;
  const immediate=lastProgress<0||reduced.matches||y>heroHeight+90;
  let p=immediate?target:target+(lastProgress-target)*Math.exp(-dt/68);
  if(Math.abs(target-p)<.001)p=target;
  else scheduleScroll();
  lastProgress=p;
  const eased=p*p*(3-2*p);
  // Stop zooming at the artwork's native cover size so no gutters appear.
  hero.style.setProperty('--zoom',String(1+.068*(1-eased)));
  hero.style.setProperty('--copy-scale',String(1-.075*eased));
  hero.style.opacity=p?String(1-eased**4):'';
}
function scheduleScroll(){
  if(!frame)frame=requestAnimationFrame(paintScroll);
}
function measureHero(){
  heroHeight=Math.max(1,hero.offsetHeight);
  foldAt=Math.min(heroHeight*.55,$('.intro').offsetTop+fullNote.offsetTop-38);
  sectionStarts=navLinks.map(link=>$(link.hash).offsetTop-header.offsetHeight-42);
  scheduleScroll();
}
window.addEventListener('scroll',scheduleScroll,{passive:true});
window.addEventListener('resize',measureHero);
window.addEventListener('pageshow',measureHero);
if('ResizeObserver' in window){
  const observer=new ResizeObserver(measureHero);
  [hero,header,$('main')].forEach(el=>observer.observe(el));
}
if(reduced.addEventListener)reduced.addEventListener('change',scheduleScroll);
else reduced.addListener(scheduleScroll);
measureHero();
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    secret.classList.toggle('hint',entry.isIntersecting);
  },{threshold:.5}).observe(secret);
}else secret.classList.add('hint');

let lastPeriod;
function greet(){
  const hour=new Date().getHours();
  const period=hour<5||hour>=21?'night':hour<11?'morning':hour<15?'afternoon':'evening';
  if(period===lastPeriod)return;
  lastPeriod=period;
  const choices=greetings[period];
  const symbols={
    morning:'M3 17h18M6 21h12M7 14a5 5 0 0 1 10 0M12 3v3M3 6l2 2m14 0 2-2',
    afternoon:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
    evening:'M2 15h20M6 15a6 6 0 0 1 12 0M5 19h14M8 22h8M12 2v4M3 6l2 2m14 0 2-2',
    night:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11ZM17 2v6m-3-3h6'
  };
  $('.salute path').setAttribute('d',symbols[period]);
  $('#localHello').textContent=choices[Math.floor(Math.random()*choices.length)];
}
greet();

setupOcean();
initMotion();
let greetingClock;
function updatePageActivity(){
  document.documentElement.classList.toggle('tab-asleep',document.hidden);
  clearInterval(greetingClock);
  if(!document.hidden){greet();greetingClock=setInterval(greet,60000);}
  if(audio&&loop){
    const change=document.hidden?audio.suspend():audio.resume();
    change.catch(()=>{});
  }
}
document.addEventListener('visibilitychange',updatePageActivity);
updatePageActivity();
if('IntersectionObserver' in window){
  const watch=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.classList.toggle('offscreen',!entry.isIntersecting);
  });
  [hero,$('#sky'),$('#ocean')].forEach(el=>watch.observe(el));
}
