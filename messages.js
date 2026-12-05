// Only static copy lives here. The site never stores the selected mood.
const moods = [
  ['tired',"I'm tired",'#eee6fc','Rehat dulu, Vaa.',[
    'Kalau tas camping aja boleh ditaruh setelah perjalanan jauh, beban di pundakmu juga boleh. Rebahan sebentar, yuk.',
    'Hari ini kamu sudah banyak jalan, bahkan kalau cuma dari kasur ke meja laprak. Coba lemaskan bahu dan sandarkan kepala.',
    'You can call it a day. Yang belum selesai boleh menunggu sampai kamu punya tenaga lagi.']],
  ['sad',"I'm sad",'#e3effb','Sini, duduk dulu.',[
    'Kalau hari ini rasanya berat, nggak perlu buru-buru ceria. Cuking bakal duduk di sini, nemenin kamu diam-diam.',
    'Kamu boleh nangis, Vaa. Nggak perlu menyusun cerita yang rapi untuk bisa bilang, “Aku lagi sedih.”',
    'Kalau ingin ditemani, satu pesan pendek ke orang yang kamu percaya sudah cukup. “Ada waktu sebentar?”']],
  ['stressed',"I'm stressed",'#ffe7e0','Satu-satu, ya.',[
    'Coba turunkan bahu, longgarkan rahang, lalu tarik napas pelan. Kita diam di sini sebentar. Urusan yang lain bisa antre.',
    'Kalau semua terasa mendesak, tulis satu hal yang paling kecil di kertas. Simpan sisanya untuk nanti.',
    'Bayangin suara danau di depan tenda. Untuk beberapa napas ke depan, kamu boleh sekadar ada di sini.']],
  ['motivation','I need motivation','#fff0cb','Pelan juga sampai.',[
    'Buka dokumennya. Tulis satu kalimat yang masih berantakan. Versi jelek itu bisa diedit, dan kamu sudah mulai.',
    'Dari bawah, bukit kelihatan tinggi banget. Coba lihat satu langkah di depan sepatu dulu. You’ve got this, Vaa.',
    'Kalau rencana hari ini terasa kebesaran, kecilkan langkahnya. Sepuluh menit mencoba tetap berarti.']],
  ['laugh','Make me laugh','#e0f3ec','Cuking punya materi.',[
    'Kenapa kucing duduk di atas laptop? Karena dia dengar kamu butuh bantuan sama mouse. :v',
    'Kesimpulan praktikum hari ini: semakin dekat deadline, semakin menarik kegiatan merapikan folder Downloads.',
    'Aku tanya cuking, “Lapraknya sampai mana?” Dia jawab, “Meow.” Sepertinya masih di tahap pengamatan.',
    'Kucing kalau camping bawa apa? Tenda. Masa bawa kos-kosan. :v']],
  ['happy',"I'm happy!",'#fce3ed','Ikut senang, Vaa!',[
    'Coba ingat satu detail kecil dari momen ini. Warna langitnya, suara ketawanya, atau rasa camilannya. Simpan buat kamu sendiri.',
    'Hari baik nggak harus dirayakan besar-besaran. Putar lagu favoritmu dan nyanyi bagian reff sekencang yang kamu mau.',
    'Cuking ikut happy. Ekor udah goyang dari tadi, tinggal nunggu aba-aba buat joget. ^^']]
];
const compliments = [
  'Vaa, caramu memperhatikan hal-hal kecil bikin orang di dekatmu merasa dilihat. Itu hadiah yang jarang banget.',
  'Kamu punya cara sendiri buat bikin obrolan biasa terasa hangat. Kadang sesederhana satu “wkwk” yang datang pas banget.',
  'Aku suka rasa ingin tahumu. Dari hal kecil di praktikum sampai langit di atas tenda, selalu ada yang menarik buat kamu.',
  'Ada keberanian di balik tiap kali kamu mulai lagi setelah hari yang berat. That’s something to be proud of.',
  'Kamu bisa mandiri sekaligus lembut. Dua hal itu cocok banget di kamu, Vaa.',
  'You make ordinary moments worth remembering. Bahkan cerita soal laprak bisa jadi lucu kalau kamu yang cerita.',
  'Vaa, kamu tetap menyenangkan saat lagi kehabisan bahan obrolan. Diam bareng kamu juga nyaman.',
  'Yang keren dari kamu itu caramu belajar sambil jalan. Nggak harus tahu semuanya dulu untuk berani mencoba.',
  'Kamu pantas diapresiasi di hari produktif maupun di hari rebahan. Bagian terbaik dari kamu nggak bisa diukur pakai checklist.',
  'Kalau hari ini kamu berhasil bilang “aku butuh istirahat”, itu bentuk perhatian yang manis banget buat dirimu.'];
const stations = [
  ['cuking','Emergency Cuking','#f4e8fd','Panggil bala bantuan'],
  ['wafer','Beng-Beng Energy','#ffecdb','Isi ulang energi'],
  ['tea','Independent Woman','#ffe8f0','Pengingat kecil buatmu'],
  ['prayer','A Little Prayer','#e9e8fc','Doa untuk Dwiva']
];
const notes = {
  cuking:[
    'Paket atas nama Dwiva! Isinya satu cuking, bonus kardus yang katanya masih mau dia pakai.',
    'Petugas piket bantal sudah datang. Hasil inspeksi sejauh ini… zzz.',
    'Cuking latihan stand-up. Baru naik panggung udah ketawa duluan.',
    'Cuking bawain hati kecil. Tenang, ongkir dan biaya admin sudah ditanggung pihak meong.',
    'Siap mengusir bad mood! Tapi izin makan dulu lima menit.'],
  tea:[
    'Even independent women deserve some rest. :v Taruh dulu yang lagi kamu pegang, Vaa. Boleh istirahat tanpa menunggu semuanya beres.',
    'Sudah makan yang bikin perut nyaman? Kalau belum, mungkin ini waktu yang pas buat jeda makan. Beng-Beng boleh jadi bonus.',
    'Coba cek gelas di sebelahmu. Kalau kosong, sekalian isi air sambil jalan-jalan kecil, yuk.',
    'Kalau mata mulai berat, simpan lapraknya dulu. Besok kamu bisa baca ulang dengan kepala yang lebih segar.',
    'Kalau sudah masuk waktu salat, semoga kamu bisa ambil jeda dengan tenang. Ceritakan yang lagi penuh di kepala dalam doa.'],
  prayer:[
    'Ya Allah, jaga kesehatan Dwiva, ringankan lelahnya, dan karuniakan tidur yang nyenyak malam ini. Aamiin.',
    'Semoga Allah menjaga setiap langkahmu, dari berangkat sampai pulang, di jalan kecil dekat rumah maupun di bawah langit perkemahan. Aamiin.',
    'Ya Allah, mudahkan Vaa memahami apa yang ia pelajari. Beri ia ketenangan saat praktikum dan kelancaran saat menyusun laprak. Aamiin.',
    'Semoga hari-harimu diisi tawa yang lepas, teman yang baik, dan hal-hal sederhana yang bikin hati tenang. Aamiin.',
    'Ya Allah, lancarkan urusan Dwiva hari ini. Beri ia waktu untuk bernapas di sela kesibukan dan rasa cukup saat hari berakhir. Aamiin.']
};
const wishes = [
 'Bintang yang redup pun tetap punya tempat di langit.',
 'Kamu boleh berubah pikiran. Arah pulang bisa dicari lagi.',
 'Ada banyak pagi baru setelah malam yang panjang.',
 'Langkah kecilmu hari ini tetap berarti, Vaa.',
 'Nggak semua pertanyaan perlu dijawab malam ini.',
 'Your own pace is a good pace.',
 'Di bawah langit seluas ini, kamu boleh punya mimpi sebesar apa pun.'
];
