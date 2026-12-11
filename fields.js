/* Daftar kolom yang dibaca dari Master Data SAP.
   [kunci, label tampilan, [nama judul kolom yang dicari], tipe]  tipe: t=teks n=angka d=tanggal
   Judul dicocokkan tanpa spasi/tanda baca; cocok persis dulu, lalu awalan. */
const FIELDS=[
['jenis','Jenis Assesment',['Jenis Assesment','Jenis Assessment'],'t'],
['umur','Umur (bulan)',['Umur (bulan)','Umur'],'n'],
['w','Wilayah',['Wilayah'],'t'],['wn','Nama Wilayah',['Nama Wilayah'],'t'],
['u','Unit',['Unit'],'t'],['un','Nama Unit',['Nama Unit'],'t'],
['b','Block',['Block'],'t'],['bn','Block Name',['Block Name','Nama Block'],'t'],
['c','Comp',['Comp','Compartment'],'t'],['s','Stand',['Stand'],'t'],
['luas','Luas',['Luas','Luas (ha)'],'n'],
['lahan','Jenis Lahan',['Jenis Lahan','Land Type'],'t'],
['sp','Species',['Species','Spesies','Jenis Tanaman'],'t'],
['bibit','Jenis Bibit (klon)',['Jenis Bibit'],'t'],
['soil','Soil Type',['Soil Type','Soil','Jenis Tanah','Kelas Tanah'],'t'],['site','Site Class',['Site Class','Kelas Site','Site Index','Site'],'t'],
['topo','Topography',['Topography','Topografi','Topo','Kelerengan','Lereng','Slope'],'t'],
['ps','Planting Supervisor',['Planting Supervisor'],'t'],
['pc','Planting Contractor',['Planting Contractor'],'t'],
['bap','Tanggal BAP',['Tanggal BAP','Tgl BAP'],'d'],
['bapT','Tgl BAP Tanam',['Tgl BAP Tanam','Tanggal BAP Tanam','BAP Tanam'],'d'],
['bapS','Tgl BAP Sulam',['Tgl BAP Sulam','Tanggal BAP Sulam','BAP Sulam'],'d'],
['py1','Tgl BAP PY1',['Tgl BAP PY1','Tanggal BAP PY1','BAP PY1','PY1'],'d'],
['pyk1','Tgl BAP PYK1',['Tgl BAP PYK1','Tanggal BAP PYK1','BAP PYK1','PYK1'],'d'],
['py2','Tgl BAP PY2',['Tgl BAP PY2','Tanggal BAP PY2','BAP PY2','PY2'],'d'],
['pyk2','Tgl BAP PYK2',['Tgl BAP PYK2','Tanggal BAP PYK2','BAP PYK2','PYK2'],'d'],
['py3','Tgl BAP PY3',['Tgl BAP PY3','Tanggal BAP PY3','BAP PY3','PY3'],'d'],
['pyk3','Tgl BAP PYK3',['Tgl BAP PYK3','Tanggal BAP PYK3','BAP PYK3','PYK3'],'d'],
['py4','Tgl BAP PY4',['Tgl BAP PY4','Tanggal BAP PY4','BAP PY4','PY4'],'d'],
['pyk4','Tgl BAP PYK4',['Tgl BAP PYK4','Tanggal BAP PYK4','BAP PYK4','PYK4'],'d'],
['tgl','Tanggal Assessment',['Tanggal Assessment','Tgl Assessment'],'d'],
['strip','Total Strip',['Total Strip'],'n'],
['intens','Intensitas (%)',['Intensitas(%)','Intensitas'],'n'],
['pstrip','Panjang Strip/Stand (m)',['Panjang Strip/Stand(m)','Panjang Strip/Stand','Panjang Strip'],'n'],
['sr','Stocking Rate',['Stocking Rate','SR'],'n'],['hidup','Hidup %',['Hidup %','Hidup'],'n'],['mati','Mati %',['Mati %','Mati'],'n'],
['t','Mean Tinggi (m)',['Mean Tinggi'],'n'],['dbh','Mean DBH (cm)',['Mean DBH'],'n'],
['vph','Volume/ha',['Volume Per Ha'],'n'],['tsv','TSV (m³)',['Total Stand Volume','TSV'],'n'],
['mai','MAI',['MAI Stand'],'n'],['qi','QI %',['Quality Index','QI'],'n'],
['gt','Tinggi Gulma (cm)',['Tinggi Gulma'],'n'],['gtk','Kategori Tinggi',['Kategori Tinggi'],'t'],
['gp','Penutupan (%)',['Penutupan(%)','Penutupan'],'n'],['gpk','Kategori Penutupan',['Kategori Penutupan'],'t'],
['gn','Penilaian',['Penilaian'],'t'],
['hama','Hama (stemborer)',['Hama(stemborer)','Hama'],'n'],['pyk','Penyakit (%)',['Penyakit (%)','Penyakit'],'n'],
['hl','Hama/Penyakit Lain',['Hama/Penyakit Lain'],'n'],
['rk','Rekom Kondisi Tanaman',['Rekom Kondisi Tanaman'],'t'],['ar','Analysis Result',['Analysis Result'],'t'],
['rp','Rekom Perawatan',['Rekom Perawatan'],'t'],['rh','Rekom Hama & Penyakit',['Rekom Hama & Penyakit'],'t'],
['sr2','SR 2 bln',['Stocking rate Umur 2 Bulan','Stocking rate Umur 2'],'n'],
['sr6','SR 6 bln',['Stocking rate Umur 6 Bulan','Stocking rate Umur 6'],'n'],
['sr12','SR 12 bln',['Stocking rate Umur 12 Bulan','Stocking rate Umur 12'],'n'],
['t6','Tinggi 6 bln',['Tinggi Pohon 6 Bln','Tinggi Pohon 6'],'n'],['t12','Tinggi 12 bln',['Tinggi Pohon 12 Bln','Tinggi Pohon 12'],'n'],
['d12','DBH 12 bln',['DBH Pohon 12 Bln','DBH Pohon 12'],'n'],['v12','VPH 12 bln',['VPH (m³) 12 Bln','VPH 12'],'n'],
['m12','MAI 12 bln',['MAI 12 Bln','MAI 12'],'n'],
['ro','Bulan/Tahun RO',['Bulan/Tahun RO'],'t']];
const REQUIRED=['s','c','tgl','umur','bibit'];
const KEYS=FIELDS.map(f=>f[0]);
const nk=s=>String(s??'').toLowerCase().replace(/[^a-z0-9]/g,'');
/* Cocokkan judul kolom -> indeks. Hasil: {key: index} (-1 bila tidak ada) */
function autoMap(headers){const H=headers.map(nk),used=new Set(),map={};
 for(const [k,,al] of FIELDS){const i=H.findIndex((h,j)=>!used.has(j)&&al.some(a=>nk(a)===h));map[k]=i;if(i>=0)used.add(i)}
 for(const [k,,al] of FIELDS){if(map[k]>=0)continue;const i=H.findIndex((h,j)=>!used.has(j)&&h&&al.some(a=>nk(a).length>=4&&h.startsWith(nk(a))));map[k]=i;if(i>=0)used.add(i)}
 return map}
/* Tanggal: angka seri Excel, yyyy-mm-dd, dd.mm.yyyy, dd/mm/yyyy (hari lebih dulu) -> 'yyyy-mm-dd' */
function isoDate(v){if(v==null)return '';if(v instanceof Date&&!isNaN(v))return v.getFullYear()+'-'+String(v.getMonth()+1).padStart(2,'0')+'-'+String(v.getDate()).padStart(2,'0');
 const s=String(v).trim();if(!s||/^0+([.,]0+)?$/.test(s))return '';
 if(/^\d{5}(\.\d+)?$/.test(s)){const d=new Date(1899,11,30);d.setDate(d.getDate()+Math.floor(+s));return isoDate(d)}
 let m=s.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');
 m=s.match(/^(\d{1,2})[-./](\d{1,2})[-./](\d{2,4})/);if(m){const y=m[3].length===2?'20'+m[3]:m[3];return y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')}
 return s}
