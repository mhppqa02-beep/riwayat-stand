/* Isi tally sheet Supervisor. Ubah di sini untuk menambah/mengurangi pertanyaan.
   tipe: pilih = pilih satu, multi = boleh lebih dari satu (det = pertanyaan untuk tiap pilihan), dropdown / multidd (daftar di lists.js),
   md = diisi otomatis dari data MD bila umur bukan 2 bulan, angka, tanggal, teks (1 baris), catatan (beberapa baris)
   Laporan yang sudah dikirim menyimpan label + jawaban apa adanya, jadi perubahan di sini tidak mengubah laporan lama. */
const FORM=[
{t:'Data stand',items:[
 {k:'umur',l:'Umur tanaman',tipe:'dropdown',o:UMUR,u:'bulan'},
 {k:'luas',l:'Luas',tipe:'angka',u:'ha',md:'luas'},
 {k:'species',l:'Species',tipe:'dropdown',o:SPECIES,opt:'sp',md:'sp'},
 {k:'tgl_tanam',l:'Tanggal tanam',tipe:'tanggal',md:'bapT'},
 {k:'data_cat',l:'Catatan data stand',tipe:'catatan'}]},
{t:'Klon (Jenis Bibit)',items:[
 {k:'klon_lap',l:'Jenis bibit / klon',tipe:'dropdown',o:BIBIT,opt:'bibit',md:'bibit'},
 {k:'klon_campur',l:'Satu klon atau campuran?',tipe:'pilih',o:['Satu klon','Campuran','Tidak tahu']},
 {k:'klon_seragam',l:'Keseragaman tanaman antar klon',tipe:'pilih',o:['Seragam','Kurang seragam','Tidak seragam']},
 {k:'klon_cat',l:'Catatan klon',tipe:'catatan'}]},
{t:'Tanah',items:[
 {k:'tanah_rank',l:'Ranking tanah (Soil Type)',tipe:'dropdown',o:SOIL,opt:'soil',md:'soil'},
 {k:'tanah_jenis',l:'Jenis tanah',tipe:'pilih',o:['Mineral','Liat','Berpasir','Berbatu','Gambut']},
 {k:'tanah_drainase',l:'Drainase',tipe:'pilih',o:['Baik','Sedang','Buruk (sering tergenang)']},
 {k:'tanah_erosi',l:'Erosi',tipe:'pilih',o:['Tidak ada','Ringan','Berat']},
 {k:'tanah_topo',l:'Topografi',tipe:'pilih',o:['Datar','Landai','Bergelombang','Curam']},
 {k:'tanah_cat',l:'Catatan tanah',tipe:'catatan'}]},
{t:'Kondisi pohon',items:[
 {k:'pohon_tumbuh',l:'Pertumbuhan umum',tipe:'pilih',o:['Baik','Sedang','Buruk']},
 {k:'pohon_seragam',l:'Keseragaman tinggi',tipe:'pilih',o:['Seragam','Bervariasi','Sangat bervariasi']},
 {k:'pohon_tinggi',l:'Perkiraan tinggi rata-rata',tipe:'angka',u:'m'},
 {k:'pohon_daun',l:'Warna daun',tipe:'multi',o:['Hijau normal','Menguning','Kemerahan','Kering/layu']},
 {k:'pohon_kosong',l:'Tanaman mati/kosong terlihat',tipe:'pilih',o:['Sedikit','Sedang','Banyak']},
 {k:'pohon_cat',l:'Catatan pohon',tipe:'catatan'}]},
{t:'Gulma',items:[
 {k:'gulma_tutup',l:'Perkiraan penutupan gulma',tipe:'angka',u:'%'},
 {k:'gulma_tinggi',l:'Perkiraan tinggi gulma',tipe:'angka',u:'cm'},
 {k:'gulma_jenis',l:'Jenis gulma dominan',tipe:'multidd',o:GULMA},
 {k:'gulma_perlu',l:'Perlu penyiangan?',tipe:'pilih',o:['Tidak','Ya, bisa dijadwalkan','Ya, segera']},
 {k:'gulma_cat',l:'Catatan gulma',tipe:'catatan'}]},
{t:'Kejadian khusus (penyakit, hama, tumbang, dll.)',items:[
 {k:'kej_jenis',l:'Yang ditemukan',tipe:'multi',o:['Tidak ada','Penyakit batang/akar','Penyakit daun','Hama (stemborer dll.)','Gangguan satwa','Tumbang/rebah','Patah','Kebakaran','Pencurian/okupasi','Lainnya'],none:['Tidak ada'],det:[
  {k:'tingkat',l:'Tingkat kerusakan',tipe:'pilih',o:['Ringan','Sedang','Berat']},
  {k:'luas',l:'Perkiraan bagian stand yang terdampak',tipe:'angka',u:'%'},
  {k:'cat',l:'Keterangan kejadian',tipe:'catatan'}]}]},
{t:'Banjir / genangan',items:[
 {k:'banjir_status',l:'Status',tipe:'pilih',o:['Tidak ada','Bekas banjir','Sedang tergenang']},
 {k:'banjir_luas',l:'Perkiraan bagian stand yang tergenang',tipe:'angka',u:'%'},
 {k:'banjir_dalam',l:'Perkiraan kedalaman air',tipe:'angka',u:'cm'},
 {k:'banjir_lama',l:'Perkiraan lama tergenang',tipe:'angka',u:'hari'},
 {k:'banjir_cat',l:'Catatan banjir',tipe:'catatan'}]},
{t:'Kesimpulan',items:[
 {k:'usul',l:'Usulan tindakan',tipe:'multi',o:['Tidak perlu','Sulam','Penyiangan','Pemupukan','Pengendalian hama/penyakit','Perbaikan drainase','Lainnya'],none:['Tidak perlu'],det:[
  {k:'prio',l:'Prioritas',tipe:'pilih',o:['Rendah','Sedang','Tinggi']}]},
 {k:'pesan',l:'Pesan untuk PQA',tipe:'catatan'}]},
{t:'Lainnya',items:[
 {k:'lain',l:'Lainnya / catatan tambahan',tipe:'catatan'}]}];
/* Foto: peta dan lapangan */
const FOTO=[{k:'peta',l:'Foto peta',max:3},{k:'lap',l:'Foto lapangan',max:8}];
