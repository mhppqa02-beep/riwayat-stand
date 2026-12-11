/* Penyimpanan di perangkat (IndexedDB) dan panggilan ke server (Google Apps Script). */
const DBN='riwayatStand';
function idb(){return new Promise((ok,no)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function idbDo(mode,fn){const db=await idb();return new Promise((ok,no)=>{const tx=db.transaction('kv',mode),st=tx.objectStore('kv');const req=fn(st);tx.oncomplete=()=>{db.close();ok(req&&req.result)};tx.onerror=tx.onabort=()=>{db.close();no(tx.error)}})}
const idbGet=k=>idbDo('readonly',s=>s.get(k));
const idbSet=(k,v)=>idbDo('readwrite',s=>s.put(v,k));
const idbDel=k=>idbDo('readwrite',s=>s.delete(k));
const idbKeys=()=>idbDo('readonly',s=>s.getAllKeys());
async function api(body){if(!SERVER_URL)throw new Error('URL server belum diisi (config.js)');
 const r=await fetch(SERVER_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),redirect:'follow'});
 const t=await r.text();let j;try{j=JSON.parse(t)}catch(e){throw new Error('Jawaban server tidak terbaca')}
 if(j&&j.ok===false)throw new Error(j.err||'Ditolak server');return j}
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const SKEY='rs_session';
function getSession(){try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');return s&&s.exp>Date.now()?s:null}catch(e){return null}}
function setSession(s){try{localStorage.setItem(SKEY,JSON.stringify(s))}catch(e){}}
function clearSession(){try{const s=JSON.parse(localStorage.getItem(SKEY)||'null');if(s){s.exp=0;localStorage.setItem(SKEY,JSON.stringify(s))}}catch(e){}}
/* Masuk: online -> server memeriksa ID/sandi; offline -> dicocokkan dengan sidik sandi terakhir yang tersimpan di HP ini. */
async function login(id,pw){const old=(()=>{try{return JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){return null}})();
 const h=await sha('rs|'+id+'|'+pw);
 if(navigator.onLine&&SERVER_URL){try{const j=await api({a:'login',id,pw});const s={id,token:j.token,admin:!!j.admin,exp:Date.now()+30*864e5,h};setSession(s);return s}catch(e){if(!/fetch|network|Failed/i.test(e.message))throw e}}
 if(old&&old.id===id&&old.h===h){old.exp=Date.now()+30*864e5;setSession(old);return old}
 throw new Error(navigator.onLine?'Server tidak bisa dihubungi':'Offline: masuk pertama kali harus online')}
