### Resep `kisah-heroik-kartun` — Kisah Heroik Nyata, Kartun Sinematik (dari video contoh masinis kereta terbakar)

Rasa intinya: **cerita nyata seorang biasa yang berkorban, diceritakan seperti film pendek
animasi.** Tokoh karikatur bergaris tinta (gemuk, berkumis, pipi merah, ekspresi besar) di
dunia yang dilukis dengan cahaya film: malam biru tinta vs api oranye. Potongan cepat
(±1,2 dtk/shot), VO pelan, subtitle kuning 2–4 kata. Tanpa judul, tanpa CTA. Jangan meniru
tokoh/judul video contoh; bentuk tokoh, nama, dan dunia dibuat sendiri untuk tiap kisah.

**Cocok untuk:** kisah pahlawan tak dikenal, penyelamatan, pengorbanan, keputusan moral, "orang
biasa yang menyelamatkan banyak orang", sejarah kemanusiaan, kisah inspiratif singkat.

#### A. Formula naskah (bagian paling penting gaya ini)

**Ketukan cerita (60–100 dtk, ±2,3 kata/dtk bahasa Indonesia; versi 45 dtk: gabungkan 3–5 & 10–11):**

| # | Ketukan | Fungsi | Contoh pola kalimat |
|---|---|---|---|
| 1 | **Hook in medias res** (0–4 dtk) | puncak bahaya + keputusan yang membingungkan | "Dia berdiri di tengah api, di kereta yang melaju… dan dia menolak melompat." |
| 2 | **Taruhan berangka** | siapa yang terancam, angka konkret, mereka tidak sadar | "Di belakangnya, 400 orang tidur pulas." |
| 3 | **Pemicu** | satu kejadian fisik yang bisa digambar | "Semburan api meledak dari tungku…" |
| 4 | **Usaha gagal ×2** | tiap usaha ditutup kalimat 2–3 kata | "Pintunya tidak mau menutup." · "Remnya macet." |
| 5 | **Ringkasan taruhan** | satu kalimat yang bisa jadi judul | "Sekarang: kereta terbakar, tanpa rem." |
| 6 | **Godaan jalan keluar** | dialog langsung tokoh lain | "Lompat! Lompat bersama kami!" |
| 7 | **Membuatnya manusia** | takut juga; keluarga/benda pribadi | "Dia juga takut. Di rumah ada istri dan anak kecil." |
| 8 | **Kebaikan kecil** | karakter lewat tindakan | "Tapi dia lebih dulu mengajari mereka cara melompat…" |
| 9 | **Keputusan (dialog)** | kalimat paling dikutip, shot heroik | "Kalau aku lompat, semua mati. Aku tetap di sini." |
| 10 | **Penderitaan + jam berdetak** | dua ketegangan sekaligus, tanpa gore | "Api melahap bajunya, lengannya…" · "Stasiun makin dekat." |
| 11 | **Usaha terakhir → berhasil sedikit** | kemenangan kecil yang terasa nyata | "Bergerak… sedikit." |
| 12 | **Ironi + nama + epilog** | yang diselamatkan tidak tahu; nama disebut terakhir; benda pribadi dibayar | "Tak satu pun tahu… Namanya ___." · keluarga menerima penghargaan |

**Aturan bahasa:**
- **Masa kini** sepanjang cerita ("Dia meraih tuas rem"), tanpa "telah/sudah". Kalimat 3–9
  kata, fragmen boleh ("Tarik. Tarik lagi.").
- **Repetisi ritmis** 2–3 kali per video ("Tidak mau menutup." / "Tidak mau bergerak.").
- **Dialog langsung maks. 4**, pendek, selalu di titik balik.
- **Nama tokoh ditahan sampai ketukan 12.** Sebelumnya: "sang masinis", "dia".
- **Jangan berkhotbah:** tanpa kata "pahlawan", "luar biasa", "inspiratif", tanpa moral diucapkan,
  tanpa ajakan follow/like. Penutup = gambar epilog + kalimat fakta terakhir.
- **Benda pribadi yang "dibayar"**: perkenalkan di ketukan 7 (foto keluarga, cincin, surat),
  munculkan lagi di ketukan 12.

**Fakta (wajib, karena kisah nyata):**
- Sebelum naskah ditulis, kumpulkan fakta dari sumber (berita/arsip): nama, tahun, tempat,
  jumlah orang, akhir kisah, penghargaan. Tulis daftar fakta + sumbernya di atas `naskah.md`.
  Bila tidak bisa memverifikasi, katakan ke user dan tandai kalimatnya; **jangan mengarang**
  angka, nama, atau dialog yang tercatat.
- Dialog yang tidak tercatat persis → tulis sebagai "rekonstruksi" di catatan naskah (bukan di
  layar), dan jangan ubah inti faktanya.
- Kisah kematian/luka bakar: tanpa darah dan luka terbuka. Penderitaan ditunjukkan lewat jelaga,
  baju robek-hangus, keringat, mata terpejam, api di sekitar — bukan tubuh rusak.

#### B. Tokoh (2D kanvas, garis tinta)

- **Proporsi karikatur:** tokoh utama gemuk-kokoh (badan ±2× lebar kepala), kepala bulat, leher
  pendek. Tokoh pendukung dibuat **siluet kontras** (kurus-panjang, rambut kribo, ikat kepala,
  kacamata bulat) supaya langsung dibedakan dalam shot 1 detik.
- **Wajah:** mata kecil oval hitam dengan kilau putih; saat kaget = bulat besar putih + pupil kecil.
  Pipi lingkaran merah muda `#E8828A` alpha 0,6. Kumis/rambut/alis = **kumpulan goresan tinta
  pendek** (20–60 garis acak berbenih `rng`), bukan bentuk polos. Ekspresi besar: mulut terbuka
  lebar berlidah merah, gigi menggertak (kotak putih + garis), air mata biru muda, keringat.
- **Garis:** outline `#1E1414`, tebal 5–9 px (di 1080), **tebal-tipis** seperti kuas: gambar path
  dua kali (stroke tipis + stroke tebal di sisi bayangan) atau ubah `lineWidth` per segmen.
- **Tekstur hatching:** garis pendek 2 px di lipatan baju, bulu lengan, bayangan. Ini ciri utama
  yang membedakan dari kartun flat biasa.
- **Pewarnaan:** flat + cel 2 tingkat; **rim light** warna sumber cahaya babak (oranye api / biru
  bulan) di sisi tokoh yang menghadap cahaya (`source-atop`).
- **Kontinuitas kondisi:** variabel `luka` 0→1 yang naik sepanjang cerita: bercak jelaga
  (`#2A2020`, alpha 0,7) bertambah di baju & kulit, baju sobek di tepi, kulit sedikit memerah.
  Epilog: perban putih di kepala, mata terpejam tenang.
- **Pakaian sederhana & jelas:** kemeja putih krem `#F1ECE4` + suspender oranye `#E07A2E` + topi
  pet hitam (masinis), dst. Satu warna kuat per tokoh.

#### C. Dunia & cahaya (color script per babak)

Latar dilukis **lebih detail dan lebih "lukisan" dari tokoh** (gradien halus, kabut, blur),
supaya tokoh tetap terbaca. Tiap babak punya palet sendiri:

| Babak | Ketukan | Palet | Cahaya |
|---|---|---|---|
| Sunyi/malam | 1–2, 12 awal | `#151A23 #2F4782 #5C73A8 #8B96AE` | bulan dingin, jendela kuning hangat kecil `#F2C25C` |
| Bahaya/api | 3–11 | `#F48B49 #F2B45C #F9D869 #DF7252` + bayangan `#563139` | api dari bawah/samping, bloom besar, bara |
| Epilog siang | 12 akhir | krem `#F5E9D6`, biru dinding `#8FA7C8`, hijau `#2E8B57`, emas `#C9A24B` | cahaya jendela lembut, sinar miring |

- **Api bergaya:** lidah api = kurva berlapis 3 warna (merah-oranye luar, oranye, kuning-putih
  dalam), bentuk dari `nz(t)` supaya menjilat, tanpa partikel realistis. Bara: titik oranye
  yang naik sambil berkedip. Asap: gumpalan bulat gelap `#1A1E28` bertekstur, bergulung pelan.
- **Kedalaman:** depan (bara, uap, bingkai jendela) · tengah (tokoh) · belakang (latar blur
  `ctx.filter='blur(4–8px)'`). Kabut tipis di babak malam.
- **Grain + vignette** halus di semua shot; panas: distorsi riak ringan di atas api (opsional).

#### D. Kamera & ritme potongan (pembeda utama gaya ini)

- **Satu frasa subtitle ≈ satu shot.** Rata-rata 1–1,5 dtk; momen kunci (keputusan, usaha
  terakhir, epilog) 2,5–3 dtk. Video 60 dtk ≈ 40–50 shot.
- Tiap shot **selalu bergerak**: dorong masuk 3–6%, geser kecil, atau naik/turun. Tidak ada shot diam.
- **Daftar shot (putar bergantian):** close-up wajah · extreme close-up tangan/benda (foto,
  tuas, roda, medali) · **low angle heroik** (untuk keputusan; tokoh mengisi layar, api di
  belakang) · over-the-shoulder ke bahaya · wide establishing (kendaraan/gedung kecil di
  lanskap malam, bulan, asap) · overhead · POV tokoh.
- **Pola cerita lewat shot:** ketukan 7 → extreme close-up benda pribadi; ketukan 9 → low angle
  terlama; ketukan 11 → close-up tangan + benda mekanis bergerak (percikan); ketukan 12 → wide
  tenang, lalu epilog terang.
- **Transisi:** potong langsung (dominan). Ganti babak/tempat: match cut bentuk (roda → jam,
  api → matahari pagi) atau gelapkan ke biru tua (bukan putih). Tanpa wipe/geser halaman.
- Kamera berguncang kecil saat ledakan & tumbukan; slow-motion ringan di keputusan.

#### E. Subtitle & teks

- **Kuning `#E6C820`** (aslinya ±`#D8BE1B`), sans bulat tebal: **Fredoka 700** (cadangan:
  Rubik 800). Ukuran 62–68 px di lebar 1080. Outline gelap `#1E1414` 4 px + bayangan jatuh
  lembut (offset 0,3, blur 6). Tanpa kotak, tanpa kata aksen warna lain.
- **2–4 kata per tampil**, berganti mengikuti `KATA`; tengah horizontal, **y ≈ 1500** (±78%).
  Muncul: fade 0,08 dtk + naik 6 px. Kalimat dua baris hanya untuk nama di ketukan 12.
- Tidak ada judul, chip, label, atau teks lain di layar. Teks dalam dunia (papan stasiun, nama
  kereta) boleh.

#### F. Suara

- **VO:** pria (atau perempuan) bersuara dalam, tenang, bercerita — bukan bersemangat. Tempo
  lambat (ElevenLabs `speed` 0,92–0,95), jeda panjang setelah kalimat penutup ketukan. Tag nada
  maks. satu per kalimat: `[tense]`, `[softly]`, `[whispers]` untuk dialog keputusan.
- **Ambience terus-menerus** (aslinya tidak pernah hening): dengung kereta/kota/angin sesuai
  dunia, vol 0,15–0,2, + gemeretak api di babak api (vol 0,25).
- **Musik:** dasar sinematik pelan yang naik di ketukan 9–11 lalu lembut di epilog. Konektor
  terbatas tidak bisa membuat musik → cadangan piano numpy (Langkah 5) dengan akor minor lambat,
  nada rendah ditahan, naik satu oktaf di epilog.
- **Efek (5–8):** ledakan api (pemicu), dentang logam (pintu tungku), derit tuas, desis uap,
  jeritan rem + percikan (ketukan 11), sunyi sesaat sebelum nama disebut, denting lembut medali.

#### G. Tata letak 9:16

Wajah tokoh y≈450–1100 (close-up boleh memenuhi lebar); aksi tangan/benda y≈700–1300;
**sepertiga bawah gelap/tenang** di sekitar y≈1500 untuk subtitle (gelapkan dengan gradien lokal
bila latar terang, mis. api atau epilog).

#### H. Cara membangun (kanvas 2D, pola)

1. Kanvas 1080×1920, `SCENE.frame(t)` memilih shot dari tabel `SHOT=[{mulai, fungsi, kam}]` yang
   diturunkan dari `KATA` (satu shot per frasa). Fungsi shot menggambar latar → tokoh → FX →
   grain/vignette → subtitle.
2. **Tokoh = fungsi gambar berparameter** (`masinis(ctx,{pose, ekspresi, luka, cahaya})`), dipakai
   ulang di semua shot dengan skala & potongan berbeda. Goresan kumis/rambut dari `rng(benih)`
   tetap → tidak berkedip antar-frame.
3. **Latar per tempat** digambar sekali ke kanvas offscreen (gerbong, kabin, lanskap malam,
   ruang upacara), lalu diberi gerak kamera + lapisan api/bara yang dihitung per frame.
   Blur latar dihitung sekali (simpan versi blur di offscreen).
4. Api, bara, asap, uap = sistem partikel berbenih dari `t` (bukan `Math.random` per frame).
5. **Mode gambar user (opsional):** bila user mengunggah ilustrasi sendiri (mis. dari generator
   gambar lain) per shot, pakai sebagai latar shot dengan Ken Burns (dorong/geser), tambahkan
   lapisan bara/asap/api kode, grain, dan subtitle. Gaya visual mengikuti gambar user; ritme,
   subtitle, dan suara tetap dari resep ini.

**Kinerja HP:** offscreen latar ≤1080×1920 per tempat (maks. 5 tempat), partikel ≤300 aktif,
blur hanya pada offscreen statis.

**Gambar uji:** detik 0,5 (close-up tokoh di tengah api, rim light + bara), ±3 (wide establishing
malam biru, kontras dengan api), ±7 (extreme close-up benda/tangan + subtitle kuning terbaca).

**Revisi cepat:** terlalu datar/kartun anak → tambah hatching, rim light, blur latar, grain ·
terasa slide → pastikan tiap frasa ganti shot dan tiap shot bergerak · subtitle tenggelam di api
→ gradien gelap lokal di bawah + outline lebih tebal · cerita terasa ceramah → hapus kalimat
moral, akhiri dengan fakta epilog · kurang tegang → tambah shot "jam berdetak" (stasiun/jarak
mendekat) di sela penderitaan.
