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
const SPECIES=['EP','MP','Lainnya'];
