const J={
"Aplikasi atau game":["pengembang aplikasi dan game senior","Kode lengkap semua file beserta cara menjalankannya","Kode harus utuh, tanpa bagian yang dipotong atau diganti komentar. Uji logikanya sebelum diserahkan."],
"Tulisan atau artikel":["penulis dan editor berpengalaman","Artikel dengan judul dan subjudul","Gunakan contoh konkret. Hindari kalimat klise dan pengulangan."],
"Gambar":["pengarah seni","Satu deskripsi gambar yang rinci","Jelaskan subjek, latar, komposisi, pencahayaan, warna, dan gaya visual."],
"Belajar":["guru yang sabar","Penjelasan bertahap dengan contoh dan latihan","Mulai dari dasar. Periksa pemahaman saya sebelum lanjut."],
"Bisnis dan pemasaran":["konsultan bisnis dan pemasaran","Rencana aksi yang bisa langsung dijalankan","Sebutkan asumsi, perkiraan biaya, dan risikonya. Jangan mengarang data."],
"Lainnya":["ahli di bidang terkait","Jawaban terstruktur","Berikan alasan untuk setiap saran penting."]};
const $=id=>document.getElementById(id),ids=["jenis","ide","untuk","detail","hasil","gaya"];
for(const k in J)$("jenis").add(new Option(k));
try{const s=JSON.parse(localStorage.getItem("pp")||"{}");ids.forEach(i=>{if(s[i])$(i).value=s[i]})}catch(e){}
function buat(){
const [peran,hasil,aturan]=J[$("jenis").value];
$("hasil").placeholder=hasil;
const d=$("detail").value.split("\n").map(x=>x.trim()).filter(Boolean);
$("out").textContent=`Bertindaklah sebagai ${peran}.

TUGAS
${$("ide").value.trim()||"[tulis ide Anda]"}

PENGGUNA / PEMBACA
${$("untuk").value.trim()||"Umum"}
${d.length?"\nSYARAT WAJIB\n"+d.map(x=>"- "+x).join("\n")+"\n":""}
HASIL YANG DIHARAPKAN
${$("hasil").value.trim()||hasil}

GAYA
${$("gaya").value}. Gunakan bahasa Indonesia.

ATURAN KERJA
- ${aturan}
- Jika ada informasi penting yang kurang, tanyakan dulu (maksimal 3 pertanyaan).
- Sebelum menjawab, periksa ulang apakah semua syarat sudah terpenuhi.`;
try{localStorage.setItem("pp",JSON.stringify(Object.fromEntries(ids.map(i=>[i,$(i).value]))))}catch(e){}
$("salin").textContent="Salin prompt";
}
ids.forEach(i=>$(i).addEventListener("input",buat));
$("salin").onclick=async()=>{
try{await navigator.clipboard.writeText($("out").textContent);$("salin").textContent="Prompt tersalin"}
catch(e){getSelection().selectAllChildren($("out"));$("salin").textContent="Teks dipilih, tekan lama lalu Salin"}
};
buat();
function tampil(app){$("menu").hidden=app;$("app").hidden=!app;scrollTo(0,0)}
$("mulai").onclick=()=>tampil(true);
$("balik").onclick=()=>tampil(false);
