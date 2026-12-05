'use strict';

function setupOcean(){
  const sea=$('#ocean'),reef=$('#reef');
  const animals=[
    ['Penyu','turtle',[
      'Penyu pun sesekali naik untuk mengambil napas. Vaa juga boleh berhenti sebentar di tengah perjalanan.',
      'Di laut seluas ini, penyu punya jalurnya sendiri. Kamu juga boleh memilih kecepatanmu, Vaa.'],
    `<g class="flippers" fill="#6cd3bb"><path d="M41 47Q7 20 9 54Q13 71 41 65M48 66Q8 88 23 94T68 73M85 49q4-43 21-29t-4 39"/></g>
    <path fill="#389b94" d="M38 58Q6 67 19 74L51 71"/>
    <path fill="#9de4c7" d="M32 58q38 49 93 7Q161 54 145 35T98 44L86 55Z"/>
    <path fill="#41b4a4" d="M21 53Q26 17 60 16t49 36Q73 69 21 53Z"/>
    <path stroke="#a3f0c8" stroke-width="3" d="M40 56 45 36 62 27 80 36 83 58M45 36 31 32M80 36l15-5M62 27V18"/>
    <path fill="#f9e1a5" d="M22 49Q66 62 105 48q12 4 3 10-50 15-88-1-6-4 2-8Z"/>
    <path class="fin" fill="#75d6b3" d="M79 59Q64 72 59 95q3 12 22-1t16-34"/>
    <circle cx="128" cy="43" r="4" fill="#31365e"/><path d="M134 54q6 5 12-1"/><path stroke="#ff9eaf" stroke-width="5" d="M121 52h5"/>`],
    ['Ubur-ubur','jelly',[
      'Lihat si ubur-ubur, mengembang sebentar, lalu rileks lagi. Coba ikuti pelan-pelan kalau kamu mau.',
      'Nggak harus selalu tahu mau ke mana. Mengikuti arus sebentar juga boleh, Vaaa.'],
    `<g class="tentacles" stroke-width="6" stroke="#ffe5fb">
      <path d="M43 61q-15 15-2 24t-4 15M61 64q-15 13 0 28M81 61q-14 12-2 24t-3 19M100 62q-9 14 4 26M116 59q-6 13 5 21t-1 18"/>
    </g>
    <path fill="url(#jellyPink)" d="M28 56Q30 9 77 7t53 49q0 19-20 7-16 15-30 0-17 15-31 0-22 10-21-7Z"/>
    <path stroke="#fff3f9" stroke-width="5" d="M44 35q6-13 21-16"/>
    <path stroke="#ff92b0" stroke-width="6" d="M47 51h6m53 0h6"/>
    <path d="M56 45q5-9 10 0m26 0q5-9 10 0M74 49q5 7 10 0"/>`],
    ['Paus','whale',[
      'Paus bisa saling mendengar dari jauh. Kalau hari ini kamu ingin didengar, satu “hai” ke teman bisa jadi awalnya.',
      'Hari yang besar bisa dilewati satu napas demi satu napas. Pelan-pelan aja, Vaa.'],
    `<path class="spout" stroke="#cefbff" stroke-width="5" d="M64 28Q58 5 47 15M69 27Q75 3 86 11M66 18V7"/>
    <path fill="url(#whaleBlue)" d="M139 53q-13-22-27-15 1 17 14 24-24 14-35-15C68 2 2 28 8 69Q15 106 84 94q46-5 58-34 16-5 14-27-14 3-17 20Z"/>
    <path fill="#d4f4ff" d="M16 80Q51 101 122 76 103 98 55 97 27 97 16 80Z"/>
    <path class="fin" d="M77 71q20 8 24 21-20 4-33-12" fill="#88a5e3"/>
    <circle cx="39" cy="57" r="4" fill="#3d3e6e"/><path d="M11 65q8 9 16 1"/>
    <path d="M42 68h8" stroke="#ffb9c6" stroke-width="6"/><path d="M27 42q7-7 20-8" stroke="#c3ecff" stroke-width="5"/>`],
    ['Ikan badut','clown',[
      'Ikan badut punya anemon untuk berlindung. Semoga kamu juga punya tempat buat pulang dan jadi diri sendiri.',
      'Namanya ikan badut, tapi nggak disuruh ngelucu tiap hari. Vaa juga nggak perlu selalu bikin orang lain ketawa. :v'],
    `<path class="fin" fill="#ff9a62" d="M42 53Q8 18 9 55T44 67Z"/>
    <path fill="#ffa66b" d="M68 35Q60 7 96 17l13 19m-45 40q-8 30 30 12L99 77"/>
    <path fill="#ff9556" d="M32 60q54-75 115-8c7 22-63 68-115 8Z"/>
    <path fill="#fff8e8" d="M51 42q-6 16 1 36l14 7q-12-24-1-52ZM103 26q-20 26-1 61l16-7q-16-19 2-47Z"/>
    <path class="fin" fill="#ffbd79" d="M91 60Q63 41 70 66q8 10 21-6Z"/>
    <circle cx="128" cy="48" r="4" fill="#493d52"/><path d="M134 60q4 6 11 0"/><path stroke="#ff7581" stroke-width="5" d="M120 58h6"/>`]
  ];
  $('.swell').innerHTML=[0,1,2].map(()=>`<svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d="M0 39Q75 7 150 39T300 39 450 39 600 39 750 39 900 39 1050 39 1200 39V90H0Z"/></svg>`).join('');
  const defs=`<svg class="paintbox" aria-hidden="true"><defs>
    <linearGradient id="whaleBlue" x2="0" y2="1"><stop stop-color="#94dcff"/><stop offset="1" stop-color="#8a8ee0"/></linearGradient>
    <linearGradient id="jellyPink" x2=".3" y2="1"><stop stop-color="#fff0ff"/><stop offset=".6" stop-color="#fea8d0"/><stop offset="1" stop-color="#c596eb"/></linearGradient>
  </defs></svg>`;
  reef.innerHTML=defs;
  for(const [label,id,lines,svg] of animals){
    const animal=document.createElement('button');
    animal.className='sea-friend '+id;
    animal.setAttribute('aria-label',label);
    animal.setAttribute('aria-pressed','false');
    animal.innerHTML='<svg viewBox="0 0 160 110" aria-hidden="true">'+svg+'</svg>';
    let i=0;
    animal.onclick=()=>{
      reef.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn===animal)));
      $('#tideNote').textContent=lines[i++%lines.length];
      liftText($('#tideNote'));
      ripple(animal);
      respond(animal,[{scale:1},{scale:1.055,offset:.36},{scale:1}],540);
    };
    reef.append(animal);
  }
  const schools=document.createElement('div');
  schools.className='schools';schools.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++){
    const group=document.createElement('div');
    group.innerHTML='<svg viewBox="0 0 110 46"><path d="M3 3l9 6q12-10 26 2-12 11-26 2L3 18Zm24 24 9 6q12-10 26 2-12 11-26 2l-9 5Zm36-17 11 6q12-10 26 2-12 11-26 2l-11 5Z"/></svg>';
    schools.append(group);
  }
  sea.append(schools);
  for(let i=0;i<17;i++){
    const el=document.createElement('i');
    el.setAttribute('aria-hidden','true');
    el.style.cssText='left:'+Math.random()*99+'%;--size:'+(3+Math.random()*9)+'px;animation-delay:-'+Math.random()*18+'s;animation-duration:'+(9+Math.random()*11)+'s';
    sea.append(el);
  }
  $('.seabed').innerHTML='<svg preserveAspectRatio="none" viewBox="0 0 1200 40"><path fill="var(--paper)" d="M0 23Q147 5 333 23T658 20Q842 4 994 21T1200 18V40H0Z"/></svg>';
}
