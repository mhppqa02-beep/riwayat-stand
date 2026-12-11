/* Daftar pilihan untuk aplikasi Supervisor (tidak memakai MD saat dipakai).
   Kode harus sama dengan di Riwayat Stand. Tambah/ubah di sini lalu unggah file ini ke folder sv.
   DAFTAR: Wilayah → Unit → Block. UMUR: pilihan umur (bulan). SPECIES: pilihan species. */
const DAFTAR=[
 {w:'1',wn:'Subanjeriji',unit:[
  {u:'01',un:'Martapura',block:[{b:'1',bn:'Sungai Tuha'},{b:'2',bn:'Sungai Langit'}]},
  {u:'02',un:'Merbau',block:[{b:'1',bn:'Merbau 1'},{b:'2',bn:'Merbau 2'},{b:'3',bn:'Merbau 3'}]},
  {u:'03',un:'Gemawang',block:[{b:'1',bn:'BANDING ANYAR'},{b:'2',bn:'Subanjeriji'},{b:'3',bn:'Toman 1'},{b:'4',bn:'Toman 2'},{b:'5',bn:'Toman 3'}]},
  {u:'04',un:'Caban',block:[{b:'1',bn:'CABAN SELATAN'},{b:'2',bn:'Sodong Timur'},{b:'3',bn:'Sodong Utara'},{b:'4',bn:'CABAN UTARA'}]},
  {u:'05',un:'Sodong',block:[{b:'1',bn:'Sodong Barat'},{b:'2',bn:'Sodong Selatan'},{b:'3',bn:'Niru'},{b:'4',bn:'Lengi'}]}]},
 {w:'2',wn:'Benakat',unit:[
  {u:'06',un:'Lubuk Guci',block:[{b:'1',bn:'Lubuk Guci'},{b:'2',bn:'BAUNG SELATAN'}]},
  {u:'07',un:'Baung Utara',block:[{b:'1',bn:'Suban Ulu'},{b:'2',bn:'BAUNG UTARA'}]},
  {u:'08',un:'Tebing Indah',block:[{b:'1',bn:'Tebing Indah 1'},{b:'2',bn:'Tebing Indah 2'},{b:'3',bn:'IPUH'},{b:'4',bn:'Teras'}]},
  {u:'09',un:'Semangus',block:[{b:'1',bn:'DERAS'},{b:'2',bn:'CAWANG'},{b:'3',bn:'Selibing'}]},
  {u:'11',un:'Sialang',block:[{b:'1',bn:'BUKIT KULIM'},{b:'2',bn:'Penyembangan'},{b:'3',bn:'Sialang'},{b:'4',bn:'Medak'}]}]},
 {w:'3',wn:'Lematang',unit:[
  {u:'10',un:'Keruh II',block:[{b:'1',bn:'JENE'},{b:'2',bn:'Panglero'},{b:'3',bn:'KERUH 2'}]},
  {u:'13',un:'Lantingan',block:[{b:'1',bn:'Resam'},{b:'2',bn:'LANTINGAN BARAT'},{b:'3',bn:'Lantingan Timur'},{b:'5',bn:'Serdang Selatan'},{b:'6',bn:'Serdang Utara'}]},
  {u:'14',un:'Serai',block:[{b:'1',bn:'Serai'},{b:'2',bn:'IBUL'},{b:'3',bn:'LAGAN'}]},
  {u:'15',un:'Keruh I',block:[{b:'1',bn:'KERUH 1'},{b:'2',bn:'Koneng'},{b:'3',bn:'JERNIH'},{b:'5',bn:'Subat'}]}]}];
const UMUR=['2','6','12','24','36'];
const SPECIES=['EP','MP','CO','BP','AM','Lainnya'];
/* Jenis bibit dan ranking tanah (Soil Type). Nilai lain yang ada di data MD yang diunduh ikut muncul otomatis. */
const BIBIT=['Seed','Clone 148','Clone 47','Clone 227','Clone 517','Clone 006','Clone 007','Clone 005','Clone 157','Clone 187','E. Brassiana'];
const SOIL=['A','B','C','D','E'];
/* Jenis gulma (boleh pilih lebih dari satu). */
const GULMA=['Akar Sekat / Cakar elang (Uncaria sp.)','Akar Sidin (Lygodium Flexuosum)','Akar-Akaran (Cryptolepis sp.)','Akasia (Acacia mangium)','Alang Alang (Imperata Cylindrica)','Babatotan (ageratum conyzoides)','Balik Angin (Mallotus Poniculatus)','Belidang (Scleria Sumatrensis)','Demang (Eugenia sp.)','Endelung (Trema Orientalis)','Karimunting (Clidemia Hirta)','Keliat (Microcos Tomentosa)','Kenidai (Bridelia Tomentosa)','Kerinyu (Chromolaena Odorata)','Koto Hutan (Sauropus sp.)','Leban (Vitex sp.)','Mahang (Macaranga sp.)','Medang (Endiandra sp.)','Mempat (Cratoxyllum Formosum)','Pelangas (Aporosa Aurita)','Petai Belalang / Kayu Sage (Leucaena sp.)','Pulai / Pelawi (Alstonia sp.)','Putri Malu (Mimosa sp.)','Resam (Dicranopteris Linearis)','Rumput Jaringan (Panicum sp.)','Rumput Lilit Kain (Centotheca sp.)','Rumput mentebung (Cyrtococcum sp.)','Rumput Paitan (Ottochloa sp.)','Rumput Parit (Axonopus sp.)','Rumput Teki / Rumput Alang-alang (Cyperus sp.)','Santet (Rolandra sp.)','Sebusuk (Otophora sp.)','Sembung Rambat (Mikania Micranta)','Senduduk (Melastoma Malabatricum)','Seru / Puspa (Schima Wallichii)','Simpur (Dillenia Odorata)','Sunsalung (Psycotria sp.)','Tembelekan (Lantama Camara)','Lainnya'];
/* Nama Supervisor per Wilayah (kode Wilayah: daftar nama). */
const SUPERVISOR={'1':['Jumadi','Yayan Winanda'],'2':['Gimbar Alam S.Hut','Iriyanto'],'3':['Iqbal Alkharim','Tumijan']};
