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
  for(let i=0;i<24;i++){
    const star=document.createElement('i');
    star.className='spark';
    star.textContent=i%3?'✦':'♥';
    const a=Math.random()*Math.PI*2,r=55+Math.random()*170;
    star.style.cssText='left:'+x+'px;top:'+y+'px;color:'+['#ed91ae','#b58af1','#ffb938'][i%3]+';--x:'+Math.cos(a)*r+'px;--y:'+(Math.sin(a)*r-48)+'px';
    (dialog.open?dialog:document.body).append(star);
    setTimeout(()=>star.remove(),1400);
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
function current(){
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')));
}
window.addEventListener('hashchange',current);current();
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
  theme(night);save('theme',night?'night':'light');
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
  $('#sound span').textContent=loop?'Sound on':'Sound off';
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
lights('.fireflies',26);lights('#sky',110);
$('#pet').onclick=()=>{celebrate($('#pet'));notify('Prrr… satu elusan diterima. Makasih, Vaa!');};
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
function openCard(image,title,action,extra=''){
  content.innerHTML='<img alt="" src="assets/'+image+'.webp"><h2 id="dialogTitle">'+title+'</h2>'+extra+'<p aria-live="polite"></p><button class="primary">'+action+'</button>';
  dialog.showModal();
  dialog.scrollTop=0;
  return [$('#content p'),$('#content button'),$('#content img')];
}
function bounce(img){
  img.classList.remove('bounce');void img.offsetWidth;img.classList.add('bounce');
}
const positions={};
function showNotes(image,title,list,label='Pesan lain',start=0){
  const [body,button,img]=openCard(image,title,label);
  const stickers=['cuking','tired','laugh','happy','motivation'];
  let n=positions[image]??start;
  function render(){
    body.textContent=list[n];
    if(image==='cuking')img.src='assets/'+stickers[n]+'.webp';
    n=(n+1)%list.length;
    positions[image]=n;
  }
  render();
  button.onclick=()=>{render();bounce(img);};
}
$('#compliment').onclick=()=>{
  const d=new Date();
  const day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
  positions.happyNote=day%compliments.length;
  const [body,next,img]=openCard('happy','Today’s compliment','Satu lagi, dong');
  const render=()=>body.textContent=compliments[positions.happyNote++%compliments.length];
  render();next.onclick=()=>{render();bounce(img);};
};
function energy(){
  const [body,btn,img]=openCard('wafer','Beng-Beng Energy','Gigit!','<meter min="0" max="100" value="0" aria-label="Energi"></meter>');
  const stages=['0% · Buka bungkusnya, yuk.','25% · Kriuk pertama. Mata mulai terbuka.','50% · Wafer renyah, pikiran sedikit lebih cerah.','75% · Sisa satu gigitan. Cuking mulai melirik.','100% · Energi penuh! Mau dipakai buat rebahan juga boleh.'];
  let step=0;body.textContent=stages[0];
  btn.onclick=()=>{
    step=(step+1)%stages.length;
    $('meter').value=step*25;body.textContent=stages[step];
    img.style.transform=step===4?'scale(1.05)':'scale('+(1-step*.1)+')';
    bounce(img);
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
    $('#wish').textContent=wishes[i];celebrate(star);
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
    celebrate(img);decode.textContent='Hehe, tutup ^^';decode.onclick=()=>dialog.close();
  };
};
setupTimer({read,save,notify,burst});
