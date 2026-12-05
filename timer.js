function setupTimer({read,save,notify,burst}) {
  const buttons = [...document.querySelectorAll('[data-time]')];
  const start = document.querySelector('#start');
  const clock = document.querySelector('#readout');
  const pep = document.querySelector('#pep');
  const title = document.title;
  let wakeup;
  function schedule(){
    clearTimeout(wakeup);
    if(state.end&&!document.hidden){
      wakeup=setTimeout(tick,Math.max(40,Math.min(1000,state.end-Date.now()-(state.remaining-1)*1000+20)));
    }
  }
  function fresh(minutes) {return {minutes,remaining:minutes*60,end:0};}
  let state=fresh(25);
  try {
    const saved=JSON.parse(read('timer'));
    if(saved && [5,10,25].includes(saved.minutes) &&
      Number.isInteger(saved.remaining) && saved.remaining>=0 && saved.remaining<=saved.minutes*60 &&
      Number.isSafeInteger(saved.end) && saved.end>=0) state=saved;
  } catch {}
  const persist=()=>save('timer',JSON.stringify(state));
  function draw(){
    const {minutes,end,remaining}=state;
    const rest=minutes===5;
    const time=[Math.floor(remaining/60),remaining%60].map(x=>String(x).padStart(2,'0')).join(':');
    clock.textContent=time;
    document.title=end?time+' · '+(rest?'Istirahat':'Laprak')+' · Vaa':title;
    buttons.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.time===minutes));
    start.textContent=end?'Pause':!remaining?(rest?'Kembali fokus':'Mulai jeda 5 min'):
      remaining<minutes*60?'Lanjutkan':rest?'Mulai jeda':'Mulai fokus';
    const elapsed=Math.floor((minutes*60-remaining)/120);
    pep.textContent=!remaining?(rest?'Jeda selesai. Kalau sudah siap, kita lanjut satu langkah lagi.':'Sesi selesai! Simpan lapraknya, minum air, lalu istirahat lima menit, yuk.'):
      rest?'Lihat jauh dari layar sebentar. Coba regangkan tangan dan bahu.':
      end?studyLines[elapsed%studyLines.length]:
      remaining<minutes*60?'Ambil waktumu, Vaa. Sisa waktunya aman di sini.':'Mulai dari bagian termudah dulu. Satu paragraf juga kemajuan, Vaa.';
  }
  function tick(){
    if(!state.end)return;
    // Use a deadline, so switching tabs or sleeping the phone does not add time.
    const left=Math.max(0,Math.ceil((state.end-Date.now())/1000));
    if(left===state.remaining){schedule();return;}
    state.remaining=left;
    if(left===0){
      state.end=0;
      persist();
      notify(state.minutes===5?'Jeda selesai, Vaa.':'Sesi selesai! Waktunya rehat, Vaa.');
      burst(innerWidth/2,innerHeight*.46);
    }
    draw();schedule();
  }
  function select(minutes){state=fresh(minutes);persist();draw();schedule();}
  buttons.forEach(b=>b.onclick=()=>{
    if(+b.dataset.time===state.minutes)return;
    if(state.remaining && state.remaining<state.minutes*60 || state.end){
      if(!confirm('Ganti sesi dan reset waktu yang sedang berjalan?'))return;
    }
    select(+b.dataset.time);
  });
  document.querySelector('#reset').onclick=()=>select(state.minutes);
  start.onclick=()=>{
    tick();
    if(!state.remaining)state=fresh(state.minutes===5?25:5);
    state.end=state.end?0:Date.now()+state.remaining*1000;
    draw();persist();schedule();
  };
  draw();tick();
  document.addEventListener('visibilitychange',()=>document.hidden?clearTimeout(wakeup):tick());
}
