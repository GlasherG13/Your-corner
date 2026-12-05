// New entries extend the original collections without changing their order.
const greetings={
  morning:['Selamat pagi, Vaaa! ^^','Morning, Vaa. Sarapan dulu, yuk.','Pagi, Vaa! Cuking baru melek :3'],
  afternoon:['Siang, Vaaa! Udah makan?','Sunny afternoon, Vaa! ^^','Siang, Vaa! Jeda dulu, yuk.'],
  evening:['Hai, Vaaa. Gimana harimu?','Halo, Vaa! Waktunya santai ^^','Senja sampai malam, Cuking siap nemenin ^^'],
  night:['Malam, Vaaa. Pelan-pelan aja.','Hai, Vaa. Masih melek? :v','Good night, Vaa. Bobo yuk ^^']
};
const extraSupport={
  tired:[
    'Nggak harus langsung tidur. Ganti baju yang nyaman, ambil air, lalu duduk sebentar. Kita mulai dari situ aja.',
    'Kalau energimu hari ini cuma cukup buat pulang dan mandi, itu juga hari yang berhasil kamu lewati, Vaa.',
    'Cuking sudah geser sedikit di bantal. Katanya ada tempat buat satu kepala yang kebanyakan mikir.'],
  sad:[
    'Kalau kamu kangen sesuatu yang sudah lewat, boleh kok disayang sebentar kenangannya. Nggak perlu langsung diberesin.',
    'Sedih kadang datang tanpa cerita yang jelas. Kamu tetap layak ditemani, bahkan kalau belum tahu harus ngomong apa.',
    'Mau duduk sebentar sambil lihat ikan? Di sini nggak ada yang nanya kapan kamu bisa senyum lagi.'],
  stressed:[
    'Coba lihat sekeliling dan cari tiga warna yang kamu suka. Kita kasih kepala libur sebentar dari daftar tugas.',
    'Kalau banyak chat masuk sekaligus, kamu boleh taruh HP sebentar. Jawab satu per satu saat sudah siap.',
    'Bayangin kamu lagi mengapung. Untuk satu menit ini, biar air yang menahan berat badanmu.'],
  motivation:[
    'Belum paham satu bagian? Lingkari bagian itu. Sekarang kamu sudah tahu persis mau tanya apa besok.',
    'Coba buka data pengamatan. Temukan satu hal yang bikin kamu penasaran. Pembahasan sering mulai dari situ.',
    'Kalau sepuluh menit masih terasa panjang, kita mulai dari judul tabel. Cuking siap jadi supervisor. :v'],
  laugh:[
    'Kenapa Cuking nggak lolos jadi asisten lab? Semua sampel dikasih label “punyaku”.',
    'Aku minta Cuking cek typo. Dia balas “ssssssssss”. Ternyata dia duduk di keyboard wkwkwk.',
    'Penelitiannya belum selesai, tapi satu hasil sudah pasti. Kalau bungkus Beng-Beng dibuka, kepala Cuking menoleh.'],
  happy:[
    'Apa bagian paling lucu dari hari ini? Coba ceritain lagi dalam hati, lengkap sama suara orangnya wkwkwk.',
    'Boleh bangga tanpa buru-buru mikirin target berikutnya. Stay here for a little while, Vaa.',
    'Kalau hari ini punya warna, kira-kira biru laut, jingga senja, atau merah bungkus Beng-Beng? ^^']
};
moods.forEach(([key,,, ,list])=>list.push(...extraSupport[key]));
compliments.push(
  'Vaa, antusiasmu soal laut itu menular. Rasanya jadi pengin ikut lihat apa yang kamu lihat di bawah permukaan.',
  'Ada hal manis dari orang yang bisa serius mengamati hal kecil lalu ketawa karena hal yang lebih kecil lagi. Kamu banget. ^^',
  'Menulis ulang bagian yang belum pas butuh kesabaran. Sisi tekunmu itu keren, meski nggak kelihatan di halaman terakhir.',
  'Kamu punya selera yang lucu soal hal-hal kecil yang layak dirayakan. Bahkan camilan habis praktikum terasa spesial.',
  'You’re easy to root for, Vaa. Kamu bikin proses belajar terasa dekat, lengkap sama salah ketik dan ketawanya.',
  'Ada cerita di balik setiap pertanyaanmu. Aku suka caramu memberi ruang buat rasa penasaran itu.',
  'Kamu yang habis camping, kusut dan ngantuk pun tetap Vaa yang menyenangkan. :v',
  'Kamu berani peduli sama sesuatu yang luas banget seperti laut. Semoga rasa ingin tahumu itu punya banyak tempat buat tumbuh.',
  'Kamu nggak kehilangan sisi lembutmu waktu harus tegas. Itu perpaduan yang bagus, Vaa.',
  'Aku suka caramu menikmati hal yang bikin kamu senang tanpa perlu menjelaskannya panjang-panjang. ^^'
);
notes.cuking.push(
  'Laporan patroli kardus hari ini aman. Satu kaki masih di luar karena ukuran kardus tidak sesuai harapan.',
  'Alarm berbunyi. Cuking membuka satu mata, mempertimbangkan masa depan, lalu memilih lima menit lagi.',
  'Tadi dia lompat mengejar bayangan. Pas jatuh, langsung pura-pura sibuk cuci muka. Wkwkwk.',
  'Ada kiriman bunyi prrrr selama lima detik. Bisa dipakai sambil menunggu air mendidih.',
  'Cuking sudah pakai ikat kepala. Misi hari ini menemani Vaa sampai satu kalimat selesai.'
);
notes.tea.push(
  'Kalau sudah lama duduk, coba berdiri sebentar. Siapa tahu sekalian ketemu camilan di jalan ke dapur. :v',
  'Kamu boleh minta tolong. Kadang mandiri itu termasuk tahu kapan perlu satu pasang tangan tambahan.',
  'Simpan satu jam yang nggak perlu kamu jelaskan ke siapa-siapa. Mau dipakai tidur siang juga sah.',
  'Sebelum tidur, siapkan air di dekat kasur dan pasang alarm seperlunya. Selamat istirahat, Vaaa.',
  'Di sela jadwal yang padat, semoga ada waktu tenang buat berdoa dengan bahasamu sendiri.'
);
notes.prayer.push(
  'Ya Allah, temani Dwiva saat ia jauh dari rumah. Jaga ia di tepi laut, di perjalanan, dan di tempatnya beristirahat. Aamiin.',
  'Semoga ilmu yang Dwiva pelajari tumbuh jadi manfaat untuk laut dan orang-orang yang hidup di sekitarnya. Aamiin.',
  'Ya Allah, dekatkan Dwiva dengan orang-orang yang mendengarkan dengan sabar dan ikut bahagia atas kabar baiknya. Aamiin.',
  'Semoga Allah menguatkan tubuhmu, menenangkan pikiranmu, dan memberimu pagi yang terasa lebih ringan. Aamiin.',
  'Ya Allah, berkahi langkah kecil Dwiva hari ini, termasuk usahanya yang hanya Engkau dan ia sendiri yang tahu. Aamiin.'
);
const studyLines=[
  'Satu kalimat dulu. Cuking jagain waktunya. ^^',
  'Kalau macet, tulis poin kasar dulu. Nanti baru dirapikan.',
  'Coba ceritakan hasil pengamatanmu seperti sedang menjelaskannya ke teman.',
  'Simpan dulu, Vaaa. Ctrl + S juga bentuk sayang sama diri sendiri. :v',
  'Bahu turun sedikit, ya. Lanjut pelan-pelan.',
  'Cek satuan dan label tabel kalau kamu sudah sampai di bagian data.',
  'Ada yang belum ketemu sumbernya? Kasih tanda kecil, lalu lanjut ke bagian lain.',
  'Pelan tapi bertambah. Cuking duduk di sini sambil jagain keyboard.'
];
const snackLines=[
  ['0% · Buka bungkusnya, yuk.','25% · Kriuk pertama. Mata mulai terbuka.','50% · Wafer renyah, pikiran sedikit lebih cerah.','75% · Sisa satu gigitan. Cuking mulai melirik.','100% · Energi penuh! Mau dipakai buat rebahan juga boleh.'],
  ['0% · Satu wafer untuk perjalanan pulang.','25% · Kriuk! Sepatu camping boleh dilepas dulu.','50% · Setengah batang, satu teguk air.','75% · Suara bungkusnya kedengeran sampai tenda sebelah wkwkwk.','100% · Selamat sampai di markas bantal, Vaa!'],
  ['0% · Bekal ekspedisi bawah laut siap.','25% · Kriuk pertama, kapal berangkat.','50% · Ada penyu lewat sambil dadah!','75% · Tinggal satu gigitan sebelum naik ke permukaan.','100% · Misi selesai. Waktunya mengapung santai. ^^']
];
