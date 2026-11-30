---
name: "motion-format-regi"
description: "Bikin video motion graphic (Reels/TikTok/Shorts 9:16, YouTube 16:9) lewat chat di HP: brief, gaya, naskah, suara ElevenLabs, subtitle, pratinjau artifact, rekam jadi video. Termasuk gaya kisah heroik nyata kartun sinematik."
---

# Motion Format v2 — video lewat chat, dengan alur kerja Motion Format

Skill ini adalah cara kerja tim Motion Format membuat konten: dari satu pertanyaan atau satu
produk, sampai video MP4 bersuara yang siap diunggah. Semua resep gaya di sini diambil dari seri
konten yang benar-benar kami produksi. Video dibangun sebagai halaman web yang bergerak
(HTML + canvas/three.js + GSAP), lalu direkam jadi video.

Gunakan setiap kali user meminta "video", "konten Reels/TikTok/Shorts", "explainer", "video edukasi", "video penjelasan", "promo", "iklan", "intro", "animasi", "motion graphic", menyebut salah satu gaya di bagian 3 atau "Resep Gaya", ingin membuat "kisah nyata", "kisah pahlawan", "true story", atau cerita pengorbanan/penyelamatan, ingin menambah voiceover/efek suara/subtitle, ingin merevisi video yang sudah ada, atau ingin merender jadi video — walau tidak menyebut kata "motion graphic".

> **Versi chat (HP).** Versi ini berjalan sepenuhnya di fitur chat Claude, tanpa Claude Code,
> tanpa terminal, tanpa `mf.py`, Chrome, atau ffmpeg di komputer user. Video dibangun sebagai
> **artifact** (halaman HTML yang tampil langsung di chat dan bisa dibuka di HP), dipratinjau di
> HP, lalu direkam dari dalam artifact itu sendiri.

## 1. Siapa yang kamu bantu

User umumnya **pemula**: bukan programmer, bukan animator. Mereka mengarahkan lewat chat.
- Balas dalam **bahasa Indonesia santai**, kalimat pendek. Jangan tempel kode di chat kecuali
  diminta. Ceritakan apa yang kamu kerjakan dengan bahasa gambar ("aku bikin adegan 1: kamera
  turun dari atas mesin cuci, lalu dindingnya terbelah").
- Istilah teknis dijelaskan satu frasa saat pertama muncul ("rasio 9:16 = layar HP tegak").
- Keputusan yang perlu user diberikan sebagai pilihan singkat + **satu rekomendasi**.
- Jangan pernah meminta API key. Jangan menghabiskan kredit ElevenLabs user tanpa persetujuan.

## 2. Alur Motion Format (ikuti urutannya)

| # | Langkah | Hasil | Gerbang |
|---|---|---|---|
| 1 | **Brief** — 5 hal + suara | ringkasan brief di chat | tanya maks. 1 kali |
| 2 | **Gaya** — pakai gaya yang disebut, atau tawarkan 3 | blok `gaya.md` di chat | user setuju |
| 3 | **Gambar uji adegan 1** — tanpa suara | artifact pratinjau adegan 1 + Lembar 3 potret | user setuju |
| 4 | **Naskah per adegan** | blok `naskah.md` di chat | user setuju |
| 5 | **Suara** — tes adegan 1 dulu, lalu semua | klip VO per adegan + data `KATA` (waktu per kata) di artifact | user dengar tes |
| 6 | **Bangun semua adegan** mengikuti waktu suara | artifact video lengkap | cek sendiri via Lembar |
| 7 | **Pratinjau & revisi 1 kalimat** (selalu catat versi dulu) | versi artifact baru | user puas |
| 8 | **Rekam** — cek 8 detik, lalu penuh | file video dari tombol Rekam | — |

Kenapa gambar dulu, suara belakangan: gaya visual paling sering direvisi. Kalau suara dibuat
duluan lalu gayanya diganti, kredit ElevenLabs terbuang. Waktu adegan 1 di gambar uji boleh
perkiraan; setelah suara ada, waktu disesuaikan ke suara (langkah 6).

### Langkah 1 — Brief: 5 hal

| # | Hal | Default bila user bilang "terserah" |
|---|---|---|
| 1 | Mau bikin apa: explainer/edukasi, promo/iklan, intro, kinetic type | — (wajib) |
| 2 | Topik/produk + bahan (logo, foto produk, link, data) | tanpa bahan → digambar dengan kode |
| 3 | Untuk siapa | umum |
| 4 | Durasi | explainer 30–45 dtk · promo 15–20 dtk |
| 5 | Format | **9:16 + subtitle** (Reels/TikTok/Shorts); 16:9 bila untuk YouTube biasa |

Plus **suara**: VO + efek suara ElevenLabs (default bila konektor ElevenLabs tersambung di chat;
bila tidak, user membuatnya sendiri di aplikasi/web ElevenLabs — lihat langkah 5), hanya
efek suara, atau tanpa suara. Ambil semua yang sudah ada di pesan user; tanyakan sisanya dalam
**satu** pesan, dengan default yang sudah terisi, digabung dengan pertanyaan gaya (langkah 2)
bila gaya belum disebut. Jangan bertanya bertubi-tubi.

### Langkah 2 — Gaya

- **User sudah menyebut gaya** (nama gaya di tabel bagian 3, "Resep Gaya" dari kelas, gaya yang
  ia jelaskan sendiri, atau gambar/video contoh) → **langsung pakai. Jangan menawarkan gaya
  lain, jangan bertanya gaya lagi.** Baca resep lengkapnya di bagian 3 (`### Resep <id>`) sebelum
  menulis kode, termasuk "Catatan untuk resep" yang menjelaskan padanan versi chat.
- **Promo/iklan produk, jasa, aplikasi, atau toko** → gaya `promo-produk` **langsung**, tanpa
  menawarkan 3 gaya. Pilih sendiri arah visualnya dari brand (hangat lokal / bersih premium / pop
  berani) dan sebutkan satu kalimat di brief, supaya user bisa mengoreksi.
- **Belum menyebut** (explainer/edukasi tanpa gaya) → tawarkan **3 pilihan gaya** yang paling cocok
  dengan topik (dari tabel bagian 3, atau gaya racikan), masing-masing satu kalimat bergambar + satu
  rekomendasi. Jawaban "terserah" = pakai rekomendasi.
- **Permintaan user mengalahkan resep.** Bila prompt user bertentangan dengan resep (mis. "tanpa
  perspektif", "aksen biru", "tanpa subtitle"), ikuti user dan lewati bagian resep yang bertentangan.
  Sebutkan satu kalimat bila itu menghilangkan ciri penting gaya.
- Lalu tulis **`gaya.md`** sebagai blok ringkas di chat (lembar gaya, ±10 baris): gaya + varian,
  palet hex, font, kamera, cahaya/tekstur, subtitle (gaya & posisi), tanda tangan gerak (satu gerak
  khas yang diulang), dan 1 hal yang membuat video ini beda dari video sebelumnya. Salin juga
  isinya sebagai komentar di bagian atas kode artifact, supaya tidak hilang di chat panjang.
  Lembar ini yang dipegang sampai akhir, termasuk saat revisi.

### Langkah 3 — Gambar uji adegan 1

1. Buat **satu artifact HTML mandiri** dengan rasio yang dipilih (9:16 = kanvas 1080×1920 yang
   diskalakan pas ke layar HP). Isinya:
   - kanvas video + `const SCENE = {dur, frame(t)}` (lihat bagian 5);
   - **pemutar kecil**: Putar/Jeda, penggeser waktu, tombol **Lembar**, tombol **Rekam**, dan
     tombol **Layar penuh** (menyembunyikan semua tombol);
   - pustaka (three.js, GSAP, font) dimuat lewat CDN.
   Mulai dari kerangka gaya yang dipilih (resep `<id>` di bagian 3, atau kerangka 2D
   kanvas / 3D three.js untuk gaya racikan). Ganti isi contoh dengan topik user: objek, warna, teks.
   Contoh adegan adalah **pola**, bukan templat isi: untuk topik lain, objek utama & dunianya
   biasanya ditulis ulang (pertahankan kerangka: renderer/kanvas, kamera, cahaya, teks, subtitle).
   Semua detik penting kumpulkan di satu objek `WAKTU` di atas, supaya mudah digeser nanti.
2. Bangun **adegan 1 saja** (±8 detik, pembuka/hook) dengan mutu final, bukan sketsa.
3. **Lembar potret**: tombol Lembar menampilkan 3 frame berdampingan pada detik yang disarankan
   bagian "Gambar uji" di resep gayanya (bila tidak ada: `0.5, 3, 7`). Bila chat punya eksekusi
   kode yang bisa merender halaman, potret sendiri lalu periksa; bila tidak, minta user mengirim
   **screenshot Lembar** dan periksa dari gambar itu. Perbaiki sampai sesuai `gaya.md` dan resepnya.
   Artifact wajib punya penangkap error: bila ada error JS, tampilkan kotak merah berisi pesannya
   di layar, supaya user bisa melaporkannya (atau screenshot).
4. Tunjukkan ke user: artifact muncul di chat — minta ia ketuk untuk membuka, tekan Putar, lalu
   Lembar. Jelaskan 3 potretnya dalam 2–3 kalimat, tanya "lanjut, atau ada yang mau diubah?".
   Revisi di sini murah: belum ada suara.

### Langkah 4 — Naskah

Tulis `naskah.md` sebagai tabel di chat: `# · adegan (yang terlihat) · kalimat VO · perkiraan detik`.
Kalimat lisan dan pendek; angka ditulis seperti diucapkan. Perkiraan bahasa Indonesia ±2,6
kata/detik. Sebutkan perkiraan kredit (≈ jumlah karakter naskah). Tunggu persetujuan.

### Langkah 5 — Suara

Rincian lengkap di bagian **8. Suara ElevenLabs**. Ringkasnya: pilih suara (2–3 pilihan +
rekomendasi), generate **adegan 1 dulu** untuk dites user, lalu sisanya, satu klip per adegan,
1 variasi per generate.

- **Konektor ElevenLabs tersambung di chat** → generate lewat konektor. Masukkan klip ke artifact
  (sebagai file audio di artifact, atau base64 bila perlu) dan isi `SCENE.audio.vo` lengkap
  dengan `teks`.
- **Konektor tidak ada** → berikan per adegan: teks siap salin + nama suara + pengaturannya, untuk
  dibuat user di aplikasi/web ElevenLabs di HP. User mengunduh MP3-nya lalu mengunggahnya ke
  chat (beri nama `adegan1.mp3`, `adegan2.mp3`, …). Masukkan ke artifact seperti di atas.
- **Waktu per kata (pengganti `kata.js`)** → simpan sebagai `const KATA = [...]` di artifact
  (kata, mulai, selesai). Bila ada transkripsi bertanda waktu (mis. alat transkripsi ElevenLabs
  di konektor), pakai itu. Bila tidak, ukur durasi tiap klip (eksekusi kode bila ada, atau baca
  `audio.duration` di artifact) dan bagi waktunya per kata sebanding jumlah hurufnya. Minta user
  mengecek di pratinjau; bila subtitle meleset, geser angkanya.
- **Cara gratis & akurat untuk `KATA` (teruji di Sejarah Mochi):** salin MP3 VO ke workspace,
  cari jeda dengan `ffmpeg -af silencedetect=noise=-38dB:d=0.12`, pecah naskah per tanda baca,
  lalu cocokkan frasa ke potongan antar-jeda dengan pemrograman dinamis (kecepatan bicara
  sekonsisten mungkin, jeda lebih disukai di akhir kalimat). Angka dihitung sepanjang ucapannya
  ("1994" = "sembilan belas sembilan puluh empat"). Hasilnya juga dipakai untuk menaruh efek
  suara & momen visual di detik yang tepat, walau subtitle dimatikan.
- **VO lebih panjang dari durasi brief** → video mengikuti VO; beri tahu user satu kalimat.

**Efek suara ElevenLabs (konektor terbatas):**
- Buat satu flow (`creative_create_flow`), lalu `creative_generate_in_flow` node `sfx`, model
  `eleven_text_to_sound_v2`, `generations_count: 1` per efek (±50 kredit/efek). Jangan polling;
  bila "Free generations are busy" → tidak terpotong, minta user coba lagi nanti.
- File hasil **tidak bisa ditarik ke workspace** (jaringan mati) → user mengunduh dari ElevenLabs
  lalu mengunggahnya ke chat dengan nama sesuai daftar.
- Olah tiap file: potong jeda kosong di awal (cek amplop per 50 ms), ambil satu ketukan saja
  bila berisi banyak, potong yang kepanjangan (pernah 18 dtk untuk prompt 1,5 dtk), fade keluar,
  normalisasi puncak −3 dB. Volume yang pas: duk 0,55 · pop 0,28 · whoosh 0,4 (puncaknya di
  tengah transisi, mulai ±0,27 dtk sebelum batas) · ting/koin/ding/sparkle/lengket 0,36–0,42.
- Simpan sebagai `efek.js` (`EFEK_BANK` base64 + `EFEK_VOL` + `EFEK_JADWAL` [detik, nama]).

**Musik latar:** konektor ElevenLabs terbatas **tidak bisa membuat musik** (perlu konektor
lengkap https://api.elevenlabs.io/v1/mcp). Cadangan yang sudah disetujui user: komposisi &
sintesis piano sendiri dengan numpy (harmonik inharmonis, 2 senar sedikit detune, peluruhan 2
tahap, damper, reverb kecil), staccato ringan + sedikit nada hias, tanpa drum. Taruh di
`musik.js`, volume ±0,26 (±17 dB di bawah VO), dan kirim juga `musik.mp3` terpisah.

### Langkah 6 — Bangun semua adegan

Waktu adegan diturunkan dari waktu suara (`KATA` / durasi klip), bukan sebaliknya. Bangun
2–3 adegan, potret lewat Lembar, periksa, perbaiki; ulangi. Sebelum menunjukkan ke user, lakukan
satu putaran khusus **"detail lagi"** di adegan terlemah (tambah tekstur, lapisan, partikel,
cahaya). Nol error JS (tidak ada kotak error merah di pratinjau).

### Langkah 7 — Revisi 1 kalimat

Jenis revisi yang sering muncul & prinsipnya ada di bagian **9. Revisi 1 kalimat**. Sebelum
mengubah, **catat versi**: tulis satu baris
riwayat di chat ("v3 — sebelum: subtitle jadi kuning"); versi lama artifact tetap tersimpan.
Ubah HANYA yang diminta, terbitkan versi baru artifact, minta user cek bagian yang berubah
(atau screenshot Lembar di detik itu), laporkan singkat. "Balikin yang tadi" → terbitkan ulang
isi versi sebelumnya dari riwayat.

### Langkah 8 — Render MP4 (utama) — jangan andalkan MediaRecorder

**Kenapa:** `MediaRecorder` di Chrome Android memberi "video/mp4" berisi **VP9 + Opus yang
terfragmentasi** → CapCut membaca durasinya salah (kasus nyata: video 76 dtk terbaca 4 dtk).
Jadi tombol utama adalah **Render 8 dtk / Render penuh** yang menggambar frame demi frame:

1. **Suara:** campur VO + efek + musik secara offline (`OfflineAudioContext` 48 kHz stereo,
   limiter `DynamicsCompressor` threshold −4), encode `AudioEncoder` **AAC `mp4a.40.2`**
   (cadangan Opus bila AAC tidak ada; ASC cadangan AAC-LC 48k stereo = `0x11 0x90`).
2. **Gambar:** untuk n = 0…N−1 panggil `SCENE.frame(n/FPS)`, lalu
   `new VideoFrame(canvas,{timestamp})` → `VideoEncoder` H.264 `avc:{format:'avc'}`, keyframe tiap
   2 dtk, jaga `encodeQueueSize ≤ 4`, tampilkan persen + perkiraan sisa waktu.
   - **60 fps 1080×1920 butuh level 4.2** (`avc1.64002A`/`4D402A`/`42E02A`, ±12 Mbps); turun
     otomatis ke 30 fps level 4.0 (`avc1.640028`…, ±8 Mbps) bila tidak didukung.
3. **Susun MP4 sendiri** (muxer kecil di artifact): `ftyp` → `moov` (faststart, dihitung dua
   kali agar offset `stco` benar) → `mdat`; satu chunk per trak; `avc1`+`avcC` dari
   `decoderConfig.description`; `mp4a`+`esds` (atau `Opus`+`dOps`); `stts/stss/stsz/stsc/stco`,
   `ctts`+`elst` hanya bila ada B-frame. Teruji: ffprobe membaca durasi tepat, decode bersih.
4. **Simpan:** unduhan biasa (`<a download>`) **diblokir** di artifact → deklarasikan kapabilitas
   `downloads` (`declare_capabilities` → `{downloads:true}`) dan pakai
   `(await claude.use('downloads')).save({filename, data: blob})`.
5. Laporkan ke user tulisan status akhir yang harus muncul ("1080×1920 60 fps … H.264 + AAC").
   Bila tertulis Opus dan CapCut tanpa suara, perlu ditangani.
6. Waktu render di HP ±1–2× durasi video untuk 60 fps; layar harus tetap menyala.

**Cadangan lama (MediaRecorder / perekam layar), hanya bila WebCodecs tidak tersedia:**

1. Minta user menekan **Rekam 8 detik** dulu → tonton hasilnya sebentar (suara pas? efek tidak
   menutupi suara?).
2. Lalu **Rekam penuh**. Artifact merekam kanvas + suara (`canvas.captureStream` +
   `MediaRecorder`, audio lewat Web Audio) dan menawarkan file untuk diunduh: MP4 di iPhone/Safari,
   WebM di Android/Chrome (bisa langsung diunggah ke TikTok/YouTube; bila platform menolak WebM,
   ubah dengan aplikasi konverter/editor video di HP).
3. **Cadangan bila Rekam gagal** di HP tertentu: tekan Layar penuh, lalu pakai **perekam layar
   bawaan HP** (pastikan suara media ikut terekam), potong awal-akhirnya di galeri.

## 3. Gaya bawaan

Setiap gaya di tabel punya resep lengkap di bawahnya (`### Resep <id>`).

| id | Gaya | Cocok untuk | Teknik |
|---|---|---|---|
| `isometrik-dibongkar` | Isometrik Dibongkar | cara kerja mesin, alat rumah, infrastruktur | three.js kamera ortografik, bidang potong |
| `sejarah-3d` | Sejarah 3D Sinematik | bangunan bersejarah, peristiwa, kapal, kota kuno | three.js sinematik, bloom, kabut |
| `tubuh-anime` | Tubuh Manusia Anime | organ & proses tubuh, kesehatan ringan | canvas dilukis, langit senja |
| `dunia-2d` | Dunia 2D Bertekstur (beberapa varian) | misteri, dongeng, alam, sains, sejarah naratif | canvas tekstur: noir, cat air, ukiran, anime |
| `kartun-cel` | Kartun Cel Cerah | tokoh menjelaskan, tips, dialog, edukasi anak muda | canvas cel-shading, tokoh berekspresi |
| `peta-relief` | Peta Relief Sinematik | geografi, jalur, perbatasan, sebaran, migrasi | canvas + data garis pantai |
| `promo-produk` | Promo Produk & Iklan | UMKM, produk fisik, aplikasi, flash sale, testimoni | DOM + canvas, kinetic type, mockup |
| `kartun-cutout` | Kartun Cutout Deadpan (Sejarah Mochi) | sejarah benda/makanan, edukasi semua umur, "asal-usul X" | canvas 2D vektor, outline tebal, tokoh potongan |
| `kartun-cutout-3d` | Kartun Cutout Deadpan di Dunia 3D | sama dengan `kartun-cutout`, tapi butuh kedalaman: tempat, perjalanan, pasar, dapur, kota | three.js latar diorama 3D + tokoh 2D cutout sebagai papan kertas |
| `stickman-3d-sinematik` | Stickman Kepala Bulat di Dunia 3D Sinematik | cerita komedi pendek, "aturan aneh", legenda/kisah tokoh, twist, fakta yang diceritakan sebagai adegan | three.js set 3D sinematik (cahaya dramatis, bloom, DOF) + tokoh stickman 2D sebagai papan yang ikut kena cahaya |
| `kisah-heroik-kartun` | Kisah Heroik Nyata, Kartun Sinematik | kisah pahlawan tak dikenal, penyelamatan, pengorbanan, keputusan moral, kisah nyata inspiratif 60–100 dtk | canvas 2D: tokoh karikatur garis tinta + hatching, latar dilukis, color script malam biru vs api oranye, potongan ±1,2 dtk, subtitle kuning 2–4 kata |

### Catatan untuk resep `dunia-2d` s.d. `tubuh-anime` (diadaptasi dari versi Claude Code)

Tujuh resep di bawah aslinya ditulis untuk Claude Code (`mf.py` + `scene.html` contoh siap
pakai). Di versi chat **tidak ada templat contoh**: kerangka ditulis sendiri di artifact mengikuti
ciri wajib. Nama blok/fungsi di resep (`cat()`, `DUNIA`, `KAM`, `tanda()` …) adalah susunan kode
yang disarankan, bukan file yang sudah ada.

- **Padanan perintah:** `mf.py baru --dasar X` → artifact baru dari resep X · `mf.py potret --t a,b,c`
  → tombol **Lembar** di detik itu (atau potret sendiri dengan Playwright di workspace) ·
  `mf.py kata` → `KATA` (Langkah 5) · `mf.py render` → Render (Langkah 8) · `--rasio 16:9` →
  kanvas 1920×1080.
- **Alat bantu yang dirujuk resep** — tulis sekali di bagian inti artifact:
  `AMAN={atas:180,bawah:1620,kiri:70,kanan:930}` (9:16) · `lerp`, `clamp`, `seg(t,a,b)` (0→1
  linear di rentang), `sstep` · easing `E.io` (in-out), `E.s` (smootherstep), `E.out`, `E.back` ·
  `nz(t,benih)` noise halus −1..1 (goyang kamera) · `rng(benih)`/`hash(i)` acak berbenih ·
  `wIn/wOut` teks masuk/keluar per kata (blur→tajam) · `label()` titik + garis + teks yang menempel
  ke titik dunia · `grainOn(a)` butiran film dari `rng(nomor frame)` · `SCENE.kata` = `KATA` ·
  `SCENE.sub` = pengaturan subtitle (`gaya:'pil'|'mati'|polos`, `y`, `maks`, `kunci`).
- **Semua tampilan digambar di kanvas** (bagian 5). Bagian resep yang memakai DOM/CSS dibuat ulang:
  `clip-path: circle()` → `ctx.arc` + `ctx.clip()` · `backdrop-filter`/tilt-shift → salin pita
  atas-bawah dengan `ctx.filter='blur()'` · `-webkit-text-stroke` → `strokeText` dulu, lalu
  `fillText` · HP mockup HTML → digambar di kanvas.
- Font Google lewat CDN; tunggu `document.fonts.ready` sebelum frame pertama.
- Bagian **Suara** tiap resep tetap berlaku, dengan batasan Langkah 5 (konektor ElevenLabs terbatas
  tidak bisa membuat musik → cadangan piano numpy).

### Resep `dunia-2d` — Dunia 2D Bertekstur

Dunia 2D yang dilukis ulang tiap frame di canvas: berlapis-lapis, kaya tekstur dan cahaya (kabut,
sinar dewa, pendar, butiran kertas), kamera tidak pernah diam. Contoh seri asli: "Kenapa seminggu
7 hari?" (manuskrip emas), "Umur Bumi = 24 jam" (diorama kertas lightbox), "Kapal tanpa awak" (noir),
"Gua Kristal Naica" (anime dua suhu cahaya), "Danau Toba" (lanskap anime sinar dewa).

**Tiga tombol** di atas kode (`const GAYA={VARIAN, SUASANA, DIAGRAM}`):
- `VARIAN`: `anime` · `noir` · `catair` · `ukiran` — kuasnya sama (`cat()`), cara melukisnya beda.
- `SUASANA`: anime `fajar|siang|malam` · cat air `pagi|siang` · noir `malam` · ukiran `kertas`.
- `DIAGRAM`: `true` untuk "diagram di dalam dunia" (topik sains).
Manuskrip Emas dan Poster Gouache = varian resep saja (dibangun bila dipilih).

**Cocok:** sejarah, legenda, alam, geografi, asal-usul, misteri, sains yang punya "tempat" (gunung,
laut, gua, kota tua, langit) — topik yang bisa dijawab "kita pergi ke sana"; juga pembuka/penutup
video gaya lain. **Tidak cocok:** perbandingan angka padat, tutorial aplikasi, daftar 10 tips,
anatomi mesin (pakai isometrik). Hindari tampilan 3D primitif/tanah liat polos (penonton tidak
suka) — tetap 2D berlapis.

**Ciri wajib**
1. **Kamera 2,5D selalu bergerak.** Tiap lapisan punya paralaks `p` (langit 0,03 → kaki depan 1,15).
   Gerak dasar dolly-in pelan + goyang `nz()` 6–8 px. Tidak ada frame diam.
2. **Minimal 6 lapisan:** langit → benda jauh → punggung jauh → medan tengah → subjek → punggung
   dekat + tokoh → rumput/daun depan. Pita **kabut** di kaki tiap kelompok gunung.
3. **Perspektif udara:** makin jauh makin pucat & mendekati warna langit; makin dekat makin gelap
   & kontras. Diatur di palet, bukan opacity.
4. **Satu sumber cahaya** (matahari/bulan/lampu) di `PAL.surya`. Rim terang & sisi bayangan gunung
   otomatis mengikuti sisi cahaya (`KIRI`/`RX`), begitu juga arah sinar dewa. Varian gelap: cahaya
   hangat hanya **satu warna**.
5. **Tekstur per varian** (kertas, granulasi, raster titik, arsiran, butiran) — ikut lapisan, bukan
   stiker di layar.
6. **Tipografi hangat:** judul serif/display varian 84–150 px, subtitle 56–62 px tebal 700–800.
   **Jangan** font teknis/kondensed/mono (Rajdhani, Share Tech Mono, dsb.).
7. **Subtitle per kata** (frasa 2–4 kata) di y ≈ 0,79 H (±1520 px), di atas punggung dekat yang
   gelap, kata kunci warna aksen. Bentuk per varian: teks polos berbayang (anime), kotak komik
   (noir), sobekan kertas (cat air), label bingkai ganda (ukiran).
8. **Label penunjuk** `label()` menunjuk benda yang disebut VO, muncul saat katanya diucapkan, ikut
   kamera (`layar(x,y,p)`).
9. **Tokoh = siluet tanpa wajah** dengan rim cahaya, kecil, sebagai pembanding skala.
10. **Hook 2 dtk:** sesuatu menutup lalu tersibak (lautan awan, kabut, tirai, cipratan) sambil
    kamera turun/mundur, + sinar atau pendar.

**Varian** (satu per video; palet & font boleh diganti set alternatif)

| id | Nama | Palet inti | Font judul + subtitle | Tekstur & cahaya | Subtitle |
|---|---|---|---|---|---|
| `anime` | Lanskap Anime Fajar | langit #1E2753→#B97498→#FFDDA4 · gunung #44556B #5D5677 #8A84B3 · kabut #F6D2C2 · rim #FFBF86 · aksen #FFD27A | Shippori Mincho B1 800 + Zen Maru Gothic 700 | cel 2 nada + rim, sinar dewa, bloom, noda soft-light, butiran 0,14 | polos, bayangan lembut, kunci kuning |
| `noir` | Noir Novel Grafis | tinta #04060B · malam #0A1426 #11223B #1E2F49 · kabut #6A83A0 · bulan #EEF2F5 · satu hangat #FFC84A | Eczar 800 + Bitter 800 | siluet tinta, kuas bertirus, raster titik heksagonal, butiran 0,28 | kotak komik putih, garis 5 px, bayangan offset 11 px, kunci distabilo kuning |
| `catair` | Cat Air Pagi | kertas #F4EFE4 · biru #7F9CC8 #5B77AE · hijau #6D8C7B · oker #DCC29C · tinta #2B2B35 · aksen #A4553A | Gilda Display + Alegreya Sans 800 | sapuan transparan + rembesan, tepi basah, granulasi `noda()`, kertas multiply | sobekan kertas krem |
| `ukiran` | Ukiran Tembaga | kertas #E9DCC0 · tinta #2B1D14 · sepia #8E8272 #5C5247 · vermilion #B5442A | IM Fell English SC + Spectral 700 | arsiran (silang bila gelap), langit bergaris, bercak foxing | label krem bingkai ganda |
| — | Manuskrip Emas | perkamen #EADBB6 · lapis #1E3A94 #101F55 · emas daun · vermilion #C23A22 · malakit #2E8A62 · tinta #2B1A10 | Aref Ruqaa / Cormorant Garamond + Crimson Pro 700 | daun emas bertekstur + retak + pita kilau menyapu, debu emas | pita banderol perkamen berbingkai emas |
| — | Poster Gouache | langit berpita #2C6A9A→#EDE6C9 · air #79B6C8 · hijau #5C8A3E · krem #F7EAD0 · oranye #D9542B · tinta #1C2430 | Ultra (bayangan cetak offset) + Cabin 700 | 2–3 nada per bentuk, tepi kuas kering, belang sapuan ikut lapisan | sapuan tinta indigo, kunci #FFC54D |

**Suasana = palet siap pakai** (`PALET['varian-suasana']`)

| kunci | langit | darat & subjek | cahaya | kapan |
|---|---|---|---|---|
| `anime-fajar` | #1E2753→#B97498→#FFDDA4 | ungu-biru #6F6A9D #44556B, kabut #F6D2C2 | matahari rendah kiri, sinar 1,1, bloom 0,32 | pembuka megah, legenda, perjalanan |
| `anime-siang` | #2A64B8→#93C4EC→#DDF0F8 | hijau #5E93A6 #4E7A5E #2F5D45, pasir #C9B48F, air #3F86C4 | matahari tinggi kiri, sinar 0,55, bloom 0,16, vinyet navy tipis | sains sehari-hari, alam, cuaca |
| `anime-malam` | #070B1E→#26305E→#3E4878 | biru-ungu #2D3664 #1B2342 | bulan kanan, bintang, lampu #FFC870 | malam, kota, misteri ringan |
| `noir-malam` | #04060B→#1E2F49 | siluet tinta, pasir #3B4F6C | bulan kiri, satu hangat #FFC84A | misteri, kriminal, kapal hantu |
| `catair-pagi/siang` | kertas #F4EFE4 / #F5F1E8 | pastel biru-hijau-oker | matahari blot oker | puitis, kesehatan, musim |
| `ukiran-kertas` | garis ukir di #E9DCC0 | arsiran sepia | matahari vermilion #B5442A | sejarah, sains klasik |

Cahaya bukan dikunci di kode: `sinarKuat`, `mekar`, `noda`, `vin`, `surya`, `bulan`, `bintang` adalah
isi palet. Suasana baru = salin baris paling mirip, ganti warnanya.

**Cara melukis tiap varian** (cabang `cat()` / `pasca()`)
- **Anime:** isi bentuk warna rim, lalu bentuk yang sama digeser (14, 5) diisi warna dasar → pita
  terang hanya di sisi cahaya. Sisi bayangan poligon `o.gelap` tinta 28 %. Kaki gunung memudar ke
  warna kabut (gradien 380 px). Awan: dasar = campuran `awan`+`awanG` 50 %, rim = `awan`, + gradien
  `awanG` di sepertiga bawah. Pasca: `sinarDewa` (15 berkas, goyang `nz`, diklip di atas punggung
  dekat) → `mekar(.32)` → `noda` soft-light 0,5 → vinyet ungu.
- **Noir:** seperti anime + `kuas()` bertirus di sepanjang punggung (3–7 px, tekanan acak berbenih).
  Awan bergaris tepi tinta (stroke dulu, lalu fill). Pasca: sinar bulan → `rasterTitik(c,7)`
  (luminans dikecilkan, titik multiply di grid heksagonal; titik membesar di nada tengah, hilang di
  hitam pekat & terang) → vinyet kuat → terakhir pendar hangat (lampu) yang tidak kena raster.
- **Cat air:** isi alpha 0,86, lalu isi lagi bergeser (4, −5) alpha 0,22 (rembesan). Di dalam klip
  bentuk: `noda()` multiply 0,55 (granulasi) + gradien ke warna kertas di bawah. Tepi basah: punggung
  digaris dua kali (9 px α 0,1 dan 2,4 px α 0,45) warna lebih tua. Langit: gradien α 0,75 + noda
  0,28. Pasca: kertas multiply + vinyet cokelat lembut.
- **Ukiran:** isi kertas sedikit berwarna, lalu `arsir()`: nada `1 − lum(warna)` mengatur tebal garis;
  nada > 0,5 ditambah arah silang 60°; garis sedikit melengkung. Punggung bergaris tinta 2,6 px.
  Langit = garis mendatar menipis ke cakrawala. Matahari = lingkaran + jari-jari vermilion. Awan:
  garis tepi gabungan, arsir hanya di bulan sabit bawah tiap gumpal.
- **Manuskrip Emas:** benda emas digambar sebagai topeng di kanvas terpisah → `source-in` tekstur
  daun emas yang dipanggang sekali (lembar persegi bersambung, retak halus, goresan burnish, gradien
  #8C6A2F → #F6DC8A → #B8862E). Tiap frame: pita kilau diagonal `screen` di `x=(t*260)%2400`,
  bayangan timbul (offset 3 px tinta 40 %), pendar. Bidang lapis biru bergranul (`noda` multiply di
  atas #1E3A94). Ornamen jalinan tergambar progresif (`setLineDash` + `lineDashOffset`). Teks muncul
  seperti tinta mengalir (blur 6 → 0 px + tepi basah).
- **Poster Gouache:** tiap bentuk 3 nada (dasar, sisi terang digeser ke cahaya, sisi teduh). Tepi
  kuas kering `setLineDash([18,7,4,9])` warna dasar α 0,5. Belang sapuan: pola goresan pendek
  (dipanggang) di-`clip` ke bentuk dan ikut transform lapisan. Langit 7 pita bergelombang. Judul
  bayangan cetak 2 warna (oranye 6 px, indigo 12 px).

**Memilih varian dari topik:** misteri, kriminal, malam, kapal, cerita "dingin" → `noir` · alam,
legenda, perjalanan, megah tapi hangat → `anime`+`fajar` · sains sehari-hari (langit, pelangi, hujan,
angin, tumbuhan) → `anime`+`siang`+`DIAGRAM` · puitis (cuaca, aroma, musim, kesehatan) → `catair` ·
sejarah abad 17–19, penjelajah, peta, sains klasik → `ukiran` · agama, kalender, astronomi kuno,
aksara → Manuskrip Emas · wisata, geografi daerah, kota, angka besar ceria → Poster Gouache.

**Supaya tidak kembar** (ganti min. 2 dari palet, font, gerak khas, transisi):
Anime "Senja Ungu" langit #2B1E3F→#E0607E→#FFB36B, Kaisei Decol + Zen Kaku Gothic New (anime siang
boleh Zen Old Mincho + M PLUS Rounded 1c 800) · Noir B "Hujan Kota": hujan dua lapis, satu hangat
merah neon #FF5A4E, Alfa Slab One + Bitter · Cat Air B "Senja Basah": #F2E6D8 + ungu #8A6FA8 +
jingga #E89A5B, Fraunces + Nunito 800 · Ukiran B "Biru Prusia": tinta #1F3550 di #EEE6D3, aksen oker
#C98A3B, Cinzel + EB Garamond 700.

**Kerangka Shorts 30–60 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2,5 | Hook: dunia tersingkap | turun/mundur dari langit, awan/kabut tersibak | sinar/pendar menyala, judul 2 baris per kata bersama VO pertama (subtitle mati) |
| 2,5–9 | Tempatnya | dolly-in pelan + geser | subtitle mulai, 1–2 label |
| 9–20 | Mekanisme | transisi menyambung, menyelam/menembus objek (penampang, malam→siang, zaman lampau) | angka besar berdiri di dunia, label |
| 20–35 | Puncak | gerak terbesar: guncang, derek naik, kilat | satu momen wow + satu bunyi |
| 35–45 | Jawaban | tarik mundur memperlihatkan semua | kalimat inti, aksen warna |
| 45–55 | Penutup | mundur jauh, sinar/lentera jadi titik "?" | pertanyaan ke penonton, judul kecil |

**16:9:** subjek di sepertiga kanan, judul di kiri; punggung & langit diperlebar sampai x ≥ W+700;
subtitle y 0,84 H; kurangi tinggi langit.

**Gerak & transisi:** semua gerak fungsi `t` (awan `x=x0+t*laju`, asap lahir terus
`frac(t*laju+k/n)`, lentera berayun `sin`), kamera `kamera(t)` dengan `E.io/E.s`. Transisi khas
(`tutup(c,p,t)`, p 0→1): anime = hembusan pasir/cahaya dari kanan · noir = cipratan tinta · cat air =
satu tetes cat mekar · ukiran = tirai arsiran turun bergaris vermilion · manuskrip = debu emas/balik
halaman · gouache = sapuan penampang. Lainnya: menyelam menembus benda, whip pan + blur, benda besar
lewat depan lensa, match cut bentuk. Setelah layar tertutup penuh, adegan baru dibuka ≤ 0,2 dtk.

**Suara:** VO pencerita hangat pelan seperti mendongeng, ±15–17 huruf/dtk, jeda "…" sebelum fakta
kejutan (noir: lebih rendah, `[whispers]` secukupnya). Musik ambient sinematik (noir: cello rendah +
kontrabas pizzicato; anime: strings + celesta; ukiran/manuskrip: harpa + paduan suara lembut), vol
0,25–0,32, di-duck. SFX pelan & jarang di jeda VO (whoosh awan tersibak, chime sinar/label emas,
swish transisi, thump angka mendarat); ambience 0,06–0,1. Tanpa bunyi pena/spidol.

**Cara membangun (chat)**
1. Susun kode per blok dengan penanda komentar `/* ==== [N] NAMA */`: [1] tombol GAYA · [2] PALET ·
   [3] warna & noise · [4] tekstur & kuas (`cat()`, `gumpal()`, `bantu()`, `pendar()`) · [5] bentuk
   generik + `GAMBAR[jenis]` · [6] DAFTAR DUNIA · [7] kamera · [8] langit, `dunia()`, awan pembuka,
   `pasca()`, `tutup()` · [9] diagram · [10] teks · [11] SCENE. Saat menyunting, cari penanda blok,
   bukan nomor baris.
2. **Topik baru = ganti daftar `[6]`**, satu baris = satu lapisan, urut belakang → depan:
```js
const DUNIA = [
  {jenis:'langit', p:.03},
  {jenis:'bukit', p:.1, warna:'bukitJauh', y:1000, amp:70, sd:2, kabut:[1060,70,2,.8]},
  {jenis:'kota', p:.22, warna:'bukitTengah', y:1150, tinggi:260, x0:300, x1:1300},
  {jenis:'danau', p:.3, y:1150},
  {jenis:'bukit', p:.7, warna:'dekat', y:1430, amp:55, sd:41, pudar:false,
    pohon:[{x:800,h:300,jenis:'bulat'},{x:900,h:380}]},
  {jenis:'batu', p:.85, titik:[[-40,1520],[70,1382],[262,1392],[330,1560]], tokoh:TOKOH},
  {jenis:'rumput', p:1.15, y:1790}
];
```
   Jenis dasar: `bukit` {y, amp, fr, sd, miring, rim, semak, pohon} · `gunung` {cx, puncak, kaki,
   lebar, cekung, kawah, alur, asap} · `dataran` {y, riak} · `danau` {y, kilauX} · `kota` {y,
   tinggi, lebar, x0, x1; jendela menyala di malam} · `batu` {titik, tokoh:{x,y,s,pose}} · `rumput`
   {y}. Semua lapisan boleh `kabut:[y,tebal,benih,kuat,laju]` dan `ekstra:(c,t)=>{…}` (benda khusus,
   mis. jip). Warna = nama kunci palet atau hex.
3. Jenis baru (`laut`, `gua`, `sawah`) = fungsi di `GAMBAR`: buat Path2D → `cat(c,P,warna,{rim,
   garis,bb,gelap})`; varian mengurus rim/arsir/tepi basah/tinta.
4. Kelompok bentuk transparan (asap, awan) digambar opak di `bantu(c,alpha,b=>…)`, ditempel sekali.
5. Cahaya hangat `pendar()` digambar **setelah** pasca (tidak dimakan raster/kertas), dikali `GLK`
   (0 selama awan pembuka menutup).
6. Label menempel benda: `label({...})` di `layar(x,y,p)` dengan p **sama** dengan lapisannya.
7. Benda rumit dipanggang sekali (di luar `frame()`). Target ≤ 0,3 dtk per frame.

**Diagram di dalam dunia (sains, blok [9])** — penjelasan harus **terlihat**, digambar setelah pasca
di koordinat layar: `berkasCahaya(c,x0,y0,x1,y1,t,{k,lebar:34})` berkas tebal bergaris tepi gelap +
denyut putih berjalan (k 0→1 = tumbuh) · `molekul(c,x,y,s,t,a)` dua atom r 32×s bergaris tebal,
bergoyang · `titikJelas(c,x,y,r,warna,a)` pendar + isi + garis gelap + cincin putih + kilau ·
`pencar(c,x,y,t,t0,{n,jeda,umur,laju,r})` partikel memencar berekor, berulang ·
`panahEnergi(c,titik[],t,{k,tebal:16,warna})` panah tebal tergambar sepanjang jalur. Contoh: "kenapa
langit biru" = matahari → molekul → biru memencar → panah ke mata tokoh yang menunjuk.
Aturan terbaca: partikel r ≥ 14 px, atom r ≥ 30 px, panah ≥ 14 px; selalu garis tepi gelap + cincin
putih; kontras dengan latar (di langit biru: biru bercincin putih, panah oranye); bergerak; maks 3
jenis benda sekaligus, semuanya berlabel; muncul setelah judul keluar (±3,3 dtk).

**Gambar uji:** detik 0,3 · 1,5 · 4 · 6 · 9.
- 0,3: hook memikat — bentuk besar menutup/tersingkap, cahaya + sinar, ≥ 3 kedalaman; bukan layar
  satu warna.
- 1,5: judul kontras dengan langit, kamera jelas sudah pindah, subjek mulai tampak.
- 4 (bila diagram): benda penjelas besar, bergaris tepi, berlabel, terbaca dari jarak HP.
- 6: subjek + label jelas, perspektif udara terasa, tekstur varian terlihat di ukuran penuh,
  subtitle di atas latar gelap, teks di zona aman (atas 180, bawah 1620, kanan 930).
- 9: transisi khas varian menutup layar dengan rapi. Nol error.

**Jebakan → perbaikan**
- Lingkaran transparan bertumpuk (asap/awan) terlihat "jahitan"/sosis → opak di `bantu()`, pudarkan
  atas kolom dengan `destination-out`.
- Rim terang di semua tepi seperti garis luar → geser rim ke arah cahaya (rx 14, ry 5) + `o.gelap`.
- Pendar lampu melayang di atas awan pembuka → kali `GLK`.
- Sinar dewa menyapu kaki depan → klip sinar di atas punggung dekat.
- Kabut di semua lapisan membuat lapisan dekat pucat → `pudar:false` di lapisan dekat.
- Asap noir bergaris luar seperti per spiral → asap noir tanpa garis.
- Titik putih kecil di langit biru terbaca salju/bintang → hapus, atau daun/kelopak berwarna ≥ 10 px
  bergerak menyamping.
- Diagram terlalu kecil → pakai fungsi blok [9].
- Siang jadi pucat karena sinar/bloom/vinyet fajar → pakai `anime-siang`.
- Menulis ulang dunia dari nol untuk topik non-gunung → cukup ganti daftar `[6]`.
- Layar memutih ±0,3 dtk saat transisi → buka adegan baru ≤ 0,2 dtk setelah tertutup penuh.
- Adegan dirancang pada VO perkiraan → simpan waktu adegan di satu tabel (detik ↔ kata VO), petakan
  ulang; jangan geser angka satu per satu.
- Butiran + partikel membuat MP4 besar → butiran ≤ 0,2 di varian terang.
- Adegan sensitif: tanpa darah/jenazah; korban = siluet yang memudar jadi titik cahaya/tinta.
- Fakta di layar hanya dari naskah; legenda ditulis "cerita rakyat"/"konon".

**Detail lagi (pilih 3–5):** satu benda bergerak di tiap lapisan (awan hanyut, asap/burung, perahu/
jip berdebu, rumput bergoyang) · bayangan kontak (elips α 0,3) · pohon jauh kecil (p 0,12, h 60–90) ·
pantulan di air · bayangan awan melintas di dataran (α 0,12) · syal/rambut tokoh berkibar, lampu
kepala (malam) · kabut kedua di kaki subjek + sinar menembus · tekstur dinaikkan (`PAL.noda`, raster,
noda, arsir).

**Revisi cepat:** "datar seperti vektor" → +1–2 lapisan antara + kabut, naikkan `o.rim`, `o.gelap`,
`mekar()` · "terlalu gelap" (noir) → terangkan pasir/kabut satu tingkat, besarkan sinar bulan, satu
hangat dekat subjek · "kotor/keruh" (cat air, ukiran) → kurangi alpha noda & kertas & foxing,
jarangkan arsir 7 → 9 · "judul tenggelam" → bayangan teks 2 lapis atau j2 warna aksen, jangan kotak ·
"kurang hidup" → benda bergerak di tiap lapisan + `nz()` · "kembar" → ganti varian/set, transisi,
pindah sumber cahaya ke sisi lain.

### Resep `isometrik-dibongkar` — Isometrik Dibongkar

Benda sehari-hari dilihat dari pojok atas seperti maket, kamera menyelam lewat lingkaran zoom, benda
dibelah dengan bidang lurus, cara kerjanya mengalir sebagai cahaya — "anatomi mesin" yang rapi dan
tenang. Seri asli: mesin jet, kincir angin, PLTA, lift, roda kereta, baterai HP, kompor gas, kapal
selam, rice cooker, meter air PDAM; pola "jauh → zoom → bongkar → belah → cara kerja". Contoh acuan:
"Gimana mesin cuci memeras baju?" (10 dtk).

**Cocok:** cara kerja benda & mesin (mesin cuci, kulkas, dispenser, pompa, kipas, printer, kunci
pintu, pembangkit), isi bangunan/infrastruktur (saluran, gardu, menara), produk fisik, "apa yang
terjadi di dalam …". **Tidak cocok:** cerita bertokoh/emosi (tanpa manusia & wajah), sejarah/
peristiwa, angka abstrak tanpa benda, opini/tips umum.

**Pilih mode dulu** (`const MODE='zoom'|'ortho'`, `const LEPAS=true|false`)
- `zoom` (bawaan): dunia ortografik → lingkaran zoom → studio close-up perspektif sempit + peta kecil.
- `ortho` (isometrik murni): bila user menulis "tanpa perspektif", "isometrik murni", "satu kamera",
  atau melarang lingkaran zoom. Satu kamera ortografik; tanpa studio, lingkaran zoom, peta kecil.
  Kamera dunia mendorong ke benda (bingkai berhenti di tinggi benda ÷ 0,5), benda di dunia itu yang
  dilepas panelnya & dibelah, aliran dipasang di benda dunia, benda di depannya (`DEPAN`)
  disembunyikan saat mendekat. Jejak lokasi & ×N tetap (×1 → ×3).
- `LEPAS=false`: "irisan langsung" — panel tidak dilepas, langsung dibelah (panel ikut berpenampang).
- Aturan yang ditulis user selalu menang atas ciri di bawah.

**Ciri wajib**
1. **Dua dunia, dua kamera (mode zoom).** DUNIA = diorama isometrik, three.js r128
   `OrthographicCamera`, azimut 45–49° dari pojok depan-kanan, elevasi ±30°, garis tegak tetap tegak.
   STUDIO = renderer kedua, `PerspectiveCamera` fov 20–24°, azimut turun pelan 47° → ±27°, elevasi
   30° → ±15°. Kamera selalu bergerak pelan.
2. **Diorama terpotong.** Dunia di atas blok lantai/tanah yang sisi +x dan +z memperlihatkan lapisan
   (keramik → adukan → beton → pasir urug → tanah). Dinding dipotong rendah (±1,5 m), bidang potongnya
   bata + plester. Lingkungan lengkap & hidup: perabot, pipa, kabel, tanaman, 1–2 gerakan kecil (baju
   bergoyang, tetes air, kendaraan).
3. **Penampang berwarna beda.** Benda dibelah SATU bidang lurus (`THREE.Plane` + `clippingPlanes`)
   yang menyapu dari depan ke tengah, ditandai bingkai garis bercahaya. Permukaan potong rata & hangat:
   kabinet logam `#F28C4A`, plastik/tabung `#F2C14E`, baja `#DBE3E8`, beton `#A8A39A`, tembaga/lilitan
   `#D9773A`, karet `#6A6F75`. Bagian dalam padat (berketebalan), bukan kulit tipis. Bagian di depan
   bidang (pintu, kaca) ikut hilang.
4. **Aliran bercahaya.** Air/listrik/udara/gas = butir bercahaya (`InstancedMesh`) + strip mengalir di
   selang/kabel tembus pandang yang terisi bertahap. Warna jenuh: 3D `#29B6FF`, UI/label `#8FDCFF`.
   Tebal ≥ 10 px di layar, dekat bidang potong (tidak tertutup).
5. **Cahaya & bahan.** Dunia: langit gradasi `#D9E6E4 → #ECE6D6 → #E6DCC6`, matahari `#FFECCF`
   intensitas ±3 dari kanan-atas + hemisphere ±0,4, bayangan PCF lembut, ACES, exposure ±0,86. Warna
   dunia natural agak redup: lantai `#C9BCA6`, cat dinding `#EADCC2`, ubin dinding `#9FC4B8`, bata
   potong `#C4673F` + plester `#EFE6D6`. Studio: latar radial `#34505C → #1D2F37 → #0F1A20` + grid
   tipis 72 px, lampu kunci hangat + lampu tepi biru `#9FD2FF`, bayangan kontak. Bahan PBR + peta pantul
   buatan canvas: logam metalness 0,75–1, cat roughness ±0,3, karet 0,85, kain 0,95. Semua tekstur
   dilukis canvas (ubin, bata, anyaman, lubang logam, beton, kain).
6. **Tipografi (1080×1920):** Overpass (600/800/900) + Overpass Mono (500/700). Nama bagian: Mono 700
   **44 px** HURUF BESAR, spasi .03em; baris kedua Overpass 600 **32 px**, 2–4 kata. Label "cara
   kerja" Overpass 900 **64 px** warna aksen + baris kedua 34 px. Angka ×N 900 **76 px**; jejak lokasi
   Mono 30 px putih, kata terakhir `#FFE2A8`; angka berjalan (rpm) 70 px + keterangan 30 px; teks peta
   kecil 30 px. **Tidak ada teks di bawah 30 px.**
7. **Label tanpa kotak:** titik bercahaya (warna aliran, atau AKSEN untuk bagian penting) + garis lurus
   + teks bergaris bawah; baris kedua = fungsi 2–4 kata. Garis menggambar dulu, teks menyusul, pas kata
   VO. Maks 2–3 label sekaligus (ganti tahap = label lama hilang), y 520–1330, x ≤ 930, tidak menimpa
   pusat aksi/angka rpm.
8. **Subtitle:** per kata, tanpa kotak, Overpass 900 66 px putih + bayangan, kunci `#9FE0FF`,
   `y:.755` (±1450 px), maks 4 kata.
9. **UI zoom bertingkat:** kiri atas jejak lokasi ("RUANG CUCI › MESIN CUCI › DIBELAH") + angka
   **×1 → ×9** yang naik tiap masuk lebih dalam; di bawahnya satu angka berjalan ("1.000 PUTARAN /
   MENIT") `#FFE2A8`. Kanan atas (setelah studio terbuka): peta kecil bulat 220 px (salinan kanvas
   dunia) + titik kuning + nama tempat 30 px. Dunia → studio SELALU lewat lingkaran zoom bercincin
   putih bercahaya (±0,9 dtk).
10. **Tanpa manusia, wajah, merek, logo.** Angka di layar harus benar; ragu → pernyataan umum.

**Set anti-kembar** (`const PAL=GAYA_ISO.teal`):

| Set | Langit dunia | Studio | Aliran UI / 3D | Aksen | Font |
|---|---|---|---|---|---|
| teal (bawaan) | #D9E6E4 #ECE6D6 #E6DCC6 | #34505C #1D2F37 #0F1A20 | #8FDCFF / #29B6FF | #FFC35A | Overpass + Overpass Mono |
| grafit | #E4E4DF #EEEDE6 #D9D6CB | #3B4045 #24282C #111315 | #7CF0C8 / #19E0A0 | #FF9A4A | Space Grotesk 700 + JetBrains Mono 600 |
| terakota | #EFE2CF #F4EBDC #E6CFAE | #4B3A31 #2B211C #17110E | #62E3EA / #14C8D6 | #FFD166 | Archivo 800 + IBM Plex Mono 600 |

Aksen = warna yang diminta user. Bila "1 aksen biru es": isi aksen DAN aliran dengan keluarga biru es
(`#9FE3FF` / `#2FB4F0`), dan ganti kuning jejak/rpm ke putih supaya tetap satu aksen. Boleh digeser:
pojok kamera (45°/49°, atau −45° bila benda menghadap kanan), warna lantai/dinding sesuai tempat,
warna penampang (tetap hangat & beda dari bahan luar), bentuk lingkaran zoom (lingkaran ↔ persegi
membulat). Jangan ubah: kamera ortografik dunia, bidang potong lurus, aliran bercahaya, label tanpa
kotak.

**Kerangka Shorts (contoh 45 dtk; tiap baris = satu kalimat VO)**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–3 | Hook di dunia | ortografik h≈56 → 42, dorong pelan | pertanyaan di subtitle; 1–2 label nama benda; gerakan kecil lingkungan |
| 3–5 | Menyelam | h 42 → 15 ke benda; lingkaran zoom terbuka 0,9 dtk | jejak "TEMPAT › BENDA", ×1 → ×5 |
| 5–9 | Benda utuh | studio, orbit az 47° → 39° | detail luar terbaca (baut, panel, kenop, kabel); peta kecil muncul |
| 9–13 | Bongkar | studio menjauh sedikit | panel terangkat & memudar; 4–6 label bergiliran |
| 13–15 | Belah | bidang potong menyapu depan → tengah | penampang berwarna; jejak "› DIBELAH" |
| 15–32 | Cara kerja 1–3 | studio pelan mendekat ke pusat aksi | butir/strip bercahaya, putaran, angka berjalan, label besar cara kerja |
| 32–38 | Zoom tingkat 2 (opsional) | lingkaran zoom kedua ke bagian kecil | ×9 → ×20: pompa, katup, sensor, bantalan |
| 38–45 | Penutup | lingkaran menutup ke dunia, h naik ke 50 | ×1, fakta unik; aliran tetap hidup |

**16:9:** dunia h ≈ 30–36, benda kiri-tengah, label kanan; studio fov 24°, label boleh dua sisi;
subtitle `y:.84`; zona label y 120–900.

**Gerak & transisi:** semua dari `t` (acak pakai `hash(i)`). Kunci kamera di tabel `[detik, target,
…]` diinterpolasi smootherstep. Tinggi bingkai ortografik diinterpolasi secara log (zoom terasa rata).
Kamera dunia goyang `nz()` ±0,05 satuan. Tidak ada potong keras: dunia → studio lewat lingkaran
membuka (di kanvas akhir: gambar dunia, lalu studio di dalam `ctx.arc`+`clip()` + cincin putih),
studio → dunia lewat lingkaran menutup. Urutan bongkar: lepas 0,7 dtk (`E.io`) → belah 1 dtk; bagian
dilepas bergeser ±4–5 satuan sambil memudar. Bagian berputar dibatasi ±7 rad/dtk tampak; kecepatan
asli ditulis sebagai angka; di atas ambang, tekstur lubang diganti tekstur kabur. Label muncul
bergiliran 0,3 dtk, hilang serempak saat ganti tahap.

**Suara:** VO tenang-penasaran ala dosen muda ramah, tempo sedang, `[curious]` di kalimat pertama,
`[thoughtful]` sebelum cara kerja; nama bagian di VO = teks label; ±30 dtk ≈ 70–80 kata. Musik
marimba/kalimba atau synth pluck 90–100 BPM, vol ±0,12. SFX pelan (0,2–0,35) di jeda VO: whoosh
lingkaran zoom, klik plastik panel lepas, "sret" bidang potong, tik untuk 1–2 label penting saja,
dengung motor naik, gemericik air di selang.

Contoh naskah (mesin cuci, ±30 dtk):
```
[curious] Gimana mesin cuci memeras baju? Kita belah mesinnya.
Di dalamnya ada dua tabung: tabung luar yang diam dan menampung air, dan tabung dalam yang berlubang.
Di atasnya ada pemberat beton, di bawahnya motor yang memutar tabung lewat sabuk.
[thoughtful] Saat memeras, tabung dalam diputar kencang, sekitar seribu putaran per menit.
Baju terdorong menempel ke dinding, airnya terlempar keluar lewat lubang-lubang kecil.
Air jatuh ke dasar tabung luar, lalu pompa membuangnya lewat selang.
```

**Detail kecil per jenis benda:** mesin/listrik — sekrup kabinet, kabel merah-hitam diikat, kenop +
layar angka, kaki karet, pegas, peredam, lilitan tembaga di penampang motor · pipa/air — klem selang,
sambungan berulir, katup, saringan, selang tembus pandang, saluran lantai berkisi · bangunan — lapisan
tanah & beton, tulangan besi di penampang beton, bata + plester, tutup bak kontrol · dunia sekitar
6–10 benda bertema (keranjang anyam, ember, rak + botol tanpa merek, jemuran, tanaman pot, keset).

**Cara membangun (chat)**
1. Susun kode: 0 PALET · 0b MODE (`MODE`, `LEPAS`) · 8 WAKTU (semua detik penting satu objek) · 1 ALAT
   3D (`C`, `bhn`, `pasang`, `kotak`, `bubut`, `bubutZ`, `selang`, `batang`, `lapisDinding`, `Pegas`,
   `petaPantul`, `rendererBaru`) · 2 TEKSTUR canvas · 3 BENDA `bendaku(par,klip)` · 4 DUNIA (blok
   berlapis, `dinding()`, perabot) · 5 STUDIO (lampu, bayangan kontak, bidang potong bercahaya, butir &
   strip aliran) · 6 KAMERA `KD_KUNCI`, `KM_KUNCI` · 7 LABEL `tanda()` · 9 SCENE. Durasi panjang =
   tambah kunci & tahap di `WAKTU`, jangan menulis detik di banyak tempat.
2. Benda: `bendaku(par,klip)` dipanggil untuk dunia (`klip` true hanya di mode ortho) dan studio
   (`klip=true`). Satuan 1 = 10 cm, lantai y=0, depan = +z (bidang potong membuang z > `POT.constant`).
   Kembalikan pegangan: grup dilepas, grup berputar, titik jalur aliran, `gerak(t,…)`.
3. **Framing 9:16:** lebar bingkai ortografik = 0,56 × tinggi, jadi benda selebar L butuh tinggi
   bingkai ≥ 1,9 × L. Benda biasa: target kamera di ±40 % tinggi benda supaya dasarnya berhenti ±1330 px.
   Benda tinggi (> 1,5 m: kulkas, lemari, menara): bingkai ≥ tinggi ÷ 0,62 dan target ±45 %, ATAU
   subtitle `y:.82` + zona label y 420–1400, ATAU dua kunci kamera (atas dulu, lalu turun).
4. Tiap bagian dalam yang terbelah diberi warna penampang lewat `pasang(geo, bahan, induk, posisi,
   '#warnaPotong')`; panel yang hanya dilepas TIDAK.
5. Kanvas akhir 2D: render renderer dunia (`preserveDrawingBuffer:true`) & studio, `drawImage` ke
   kanvas akhir, lalu UI/label/subtitle digambar di kanvas.
```js
// bidang potong + penampang: sisi dalam benda padat digambar rata (BackSide), tanpa tone mapping
const POT=new THREE.Plane(new THREE.Vector3(0,0,-1),99);          // simpan z <= POT.constant
renderer.localClippingEnabled=true;
const bahan=new THREE.MeshStandardMaterial({color:C('#b9bdb9'),clippingPlanes:[POT]});
const tutup=new THREE.MeshBasicMaterial({color:C('#F2C14E'),side:THREE.BackSide,clippingPlanes:[POT],toneMapped:false});
const m=new THREE.Mesh(geo,bahan); m.add(new THREE.Mesh(geo,tutup));
// di frame(t): POT.constant=lerp(3.8, .15, E.io(seg(t,5.3,6.3)));

// tabung berlubang dari profil bubut: titik [r,h] BERLAWANAN jarum jam (naik di luar, turun di dalam), sumbu = z
bubutZ([[2.1,-2.1],[2.2,-2.1],[2.2,1.75],[1.5,1.75],[1.5,1.63],[2.1,1.63],[2.1,-2.1]], bahan, induk, '#DBE3E8');

// benda BERDINDING (kulkas, oven, dispenser, rice cooker): lapis luar -> dalam, celah 0,01 antar lapis
lapisDinding(induk,[x0,x1,y0,y1,z0,z1],[
  [.08, bhn('#e3e6e8',{metalness:.5,roughness:.35},true), '#F28C4A'],   // kulit baja
  [.55, bhn('#f2d16b',{roughness:.95},true),              '#F2C14E'],   // busa isolasi
  [.06, bhn('#f4f1e8',{roughness:.5},true),               '#E9E1CF']]); // liner

// strip aliran di selang tembus pandang: terisi bertahap + motif bergerak
geo.setDrawRange(0, Math.floor(isi*60)*8*6);   // TubeGeometry(kurva,60,r,8)
tekstur.offset.x = -t*1.8;
```

**Gambar uji:** detik 1,5 · 4,0 · 8,4 (adegan 8–10 dtk; durasi lain: ±15 %, ±40 %, ±85 %).
- 1,5 (dunia): benar-benar isometrik (garis tegak tegak), blok lantai ≥ 4 lapisan terlihat, dinding
  terpotong dengan bata, ≥ 6 benda pendukung bertekstur, bayangan jatuh, label + subtitle terbaca.
- 4,0 (benda utuh): mode zoom — studio gelap bergrid + peta kecil; mode ortho — benda besar, benda
  depannya tersembunyi. Detail kecil terbaca (baut, kenop, layar, engsel, kabel), bayangan kontak,
  jejak ×N.
- 8,4 (dibelah + cara kerja): penampang hangat jelas beda dari bahan luar, tebal dinding terlihat,
  dalam padat, aliran jenuh tak tertutup, 2–4 label tidak bertumpuk, teks di AMAN.
- Nol error, satu frame < 1,5 dtk.

**Jebakan → perbaikan**
- "Diorama polos low-poly" → bahan bertekstur canvas + peta pantul + bayangan lembut + kontak; bentuk
  dari bubut/extrude/tabung, bukan kotak semua.
- Hanya mengangkat panel, tidak membelah → bidang potong lurus lewat tengah + warna penampang; lepas
  dulu baru belah.
- Logam disikat jadi goresan acak → garis tipis α ≤ 0,18 searah putaran + peta pantul.
- Peta pantul hitam di r128 dengan `PMREMGenerator.fromScene` → lukis equirect di canvas →
  `fromEquirectangular`.
- Warna pucat/meleset → hex lewat `new THREE.Color(hex).convertSRGBToLinear()` (`C()`); dunia terlalu
  putih → `envMapIntensity:.3`, exposure ±0,9.
- `material.clone()` ikut menyalin bidang potong → set ulang `clippingPlanes`. Air/kaca transparan
  `DoubleSide`; bahan utama benda padat JANGAN DoubleSide.
- Penampang terbalik/hilang → profil bubut berlawanan jarum jam & tertutup; tutup `toneMapped:false`.
- Panel dilepas tampak oranye → panel tidak diberi tutup penampang.
- Kain/lengkung bertangga → `LatheGeometry` sebagian lingkaran + `computeVertexNormals()`.
- Aliran tak kelihatan → selang studio opacity ±0,38; warna jenuh blending normal (aditif jadi putih
  di permukaan terang); butir dekat bidang potong.
- Lubang berkedip saat berputar cepat → batasi kecepatan tampak, tekstur kabur, rpm sebagai angka.
- Close-up terlalu dekat, benda terpotong sisi 9:16 → jarak awal 44 (fov 22).
- Label kekecilan → nama ≥ 44 px, baris kedua ≥ 32, UI ≥ 30; perpendek teks.
- Label menimpa jejak/angka/peta/pusat aksi → maks 2–3, y 520–1330, atur `o:[dx,dy]` per label.
- Z-fighting antar lapis → celah 0,01 (`lapisDinding`).
- Komponen belakang-kanan tak terlihat dari pojok kanan-depan → taruh motor/pompa/pipa penting di
  kiri-belakang atau tengah yang dilintasi bidang potong, atau lepas panel kanan.
- Garis semu berulang di tekstur → jangan melukis garis tepat di tepi kanvas tekstur.
- Benda hilang total di penampang → bagian yang harus berpenampang wajib MELINTASI posisi akhir `POT`.
- Titik dunia dari objek dalam grup meleset → `grup.updateMatrixWorld(true)` sebelum `localToWorld`.
- Peta kecil kosong → renderer dunia `preserveDrawingBuffer:true`, dirender di frame yang sama sebelum
  `drawImage`.
- Bentrok nama global (`W H E seg label AMAN` …) → beri nama sendiri (`tanda`, `KD`, `KM`, `POT`).

**Revisi cepat:** masih polos/mainan → +10–20 detail (baut ≥ 0,1 satuan, kabel ≥ 0,045, tiap detail
≥ 20 px di bingkai AKHIR, di area yang terlihat) · penampang kurang terbaca → warna potong lebih
hangat-kontras, dinding ≥ 0,1 satuan, buang semua di depan bidang · aliran tidak jelas → butir r 0,06
panjang 0,45 dekat bidang potong, selang tembus pandang, label besar "AIR …" · belum terasa isometrik →
`MODE='ortho'` · label sesak → maks 2–3, sebagian jadi label besar cara kerja · zoom tingkat 2 → salin
pola langkah iris dengan titik baru, `ZOOM` ×20, model bagian kecil lebih detail.

### Resep `kartun-cel` — Kartun Cel Cerah

Kartun ala anime siang hari: garis tinta tegas, bayangan cel 3 nada bertepi keras, warna jenuh, latar
berlapis paralaks, tokoh remaja/dewasa menjelaskan lewat balon kata dengan mulut bergerak mengikuti
suara. Akar seri asli: "Kiamat zombie 2" (anime aksi, balon kata, lip-sync) dan "Bunglon tidak sedang
menyamar" (anime pagi cerah). Contoh acuan: "Kenapa iris bawang bikin nangis?" (9,6 dtk, 1 tokoh LARAS,
dapur pagi).

**Cocok:** "kenapa …?" sains sehari-hari dibawakan tokoh, mitos vs fakta, dialog dua tokoh (satu salah
paham, satu menjelaskan), tips hidup, cerita lucu berpelajaran, edukasi SMP–dewasa. **Tidak cocok:**
berita duka, bencana, kriminal, politik · data rumit · mesin dibongkar (isometrik) · peta · iklan
wajib tanpa wajah.

**Ciri wajib**
1. **Garis & cel.** Tokoh & benda yang disentuh tokoh: garis tinta plum `#2B1A3F` 5 px (skala 1).
   Bayangan = gradien stop ganda (tepi keras), 3 nada terang | tengah | gelap, cahaya dari **kiri-atas**.
   **Latar tanpa garis** (bidang 3 nada + kabut biru).
2. **Tokoh ±6 kepala, BUKAN chibi bulat** (user menolak tokoh bulat). Wajah 3/4 dagu lancip, mata anime
   tinggi dengan iris bergradasi + 2 titik kilau, alis tipis bersudut, poni bergerigi, ahoge, pipi
   berarsir merah muda. Tangan bersudut, lengan baju digulung.
3. **Palet siang (set A):** langit `#2B9BF4 → #7CC8FF → #D4F1FF`, awan `#FFFFFF/#DCEBFF/#A9C3EE`,
   dinding mint `#CBF2E5`, kayu `#E9A563`, lemari biru `#44A1EE`, aksen koral `#FF4F64` + biru `#2EC5FF`,
   kulit `#FFD6B6/#ECA77F/#BC7253`. Jangan navy + krem + kuning.
4. **Kamera selalu bergerak + paralaks 7 lapis** lewat `pasang(ctx,cam,d)`: langit .04, matahari .06,
   awan .12, bukit/kota .22, pohon .4, dinding .88, tokoh & meja 1, daun depan kabur 1.35. Satu **zoom
   kejut** (0,3 dtk) ke wajah per 10–15 dtk + garis fokus.
5. **Cahaya:** sinar matahari diagonal (`screen`), debu cahaya melayang, bayangan tokoh lembut di
   dinding, vinyet biru ≤ .22, `grainOn(.05)`.
6. **Tipografi:** judul **Dela Gothic One** 3 baris — baris 1 & 3 74 px, kata kunci 158 px berwarna —
   putih/warna dengan kontur tinta 13 px + bayangan 11 px. Balon **Kanit 800 56 px**. Chip/label Kanit
   800 38–52 px. Label nama Dela Gothic One 40 px di pita warna tokoh, miring −3°.
7. **Subtitle = balon kata** (subtitle bawaan mati): kotak putih, garis tinta 7 px, bayangan tinta geser
   (8,12), lebar 860 (x 70–930), dasar di y 1620. Ekor ≤ 95 px ke mulut pembicara. Kata yang diucapkan
   menyala koral, kata berikutnya pudar 32 %, maks 8 kata per balon.
8. **Mulut lip-sync** dari amplop VO pada 15 fps (patah-patah ala kartun), kedip otomatis ±3 dtk, napas
   (naik-turun 3 px), angguk saat bicara.
9. **Efek anime:** "!" + 3 garis kaget, bintang kilau 4 sudut, mata "> <", aliran air mata, garis fokus
   radial, impact strokes saat benda dipukul/dipotong.
10. **Penjelas visual:** `label()` (Kanit 52 px, warna aksen) + **lensa pembesar** bundar bergaris tinta
    12 px dengan chip judul di atas & chip hasil di bawah untuk dunia mikro.

**Set anti-kembar** (ganti min. 3 dari palet, font, lokasi, tokoh, waktu hari):

| Set | Suasana | Palet inti | Font judul + balon |
|---|---|---|---|
| A "Dapur pagi" | jendela, sinar pagi | mint #CBF2E5, koral #FF4F64, biru #2EC5FF | Dela Gothic One + Kanit 800 |
| B "Sore keemasan" | teras/taman, sore | langit #FF9F6B → #FFD2A1, dinding #FFE4CF, tinta #3A1F2B, aksen ungu #7A4DFF | Reggae One + M PLUS 1p 800 |
| C "Kelas sains" | kelas/lab, neon | dinding #E6ECFF, papan #2F6B57, magenta #FF4FD8 + cyan #16D3F0 | Bangers + Rubik 800 |

Tokoh baru = entri `TOKOH` (3 nada kulit/rambut/baju/celemek/celana/sepatu, `iris`, `jepit`,
`potongan:'bob'|'cepak'`); celemek diganti seragam/jaket sesuai lokasi.

**Kerangka Shorts 30–60 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2 | Hook aksi | dekat ke tangan/benda (zoom 2), lalu crane naik | aksi yang dikenal semua orang + judul 3 baris |
| 2–5 | Masalah | sedang, goyang halus | ekspresi kaget → perih/bingung, "!", balon pertama |
| 5–6 | Punchline emosi | **zoom kejut** + garis fokus | "> <", air mata/keringat, kilau |
| 6–16 | Penjelasan 1 | tarik balik lebar | tokoh menunjuk, **lensa** dunia mikro, label |
| 16–28 | Penjelasan 2 | whip pan ke lokasi/diagram kedua | proses langkah demi langkah; tokoh kedua boleh menyela |
| 28–40 | Bukti / angka | dorong pelan | chip angka besar, sebelum/sesudah |
| 40–50 | Solusi | sedang | tokoh mempraktikkan tips, senang |
| 50–60 | Penutup | crane mundur | kalimat pamungkas + kartu "Kamu tim …?" |

**Dialog 2 tokoh:** satu salah paham/panik, satu kalem & tahu jawabannya. Giliran 1–2 kalimat, kamera
mendorong ke pembicara, pendengar tetap bereaksi (lirikan, alis, keringat). B-roll layar penuh (close-up
benda, lensa mikro) tiap 10–15 dtk. Penutup pertanyaan ke penonton. **16:9:** tokoh sepertiga kiri,
lensa/diagram kanan, balon ±1100 px bawah tengah; dua tokoh kiri-kanan shot/reverse-shot (tata ulang
semua angka posisi).

**Gerak & transisi:** tokoh tidak pernah diam (napas, kedip, rambut bergoyang, angguk, ganti pose tiap
1–2 dtk). Ganti pose lewat `kunci()` 0,3–0,4 dtk (`E.io`), ekspresi 0,12–0,3 dtk, kaget 0,18. Kamera
crane/dolly lambat + zoom kejut 0,3 dtk → tahan 0,6 → tarik balik 0,45; getar 5 px saat benturan.
Muncul (chip, lensa, "!") `E.back` 0,25–0,45 dtk; judul per kata `back.out(2.2)`. Transisi: whip pan +
garis kecepatan, benda melintas lensa, kilat putih, zoom menembus ke lensa, close-up → lebar. Hindari
fade silang lambat, gerak lurus tanpa easing, tokoh pindah tanpa langkah.

**Suara:** VO = *suara tokoh*, hangat, ekspresif, sedikit lucu; tag `[surprised]`, `[sniffs]`,
`[laughs]`, `[curious]`, `[pause]`. Dua tokoh = dua suara (pria/wanita). **Satu generasi per baris**
→ buang jeda > 0,3 dtk → tempo 1,05–1,1 → loudnorm −18. Hitung ±13 huruf/dtk (30 dtk ≈ 400 huruf).
```
01-A  [sniffs] [surprised] Aduh... kok mataku perih?!
02-A  [curious] Pisau memecah sel bawang. [pause] Isinya bercampur, lalu jadi gas yang menyengat mata.
```
Musik pop anime/lo-fi ceria vol .12–.18, fade-in 1,5 dtk. SFX .3–.5 di jeda VO: "tok" pisau (2 dari 5
potongan), "ting" lensa, "boing" untuk "!", whoosh zoom kejut, pop chip; potong < 0,8 dtk.

**Cara membangun (chat)**
1. Susun kode: 1 PALET & TOKOH · 2 ALAT CEL (`cel`, `isi`, `kapsul`, `ik`) · 3 TOKOH (`tokoh`, `POSE`,
   `EKSPRESI`, `kunci`) · 4 MULUT (`bukaMulut`) · 5 KAMERA (`KAM`, `pasang`, `keLayar`) · 6 LATAR (luar
   jendela, dinding, meja; bidang 3 nada tanpa garis) · 7 ALAT PERAGA TOPIK · 8 EFEK ANIME · 9 BALON KATA
   · 10 SCENE (`T` detik kejadian, `kata`). Topik baru = ganti bagian 7, `T`, `KAM`, daftar `kunci()`,
   kata, judul.
2. Memanggil tokoh (titik = kaki di dunia; `s:1.4` = kepala ±240 px):
```js
const pose=kunci(t,[[0,'iris'],[1.8,'kaget',.18],[2.2,'usap',.35],[4.4,'tunjuk',.4]],POSE);
const eks =kunci(t,[[0,'senang'],[1.8,'kaget',.12],[2.0,'perih',.25],[4.5,{...EKSPRESI.yakin,airmata:.35}]],EKSPRESI);
const A={x:470,y:1938,s:1.4,t,pose,ekspresi:eks,warna:TOKOH.A,bicara:bukaMulut(t,'A'),raih:{jauh:[780,1180]}};
pasang(c,cam,1);ANK.A=tokoh(c,{...A,lapis:'badan'});   // di belakang meja: badan dulu
meja(c,cam,t);                                         // lalu meja + benda
pasang(c,cam,1);tokoh(c,{...A,lapis:'lengan',pegang:{dekat:'pisau',sudut:.42}});  // lalu lengan
```
   POSE: `diri` (santai/mendengar) · `iris` (bekerja di meja) · `kaget` (satu tangan terangkat) · `usap`
   (mengusap mata) · `nangis` (dua kepalan di dada) · `tunjuk` (menunjuk atas-depan, tangan di pinggang)
   · `angkat` (sorak) · `pikir` (tangan di dagu). EKSPRESI: `netral` · `senang` ("^ ^", pipi merona) ·
   `kaget` (mata lebar, mulut "o") · `perih` ("> <", air mata) · `sedih` · `yakin` (alis naik, senyum,
   lirik benda) · `marah`; boleh digabung `{...EKSPRESI.yakin,airmata:.3}`.
   `raih` = titik dunia tangan (`dekat` sisi penonton, `jauh` seberang). Pose baru di koordinat lokal
   (x maju, y negatif ke atas; kaki 0, bahu ≈ −786, wajah ≈ −935, meja nyaman ≈ −620); `kD/kJ` arah
   siku ±1 (pilih yang sikunya ke bawah/luar). Ekspresi baru: `buka` 0,4–1,3, `pejam` > .5 = "> <",
   `mataSenyum` > .5 = "^ ^", `alis`, `cemas`, `senyum` −1..1, `airmata`, `pipi`, `lx/ly` lirikan.
   Tokoh kedua: `TOKOH.B` (`potongan:'cepak'`), `arah:-1`, `ANK.B`, kata diberi `s:'B'` → label nama,
   pita, ekor balon pindah otomatis.
3. **Mulut dari amplop VO.** Tanpa VO: mulut sinus sebanyak suku kata (pratinjau). Setelah MP3 VO
   diunggah ke chat, hitung amplop di workspace (satu file per baris dialog) dan masukkan ke artifact:
```bash
python3 - <<'PY'
import subprocess, array, json
SRC, MULAI, SIAPA = 'vo-01.mp3', 0.4, 'A'   # MULAI = 'at' klip ini di SCENE.audio.vo
raw = subprocess.check_output(['ffmpeg','-v','error','-i',SRC,'-ac','1','-ar','16000','-f','s16le','-'])
x = array.array('h', raw); hop = 16000 // 30; nilai = []
for i in range(0, len(x), hop):
    s = x[i:i+hop]; nilai.append(round(min(1, (sum(v*v for v in s) / max(1, len(s))) ** .5 / 32768 * 6.5), 3))
open('amplop.js', 'a').write('window.AMPLOP=window.AMPLOP||{};(window.AMPLOP.%s=window.AMPLOP.%s||[]).push(%s);\n'
                             % (SIAPA, SIAPA, json.dumps({'fps': 30, 'mulai': MULAI, 'nilai': nilai})))
PY
```
   Hapus `amplop.js` dulu bila membuat ulang; muat dengan `<script src="amplop.js">`.
4. Benda topik: `isi(c,titik,P.warna3nada,5)` (bergaris) bila disentuh tokoh, fill polos 3 lapis bila
   latar. Benda kecil penting (bawang, gelas, HP) ≥ 1/4 lebar layar saat adegan dekat.

**Gambar uji:** detik 0,3 · 2,0 · 4,0.
- 0,3: aksi dekat terbaca sekejap (benda besar, ada gerak/benturan), judul tidak menutupi wajah, cerah.
- 2,0: wajah utuh & ekspresi terbaca di lembar kecil; balon tidak menutupi wajah/benda; ekor ke mulut;
  garis tinta di tokoh, tidak di latar.
- 4,0: zoom kejut — wajah ≥ 35 % lebar layar, garis fokus, tidak ada teks terpotong.
- Tokoh tidak bulat/chibi, siku tidak menembus meja, nol error. Potret juga detik peralihan (lensa/chip
  mulai muncul, zoom kejut, balon berganti), lalu Render 8 dtk sebelum penuh.

**Jebakan → perbaikan**
- Tokoh bulat/chibi ditolak → 6 kepala, dagu lancip, sendi bersudut.
- Meja setinggi dada → permukaan meja ±1,6 kepala di bawah bahu (bahu y 820, meja y 1200 pada s 1.4).
- Tangan di atas meja tertutup meja → gambar `badan` → meja → `lengan`.
- Gas/asap jadi gumpalan hijau menutupi wajah (terbaca muntah) → pita meliuk tipis 3 nada berhenti di
  hidung, dipudarkan saat close-up.
- Judul 116 px terbungkus 4 baris → 3 baris, hanya kata kunci raksasa, lebar ≤ 860 px.
- Ekor balon menusuk badan → ≤ 95 px.
- SFX menutupi kata penting → < 0,8 dtk, di jeda.
- Baris VO terengah tidak terbaca transkripsi → isi waktu kata manual.
- Musik menutupi kata pertama → fade-in 1,5 dtk.
- Lensa error saat muncul (radius negatif) → `Math.max(1, r)`.
- Benda melingkar menimpa kaki → urutan gambar belakang → depan, cek pose ekstrem.

**Revisi cepat:** "kurang anime" → mata lebih besar, zoom kejut + garis fokus, "> <", kilau, pipi
berarsir · kaku → kunci pose tiap 1–1,5 dtk, angguk, lirikan ke benda · terlalu ramai → kurangi isi
rak/latar, dinding 2 nada, tokoh `s` 1.5 · teks terpotong → balon di AMAN.bawah, chip di luar lensa,
label `dx` ke sisi kosong · mulut tidak pas → samakan MULAI dengan `at`, pengali 6,5 → 8 bila jarang
terbuka · warna kusam → langit lebih jenuh, vinyet ≤ .2, matikan grain.

### Resep `peta-relief` — Peta Relief Sinematik

Peta timbul terasa dokumenter: garis pantai asli, gunung yang bayangannya jatuh, laut bergradasi
kedalaman, kamera terbang dari bola dunia sampai ke selat. Seri asli: "Dulu bisa jalan kaki ke
Kalimantan" (Sundaland), "Letusan supervulkan Toba", "Cincin Api Indonesia".

**Data garis pantai (penting di versi chat):** resep ini butuh `daratan-50m.js` (Natural Earth 1:50
juta, domain publik, ±275 KB). File itu **tidak ada** di versi chat dan jaringan workspace mati. Minta
user mengunggahnya sekali (dari paket skill lengkap, atau GeoJSON `ne_50m_land` Natural Earth), lalu
sertakan ke artifact via `publish_files`. Bila user tidak punya, katakan jujur bahwa garis pantai
akan berupa perkiraan tangan dan jangan mengklaim akurat — atau tawarkan gaya lain.

**Cocok:** sejarah & geografi (selat, pulau, gunung api, zaman es, muka laut), jalur dagang/migrasi/
penerbangan, "kenapa kota X di situ", perbandingan luas wilayah, bencana berlokasi; angka yang menempel
ke tempat, rute bergerak, titik menyala berantai. **Tidak cocok:** topik tanpa lokasi, cerita tokoh,
proses di dalam benda; peta skala kota/jalan (pulau < ±8 km & pelabuhan sempit tidak ada di 1:50 jt).

**Ciri wajib**
1. **Data nyata.** Garis pantai SELALU dari data Natural Earth. Gunung, paparan dangkal, rute =
   koordinat lon/lat yang diperkirakan dengan jujur.
2. **Kamera terbang terus.** Bola dunia berputar → menukik → menembus awan (kelabu-biru dengan bagian
   gelap + dip ke biru laut gelap; **tidak boleh kilatan putih**) → peta relief tegak lurus → crane
   turun ke miring 40–50°, menyusuri objek. FOV 30° (lensa panjang). Kunci dihaluskan Catmull-Rom.
3. **Cahaya sore dari barat daya** (`MATAHARI=[-.55,.62,.56]`). Hillshade + bayangan jatuh + AO
   dipanggang sekali. Relief dilebihkan ±15–20×, lereng bayangan dipertajam ×2,2.
4. **Palet "siang tropis":** hutan `#2b5226`/`#41702d`, kebun `#8a9450`, sawah `#9aa65a`, dataran
   tinggi `#6d6447`, batu `#8c8270`, pasir `#d8c99a` · laut dangkal `#4fb7bd` → paparan `#1f7f9c` →
   dalam `#0f3c66` → palung `#0a2547`, buih `#d9f4ee` · langit/kabut `#3d6680 → #86a6b0 → #c5c8b8 →
   #d6c6a2` · teks krem `#fffaf0`/`#fff6e6`, aksen emas `#ffc76e`, garis emas `#c98a2c`, bayangan navy
   `rgba(6,20,32,.6)`.
5. **Laut bercerita:** warna ikut kedalaman, 3 "gema" garis pantai tipis (gaya atlas), garis pantai
   bercahaya (`fwidth` di shader, tajam saat zoom), kilau matahari bergerak, bayangan awan hanyut.
6. **Lapisan sinematik:** tilt-shift (blur pita atas–bawah), vignette, `grainOn(.16)`, kabut udara di
   kejauhan, kabut tipis lewat depan lensa.
7. **Tipografi (1080×1920):** **Pathway Extreme** — kicker 700 40 px spasi .12em + garis emas di bawah,
   judul 900 94 px (font-stretch 90 %), angka 800 168 px, subtitle 800 70 px. **Radio Canada** — nama
   wilayah 700 50 px HURUF BESAR spasi .22em, keterangan angka 600 54 px emas, nama laut italic 600
   46 px. Semua teks bayangan navy, tanpa kotak.
8. **Subtitle:** tanpa kotak/pita, 1–3 kata (`maks:3`), muncul per kata dengan "pop", kunci emas.
   **Posisi berpindah per frasa ke ruang kosong**: `slotSub()` memilih slot terjauh dari label, judul,
   penghitung pada detik frasa muncul (dihitung sekali untuk semua frasa → hasil selalu sama).
9. **Label menempel ke peta:** nama wilayah `tempel()` ke titik lon/lat lalu dijepit ke AMAN; kota =
   `label()` (titik + garis + teks) mengikuti proyeksi; pelabuhan/kota = cahaya hangat berdenyut.
10. **Rute = garis emas bercahaya:** halo lebar, garis putus mengalir (`lineDashOffset = -t*60`),
    "kapal/pejalan" berupa kapsul terang dengan jejak buih; muncul bertahap.

**Set anti-kembar** (satu set per video; jangan ganti palet + font + gerak sekaligus):

| Set | Rasa | Palet inti | Font | Catatan |
|---|---|---|---|---|
| A Siang tropis (bawaan) | cerah, dokumenter | hijau hutan, laut toska → navy, emas | Pathway Extreme + Radio Canada | selat, pulau, jalur dagang |
| B Malam bercahaya | "peta perang" | darat #1e2a3a/#2c3b4f, laut #050d1c → #0d2340, pendar #ff8a3d/#ffd27a | Bebas Neue + Oswald 600 | gunung api, gempa, titik berantai; matikan kebun/sawah, naikkan gema pantai |
| C Senja membara | tegang lalu lega | langit #2b2350 → #e9925a, matahari y .35 | Mona Sans (900 lebar + italic) | letusan, perubahan zaman; palet senja → pagi di tengah video |
| D Atlas pagi | ringan, edukatif | laut #7cc4d0 → #2f7fa8, darat #9db37a, teks navy #16324a di atas krem | Fraunces 800 + Instrument Sans | anak sekolah, perbandingan luas |

Juga boleh diubah: arah matahari (pagi dari timur `[.6,.55,.4]`), sudut akhir kamera, gaya rute (emas
→ putih putus untuk migrasi, merah untuk ancaman).

**Kerangka Shorts 30–60 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2,5 | Hook bola dunia | bola berputar ke lokasi, jarak 7,2 → 1,45 | kicker 1 baris + rute dunia menyatu ke satu titik + label tempat |
| 2,2–3,0 | Tembus awan | awan membesar ke luar layar | awan bergradasi + dip biru gelap; ganti adegan di baliknya |
| 3–8 | Peta dari atas | tegak lurus → miring | judul besar, nama wilayah, rute tergambar |
| 8–20 | Fakta 1 | menyusuri rute, crane turun | angka menghitung naik, kapal/titik bergerak, cincin titik penting |
| 20–35 | Fakta 2–3 | terbang ke lokasi kedua (±3–6°) | label kota, perubahan peta (laut surut, titik menyala, wilayah diwarnai) |
| 35–50 | Puncak "aha" | mundur lebar atau orbit | semua rute/titik menyala, sebelum ↔ sesudah |
| 50–60 | Penutup | crane naik pelan, tahan | satu kalimat kesimpulan, keadaan akhir stabil |

**16:9:** kamera melihat lebih lebar → `miring` +5–8°, `jarak` −20 %, cek label vs judul; judul 96 px.

**Gerak & transisi:** pindah adegan = gerak kamera menyambung (tembus awan, susuri rute, terbang,
orbit), tanpa potong keras/fade hitam. Kunci medan `[t, lon, lat, jarak, arah°, miring°]` (arah 0 =
utara, −45 = barat laut; miring 86 ≈ tegak lurus, jangan 90). Kunci bola `[t, lon, lat, jarak]`, jarak
turun eksponensial. Kicker & judul per kata (`wIn`, blur 12–16); nama wilayah naik 24 px sambil memudar
0,6 dtk; angka menghitung `E.out` 1,5–2 dtk lalu "+" muncul. Goyang `nz()` maks ±0,6° arah, ±0,5°
miring. Rute muncul `E.io` 1,5–2 dtk; kapal muncul setelah rute separuh. Awan: tutupan naik 1,7→2,2,
puncak 2,5, terbuka 2,5→3,0; gumpalan bawah gelap kebiruan + atas terang tipis di atas selubung biru
laut gelap (maks 90 %). Teks kepala dijepit ke lebar AMAN (70–930).

**Suara:** VO narator dokumenter hangat ±2,7 kata/dtk, nada "cerita rahasia"; `[curious]` hook,
`[serious]` angka, `[warm]` penutup; angka dieja kata. Musik ambient sinematik (pad + perkusi lembut)
0,25–0,3, duck. SFX 0,15–0,22 di jeda VO: angin/whoosh tembus awan, swish rute, tick angka mulai,
deru rendah saat laut surut/wilayah menyatu, ombak loop 0,12 saat kapal muncul. Jangan SFX tiap label.

**Cara membangun (chat)**
1. Susun kode: [A] TOPIK · [B] baca data + noise + jarak · [C] panggang · [D]/[E] three.js · [F] KAMERA
   (`KB` bola, `KM` medan) · [G] rute, kapal, awan · [H] teks, waktu, subtitle, `frame(t)`.
2. **[A] TOPIK** (yang diganti): `WIL` = kotak relief maks ±15°×15°, `ppd` 80–110 (GW×GH ≤ 2,5 juta
   px supaya panggang < 1 dtk) · `PUNGGUNG` = `[titik, tinggi m, lebar °]` · `GUNUNG` = `[lon, lat,
   tinggi m]` · `PAPARAN` = poligon laut dangkal (`[]` bila semua dalam) · `JALUR`/`CABANG` = rute ·
   `TITIK` = jangkar label · `PELABUHAN` = titik cahaya · `DUNIA` = rute di bola.
3. Urutan topik baru: isi `WIL` → lihat dari atas dulu dengan `KM=[[0,lonTengah,latTengah,26,0,89.5],
   [9,…sama…]]`, potret, pastikan bentuk pulau benar → gunung, rute, titik → kunci kamera → teks &
   waktu.
4. Cek titik di darat/laut sebelum memasang gunung/kapal (data 1:50 jt bisa meleset 1–5 km):
   `[[101.26,-1.7],[103.8,1.15]].map(([lo,la]) => tinggiDi(lo,la) > 0 ? 'darat' : 'laut')`.
5. Pola:
```js
// kamera medan dari kunci (Catmull-Rom, tidak berhenti di kunci)
const KM = [[2.3, 100.6, 3.2, 24, -20, 86], [4.6, 101.4, 2.7, 15, -34, 66], [9, 103.5, 1.5, 6.6, -52, 43]];
// tempel nama wilayah ke peta: tempel(teks, lon, lat, t, muncul, hilang)
tempel('SUMATRA', 101.9, 1.0, t, 4.0, 99);
// titik kota dengan garis penunjuk, ikut kamera
const sg = layar(keDunia(103.82, 1.33, .01)); L_SG.atur(t, 6.0, 99, sg.x, sg.y);
```
   Warna peta di objek `WARNA`. Efek "muka laut turun": uniform level di shader medan; piksel dengan
   `kedalaman < level` diwarnai daratan baru (tinggi laut tersimpan negatif di `hm` saat panggang).
6. Bujur di lintang tinggi dikoreksi `KX = cos(lintang tengah)`. Satu frame ±0,05–0,15 dtk; panggang
   ±0,5–1 dtk saat halaman dibuka.

**Gambar uji:** detik 0,6 · 1,5 · 3,0 · 6,0 · akhir.
- 0,6 (bola): benua terbaca, lokasi topik menghadap kamera, tidak ada garis lurus melintang, kicker
  terbaca di angkasa gelap.
- 3,0 (atas): bentuk pulau/selat cocok peta sungguhan, gunung bersisi terang/gelap jelas, laut dangkal
  lebih terang.
- akhir (miring): objek utama di tengah sepertiga atas–tengah, judul/label/penghitung/subtitle tidak
  saling timpa, kapal terlihat sebagai benda, tepi kotak relief tidak terlihat.
- Nol error, tidak ada potret putih/terang penuh (termasuk detik awan), teks tidak menyentuh tepi.

**Jebakan → perbaikan**
- Garis hitam berkedip (z-fighting) di tampilan jauh → `near = jarak*.03`, `far = jarak*6`.
- Kamera tersendat di tiap kunci → jangan `E.io` per segmen; Catmull-Rom melintasi semua kunci.
- Relief lunak/berbintik saat close-up → naikkan `ppd` (maks ±110 untuk 15°) atau perkecil `WIL`.
- Pulau kecil hilang / gunung api di laut → cek `tinggiDi()`, geser ke darat, jangan sebut pulau yang
  tak terlihat.
- Garis lurus melintang di bola (cincin melewati 180°) → putus cincin bila loncatan bujur > 180°.
- Tepi kotak relief terlihat → laut luar raksasa + kabut; kecilkan `jarak`/naikkan `miring`/perluas `WIL`.
- Halaman tidak pernah siap tanpa error → ada error di `frame(0)` tertelan promise; panggil `frame(0)`
  langsung untuk melihat pesannya.
- Label keluar layar/menabrak judul → jangkar label di daratan yang terlihat pada detik muncul.
- Subtitle menimpa label → tambah penghalang di `halangan(t)` atau ubah daftar `SLOT`.
- Subtitle pakai kotak gelap → dilarang; keterbacaan dari bayangan teks + scrim gradasi atas & bawah.
- Ilustrasi datar (hewan, kapal kartun) terasa ditempel → kapsul cahaya sederhana.
- Fakta meleset → tiap angka/tanggal punya sumber, tulis di naskah; bentuk gunung/sungai purba/paparan
  = perkiraan, jangan diklaim presisi.

**Revisi cepat:** datar/kusam → naikkan skala tinggi & `LERENG_BAYANG` (2,8), `MATAHARI` y .5, kontras
hutan vs kebun · seperti Google Maps → akhiri miring 38–45° jarak lebih kecil, tilt-shift, kamera masih
bergerak di detik terakhir · teks sulit dibaca → scrim lebih tebal, subtitle ke laut lewat `SLOT` ·
kapal tak terlihat → batas bawah ukuran 7 → 10 px, halo, kurangi jumlah · awan jadi kilatan terang →
alpha lapisan terang .34 → .25, selubung biru gelap naik · "lebih detail" → sungai utama, kota kecil
bercahaya, awan tipis kedua, 1–2 label laut italic, gema pantai keempat.

### Resep `promo-produk` — Promo Produk & Iklan

Iklan jualan yang terasa mahal: produk jadi bintang di bawah cahaya sungguhan, kalimat dihentak per kata,
harga turun di depan mata, jari mengetuk "Pesan". Seperti klip iklan Motion Format: promo kelas
(sebelum/sesudah), HP dibanjiri notifikasi, grafik pengikut melesat. Contoh acuan: flash sale 9,6 dtk
"Es Kopi Susu Gula Aren" (Kopi Teras).

**Cocok:** promo UMKM (makanan, minuman, skincare, fashion, kerajinan), iklan 15–30 dtk, flash sale
10 dtk, launching, promo aplikasi/SaaS, testimoni, iklan jasa. **Tidak cocok:** explainer panjang,
cerita bertokoh, berita serius, konten nasihat/islami.

**Langkah 0 — baca brand dulu (wajib sebelum kode)**
1. Periksa lampiran user: `logo.png`, `produk.png` (PNG latar transparan), screenshot aplikasi. Yang
   belum ada → tanyakan **sekali** dalam satu pesan: logo, foto produk, bentuk kemasan, harga &
   penawaran, batas waktu, rating/jumlah terjual (asli), handle/nomor/link pesan. **Jangan pernah
   mengarang angka** (harga normal, rating, terjual, testimoni, batas waktu). Tidak ada data → bukti
   diganti keunggulan ("Renyah · tanpa pengawet"), penawaran pola `promo`, hitung mundur dihapus.
2. Ambil warna dari logo di workspace:
```bash
ffmpeg -loglevel error -i logo.png -vf "scale=6:6:flags=area" -f rawvideo -pix_fmt rgba - | python3 -c "import sys;b=sys.stdin.buffer.read();print(sorted({'#%02X%02X%02X'%tuple(b[i:i+3]) for i in range(0,len(b),4) if b[i+3]>200}))"
```
   Lalu LIHAT logonya sendiri (Read) untuk memastikan.
3. Bagi jadi 5 peran: `tua` (tergelap brand, atau brand digelapkan ±15 % terang), `krem` (netral
   terang, latar kartu), `aksen` (warna utama: sorot kata, tombol), `aksen2` (pil promo, tombol sukses),
   `emas` (sorotan di atas gelap). Teks krem di atas tua atau tua di atas krem; warna brand terlalu
   pucat → pakai sebagai blok saja.
4. Pilih **arah visual** dari jenis brand (tabel bawah); warna tetap dari brand.
5. Tulis "kartu brand" di atas naskah, tunjukkan ke user:
```
Brand    : Kopi Teras (@kopiteras)          Arah: hangat lokal
Warna    : tua #2A1A12 · krem #F8EBD8 · aksen #E2913A · aksen2 #3E6B4A · emas #FFD08A
Font     : Caprasimo (judul, harga) + Plus Jakarta Sans (kalimat, UI)
Produk   : Es Kopi Susu Gula Aren (foto: produk.png)
Masalah  : ngantuk jam 2 siang      Bukti: ★ 4,9 · 2.300+ gelas terjual (dari user)
Penawaran: Rp28.000 → Rp18.000, minggu ini      CTA: pesan di @kopiteras
```

**Ciri wajib**
1. **Produk = bintang.** Ada foto → foto. Tidak ada → pilih `PRODUK.bentuk` paling mirip (`gelas`
   minuman · `kantong` snack/kopi bubuk/keripik · `botol` minuman botol/sambal/serum · `kotak` kue/
   skincare/herbal) + warna kemasan brand + tulisan dua baris; jangan biarkan gelas kopi tampil untuk
   produk lain. Saat adegan produk tingginya ≥ 40 % layar. Tidak pernah tempel datar: bayangan kontak +
   bayangan panjang menjauhi jendela + pantulan samar + kilau menyapu 2–3 kali + putar 2.5D ±13° +
   cahaya latar ikut jatuh di produk.
2. **Kamera 3 lapis paralaks:** latar (0,35), dunia/produk (1), depan (tetap). Hook = close-up ×2 yang
   bergerak sejak frame 0 → tarik mundur cepat 0,6 dtk dengan blur 9 px → merayap 3–5 % + goyang `nz()`.
3. **Cahaya bercerita.** Masalah = dingin redup (latar `#10171E`→`#27333E`, dunia `saturate(.62)
   brightness(.8)`). Produk muncul = cahaya hangat masuk (sinar jendela nako, pola bilah + bayang daun
   bergoyang); pola yang sama jatuh di produk (`source-atop`, 20 %).
4. **Layar padat, tidak pernah polos:** dinding + pola cahaya + debu di sinar + permukaan bertekstur
   (tegel kunci, kayu, marmer, kain) + bahan produk mengorbit (depan tajam-kabur, belakang redup) +
   benda kabur di depan (daun, bokeh) + butiran 0,16 + vinyet.
5. **Tipografi besar sejak awal** (revisi pertama hampir selalu "teksnya kurang gede"): display
   berkarakter + UI. Contoh **Caprasimo** (hook 170 px, nama produk 124/144, harga 230, "GRATIS 1" 168,
   ajakan 104) + **Plus Jakarta Sans** 600–800 (pengantar 72, handle 64, pil 44, label 46, teks UI ≥ 30).
   Judul display kontur 2 px + bayangan dua lapis (keras 6 px + lembut 34 px).
6. **Kata kunci dihentak:** kalimat per kata (jeda 0,07–0,1), kata kunci dari skala 2,3→1 dalam 0,3 dtk
   + blok warna aksen menyapu di belakang + guncang kamera kecil.
7. **Penawaran (`PENAWARAN`), dua pola:**
   - `jenis:'harga'` — kartu krem sudut 52 px; harga lama dicoret garis merah `#C0392B` yang menggambar
     sendiri, harga baru menghitung turun 0,5 dtk dengan blur lalu berdenyut; lencana bintang bergerigi
     berputar "HEMAT xx%"; pil hitung mundur berdetak. Bagian `null` hilang sendiri.
   - `jenis:'promo'` — "beli 2 gratis 1", "gratis ongkir", "diskon 20%" tanpa harga normal: baris
     `atas`, kata `besar` dihentak, baris `bawah` opsional, lencana opsional.
   Format Indonesia: `Rp28.000`, `18rb`, `4,9`.
8. **Bukti & CTA:** pil gelap rating/terjual/kutipan (angka asli). CTA = HP mockup naik dari bawah,
   produk terbang masuk kartu menu, jari (lingkaran putih) mengetuk tombol, tombol berubah warna +
   lencana troli, logo + handle.
9. **Subtitle:** tanpa VO → mati, teks kinetik adalah pesannya. Dengan VO → gaya `pil`, `y:.80`,
   `maks:3`, kunci = nama produk & harga; teks kinetik besar tetap untuk kata kunci.
10. **Zona aman:** semua teks & tombol HP di AMAN; badan HP boleh lewat bawah layar.

**Versi chat:** resep asli memakai DOM + CSS (kartu, HP, teks). Di sini semuanya digambar ke kanvas:
kartu = `roundRect`, HP = bingkai + layar digambar, putar 2.5D produk = skala-x `cos(ry)` + geser
gradien terang, kontur teks = `strokeText`.

**Tiga arah visual**

| Arah | Brand | Latar, cahaya, permukaan | Palet awal (ganti dgn brand) | Font | Tanda gerak |
|---|---|---|---|---|---|
| Hangat lokal | kopi, makanan rumahan, kue, batik, kerajinan, warung | dinding terakota, sinar jendela nako + bayang daun, tegel kunci/kayu jati, monstera kabur di depan | tua #2A1A12 · krem #F8EBD8 · aksen #E2913A · hijau #3E6B4A · emas #FFD08A | Caprasimo + Plus Jakarta Sans | lampu "menyala" saat produk muncul |
| Bersih premium | skincare, parfum, gadget, klinik, jasa profesional, SaaS B2B | studio putih hangat, podium silinder, sorot lembut + kaustik kaca/air, bayang tajam, kabut tipis | latar #F4F1EC · tinta #1D1D1F · perak #C9CCD1 · aksen = brand | Instrument Serif + Onest | produk naik dari podium, kilau lambat panjang |
| Pop berani | flash sale, snack, fashion anak muda, event, aplikasi konsumen | blok warna jenuh berganti di ketukan, halftone/garis miring, stiker, bayangan keras geser 18 px | kuning #FFE14D · magenta #FF3D7F · biru #2D5BFF · hitam #141414 | Bagel Fat One + Sofia Sans Extra Condensed | produk memantul (squash & stretch), layar terbelah warna |

Anti-kembar: ganti min. 3 dari (palet, font, permukaan, pola cahaya, tanda gerak). Permukaan lain: kayu
jati, anyaman rotan, kain batik, marmer, beton, kertas kraft. Cahaya lain: kerai bambu, lampu gantung,
neon toko, sinar pagi dari pintu.

**Aplikasi/SaaS:** produknya HP (laptop untuk 16:9). Isi layar dibangun ulang dari screenshot (digambar
tajam), diisi data contoh yang saling cocok (nama akun/email/angka asli diganti). Screenshot sekilas →
cukup gambar tempel. Hook = layar masalah (chat berantakan, tabel merah, notifikasi menumpuk). Produk =
UI bekerja: angka berhitung, baris masuk satu per satu (jeda 0,055 dtk), kursor/jari mengklik, satu
angka hasil di-zoom. Penawaran = harga paket/"gratis 14 hari"; CTA = tombol unduh/daftar diketuk. Maks
satu aksi per 1,5 dtk di dalam layar HP.

**Kerangka Shorts 30 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2 | Hook: masalah/pertanyaan/angka | close-up ×2 bergerak, guncang di kata kunci | kata pertama ≤ 0,1 dtk; detail ekstrem (cipratan, tekstur, uap) |
| 2–3 | Buka | tarik mundur cepat + blur | cahaya hangat masuk, produk utuh |
| 3–9 | Produk | putar 2.5D, merayap | nama 2 baris, bahan mengorbit, 2 label |
| 9–15 | 3 keunggulan | potong per ketukan, satu bidikan dekat per keunggulan | satu kata besar + satu detail produk |
| 15–20 | Bukti (tenang ±2 dtk) | hampir diam, kilau pelan | rating, kutipan per kata, foto pelanggan |
| 20–25 | Penawaran | produk melayang naik | coret, hitung turun, lencana, hitung mundur |
| 25–30 | CTA | HP naik, sedikit maju | produk masuk HP, jari mengetuk, logo + handle, tahan 0,8 dtk |

Variasi: **15 dtk** = `WAKTU={hook:0,kunci:.5,buka:1.6,produk:2.2,bukti:5.5,tawar:8.5,cta:12,dur:15}` ·
**flash sale 10 dtk** = hook 0–1,6 · produk + bukti 1,6–5 · harga 5–7,4 · CTA 7,4–9,6 (hook bisa angka
diskon raksasa "−35%") · **60 dtk** = + "cara pakai/pesan" 3 langkah bernomor + testimoni kedua ·
**testimoni** = kutipan pelanggan jadi hook per kata, produk kabur di belakang, nama + kota di pil,
bintang menyala satu per satu.

Naskah contoh (tanpa VO): 1) close-up gelas, es jatuh, cipratan, lampu dingin — "Jam 2 siang, / masih
**ngantuk?**" (0–1,6) · 2) kamera ditarik, sinar jendela masuk — "Es Kopi Susu / Gula Aren · ★ 4,9 ·
2.300+ gelas terjual" (1,6–5) · 3) gelas melayang, kartu harga — "PROMO MINGGU INI · ~~Rp28.000~~
Rp18rb · berakhir dalam 02:14:xx" (5–7,4) · 4) HP naik, gelas masuk menu, jari mengetuk — "Pesan
sekarang di @kopiteras" (7,4–9,6). **16:9:** produk sepertiga kiri, teks & kartu kanan, HP diganti
laptop atau HP miring 12°.

**Gerak & transisi:** masuk blur 12–18 px → tajam, `back.out`, 0,3–0,45 dtk; keluar lebih cepat
0,2–0,3 dtk; tidak ada yang hanya fade. Pindah bagian dengan **benda yang sama berpindah** (meja →
melayang → masuk HP); potong keras hanya di ketukan musik. Produk tidak pernah diam (putar ±13°,
melayang ±10 px, kilau terjadwal). Bagian cepat: hal baru tiap ≤ 0,7 dtk; bukti tenang ±2 dtk. Angka
hitung dengan blur + getar 6 px, lalu denyut 1,14 saat mengunci. Ada musik → ukur BPM; potongan &
ketukan jari jatuh di ketukan.

**Suara:** default promo/flash sale/launching **tanpa VO** (musik + SFX). Bila diminta VO: ramah-yakin,
kalimat ≤ 8 kata, `[excited]` hook, `[warm]` produk, `[pause]` sebelum harga, `[confident]` harga &
ajakan; audisi 1 kalimat dulu. Musik: hangat lokal = gitar akustik/lo-fi 90–105 BPM · premium =
piano/ambient pulse 80–95 · pop = funk/hip-hop ringan 110–124 dengan drop di penawaran. Vol 0,15–0,2 di
bawah VO, 0,45–0,55 tanpa VO; tanpa VO musik masuk di potongan pertama (1,6), bukan detik 0. SFX maks
satu tiap ±1,5 dtk, 0,3–0,5: es jatuh ("ice cube dropping into iced coffee, small splash, close") ·
tarik kamera ("soft airy whoosh, warm") · kilau ("single soft sparkle") · coret ("quick marker strike
on paper") · harga turun ("fast mechanical counter ticking, short") · lencana ("bubbly pop") · ketuk
("phone screen tap, then bright cash register ding"). Label & pil tanpa bunyi.

**Cara membangun (chat)**
1. Susun kode: 1 ISI (`MEREK`, `TEKS`, `PRODUK` {bentuk, hook, isi, tulisan, warna, titik},
   `PENAWARAN`, `LATAR` {dingin, hangat, cahaya, meja}, `WAKTU`, `BOX`) — **produk baru = ubah bagian ini
   saja** · 3 PRODUK (`gelasKode`, `kantongKode`, `botolKode`, `kotakKode`, `fotoProduk()`,
   `efekHook()` 'es'/'remah'/'kilau', `kilau()`) · 4 LATAR & MEJA · 5 BAHAN (`sprite()` biji, aren, es,
   keripik, daun, tetes) · 6 KAMERA · 7 HP + lapis depan (bokeh, daun, benda melintas) · 8 SCENE.
2. Foto produk: `PRODUK.titik` (pecahan kanvas 1000×1700; `puncak` = target hook) di bibir/puncak produk
   + dua titik label; potret detik 3,5, geser, potret lagi. Foto berlatar putih → minta user menghapus
   latar (Canva/remove.bg). Foto < 800 px → minta yang lebih besar.
3. **Semua detik relatif ke `WAKTU`** (`T.tawar+.62`, bukan `5.62`). Memperpanjang = tambah titik di
   `WAKTU` + rentang `seg(t,a,b)` baru; pakai ulang produk, kamera, lapis yang sama.
```js
// produk tajam saat di-zoom: kanvas produk 1,4x, gambar dalam satuan 1000x1700
px.setTransform(1.4,0,0,1.4,0,0); px.clearRect(0,0,1000,1700); FOTO ? fotoProduk() : BENTUK[PRODUK.bentuk](t,rot);
// kilau & cahaya hanya di piksel produk
px.globalCompositeOperation='source-atop'; px.drawImage(CH,...);
// harga turun
hargaBaru = Math.round(lerp(P.lama,P.baru,E.out(seg(t,T.tawar+.9,T.tawar+1.4))));
// produk terbang ke HP: gambar salinan di lapisan UI di atas HP supaya tidak tertutup
ux.drawImage(PC,x-w/2,y,w,w*1.7);
```

**Gambar uji:** detik 0,3 · 1,0 · 3,5.
- 0,3: frame sudah sibuk & bergerak (cipratan/kilau, benda melintas), close-up tajam, nuansa dingin,
  kata pertama muncul.
- 1,0: kalimat hook utuh, kata kunci tersorot aksen, terbaca di HP, di AMAN, tidak menutupi produk.
- 3,5: cahaya hangat, produk utuh + bayangan + pantulan + logo terbaca, nama 2 baris, 2 label tidak
  bertindih & tidak terbalik sisi, warna sesuai kartu brand. Nol error.

**Jebakan → perbaikan**
- Layar kosong / satu objek kecil di latar polos → lapisi cahaya, tekstur, bahan mengorbit, benda depan,
  debu.
- Terlihat vektor datar/"PPT" → kaca, embun, gradien, bayangan, pantulan, kilau; kamera selalu bergerak.
- Hook tanpa teks sampai 0,8 dtk terasa lambat → kata pertama ≤ 0,1 dtk.
- Teks UI HP tak terbaca → UI ≥ 30 px, harga & tombol ≥ 38; ringkas teks, bukan kecilkan.
- Angka/rating/nama karangan → hanya dari user; samarkan nama (pil abu); tanpa logo Instagram/TikTok/
  GoFood asli, pakai UI generik.
- Produk buram saat close-up → kanvas produk 1,4×.
- Label bertumpuk/pindah sisi diam-diam → teks ≤ 10 huruf pada 46 px, di area meja (`dy` 140–300, `dx`
  20–40), potret ulang tiap teks label berubah.
- Komentar `//` di tengah ekspresi satu baris menelan sisa kode tanpa error → komentar hanya setelah `;`
  atau di baris sendiri.
- Produk lain tampil sebagai gelas kopi → setel `PRODUK.bentuk`, `warna`, `tulisan`, `isi`, `hook`,
  `LATAR`.
- Data penawaran tidak ada → `jenis:'promo'` atau `null`, jangan mengarang.
- Blok sorot tertinggal setelah kata keluar → padamkan sorot sebelum keluar; teks hook masih terlihat
  saat tarik kamera → keluar ≥ 0,2 dtk sebelum tarik.
- Tepi latar terlihat saat kamera bergeser → kanvas latar lebih besar dari layar (mis. 1240×2140 di
  −80/−110).

**Revisi cepat:** "teks kurang gede/nendang" → semua teks ×1,3, kontur 2→4 px, kata kunci dari skala
3,2, guncang ×2 · "kurang wah" → produk `BOX.sc` 1,1→1,25, +1 kilau, harga 230→260 px, potong bagian
lambat · "terlalu ramai" → buang bahan mengorbit & daun depan, maks 2 aksen · "bukan warna brand-ku" →
ekstraksi warna ulang, ganti `MEREK` + `LATAR.hangat` + `PRODUK.warna`, cek kontras · "foto kelihatan
tempelan" → bayangan kontak lebih gelap, pantulan, cahaya `source-atop`, putar kecil, lampu belakang
mendekati warna produk · "susah dibaca" → kurangi kata, perbesar, pil gelap · 15 dtk/16:9/1:1 → ubah
`WAKTU` / ukuran kanvas lalu tata ulang (produk kiri, teks kanan).

### Resep `sejarah-3d` — Sejarah 3D Sinematik

Cuplikan dokumenter 3D kelas film: kapal/bangunan bersejarah dibangun dari kode dengan skala nyata dan
detail yang bisa dihitung, kamera tak pernah diam, matahari rendah dari satu arah, kabut bergulung, lalu
kulit objek ditembus ala sinar-x. Seri asli (Shorts 40–45 dtk): Titanic, Piramida Giza, Menara Eiffel,
Menara Pisa, Colosseum, Stonehenge, Machu Picchu, Tembok Besar, Chichen Itza. Contoh acuan: pembuka 10
dtk "Armada Cheng Ho 1405".

**Cocok:** sejarah kapal, bangunan, monumen, kota kuno; "kenapa X begini?"; dulu vs sekarang; rahasia
teknik (sekat kedap air, fondasi, rangka); misteri singkat — paling kuat bila objeknya **satu benda
fisik** tersusun dari bagian berulang. **Tidak cocok:** biografi (butuh wajah), konsep abstrak, banyak
grafik, humor kartun, tutorial, cerita yang butuh manusia dekat kamera.

**Ciri wajib**
1. **Kamera perspektif selalu bergerak.** three.js r128, FOV 45–55 di 9:16. Tiap adegan satu gerak utama
   (dolly, crane, orbit, FPV) + goyang genggam `nz()` ±0,2 m. **Hook 0–2 dtk:** kamera rendah 1–3 m dari
   air/tanah dekat objek, dengan lapisan depan bergerak (ombak, rumput, kabut).
2. **Framing tegak.** Objek terlihat UTUH minimal sekali (biasanya detik 3–8). Sudut serong 3/4 agak
   tinggi supaya bagian tinggi (tiang, menara, kubah) mengisi tinggi layar. Benda panjang mendatar jangan
   dari samping lurus.
3. **Cahaya satu arah.** `DirectionalLight` 3,5–4,5 elevasi 8–25°, bayangan PCFSoft 4096 dengan kotak
   bayangan hanya meliputi objek (±60 m). Isi dingin 0,6–0,9 dari sisi gelap, `HemisphereLight` maks
   0,45. Satu sisi objek jelas lebih gelap.
4. **Atmosfer berlapis.** Kabut tinggi (makin dekat tanah makin pekat, menghangat ke arah matahari —
   chunk fog ditambal), gumpalan kabut billboard 3 lapis (depan, belakang objek, cakrawala), langit
   shader berawan, partikel (percik, debu, burung). Siluet jauh dimakan kabut.
5. **Material bertekstur.** Semua permukaan besar bertekstur kanvas prosedural (papan, batu, kain,
   genteng) + `bumpMap`, variasi warna per elemen, noda usia. Elemen berulang `InstancedMesh` (ratusan–
   ribuan). Skala dunia dalam meter dan benar.
6. **Pasca-proses film** (renderer linear; tone mapping di shader akhir): render ke
   `WebGLMultisampleRenderTarget` HalfFloat 4 sampel → bloom 2 tingkat (¼ dan ⅛, ambang 1,0) → god-ray
   radial bila menghadap matahari → shader akhir ACES + gamma + split-tone (bayangan teal, sorot hangat)
   + tilt-shift 0,4–0,55 + vinyet 0,45 + aberasi kromatik tipis → `grainOn(.06)`.
7. **Palet 5–7 hex** di objek `PAL`: langit/kabut, objek utama, satu aksen hangat (lampu/teks), satu
   aksen dingin (sinar-x/sinyal).
8. **Tipografi:** judul serif display Google Fonts yang belum pernah dipakai video lain. Angka/tahun
   220–250 px, nama 90–110 px, label 56–64 px; letter-spacing merapat .16em → .07em saat masuk. Subtitle
   sans 800 58–64 px. **Tanpa kotak/pil**: kontras dari bayangan teks berlapis + "selubung" gradien
   radial gelap lokal di belakang teks.
9. **Subtitle per kata dekat objek:** frasa ≤ 4 kata (pecah di koma), di bawah garis air/kaki objek
   mengikuti proyeksi 3D, tetap di AMAN; angka & tempat warna aksen.
10. **Label = titik bercahaya + garis siku + teks serif** menempel ke titik 3D lewat `project()`. Satu
    label per momen, muncul pada kata kuncinya. Angka hanya dari naskah. Manusia hanya siluet kecil di
    kejauhan. **Sinar-x:** kulit memudar, cangkang fresnel aditif, bagian dalam bercahaya.

**Set** (pilih satu; ubah juga waktu & sudut matahari; catat di naskah supaya video berikutnya tidak kembar)

| Set | Suasana | Palet | Font judul + subtitle |
|---|---|---|---|
| A | Fajar laut berkabut | langit #203556→#EDB58C, kabut #B9A3A0, kayu #3A2418, lak #A3291C, layar #93402A, aksen #FFC27A, sinar-x #9FE8FF | Marcellus + Hanken Grotesk 800 |
| B | Batu siang → senja (candi, benteng, piramida) | batu #D9C3A0, bayangan #5E4330, langit #8DB4D6→#F2A66B, rumput #4E6B34, aksen #F0B35A | Cormorant Garamond 600 + Figtree 800 |
| C | Malam biru + lampu hangat (kapal malam, kota, menara) | navy #0A1424, es #CFE6F2, lampu #FFC86B, logam #8C6A4A, aksen dingin #7FE3FF | Instrument Serif + Onest 800 |
| D | Kabut pegunungan hijau | granit #9C9A92, hijau #4E7A3A, awan #E8EEF2, langit #5E8FC8, aksen #FFD08A | Gloock + Schibsted Grotesk 800 |

Font yang sudah dipakai seri (hindari): Italiana, Aboreto, Federo, Della Respira, Rosarivo, Castoro,
Sorts Mill Goudy, Gowun Batang, Zen Old Mincho.

**Kerangka Shorts 30–60 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2 | Hook | rendah dekat objek, dolly maju/serong | objek muncul dari kabut; judul tahun/nama besar |
| 2–8 | Reveal | crane naik + mundur sampai UTUH | konteks (armada, kota, lembah); label angka pertama |
| 8–16 | Latar sejarah | orbit lambat / time-lapse | dibangun bertahap, dulu vs sekarang |
| 16–26 | Inti mekanisme | dolly masuk → sinar-x/penampang | bagian dalam bercahaya, 1–2 label |
| 26–36 | Peristiwa | whip, guncang kecil, menyelam | gempa/tabrakan/perang/badai |
| 36–45+ | Penutup | crane mundur/orbit, cahaya emas | fakta pengait; dip ke gelap |

`dur` = akhir kata terakhir + ±2 dtk. **16:9:** FOV 30–35, objek sepertiga kiri/kanan, judul 150–170 px,
subtitle 52 px di 0,84 H.

**Gerak & transisi:** kamera = titik kunci `[detik, posisi, sasaran]`, Catmull-Rom + `E.s`; segmen
≥ 2,5 dtk, pelan; yang cepat hanya whip transisi. Transisi menyambung: menembus objek, whip pan, match
cut, atau **dip ke gelap** — jangan kilat putih/abu. Judul per kata blur → tajam sambil letter-spacing
merapat, keluar sebelum frasa kedua. Momen penting tampil ±2,5 dtk. Dunia tetap hidup (bendera, layar,
kain, air, kabut, burung, kapal mengangguk) — tiap ±2 dtk ada perubahan terlihat.

**Suara:** VO narator dokumenter hangat-tenang, `[serious]`/`[curious]` di awal bagian, `[pause]`
antarbagian, satu suara per video; angka ditulis kata di naskah TTS, digit di layar; VO mulai 0,6 dtk.
Contoh: "[curious] Tahun seribu empat ratus lima… [pause] lebih dari tiga ratus kapal berlayar…". Musik
orkestra ambient/drone hangat 0,35–0,4, duck. SFX satu per momen di jeda VO (cari dengan
`silencedetect`), 0,25–0,55: dentum rendah saat judul, whoosh crane, kayu berderit (kapal), shimmer
sinar-x; ambience ombak/angin 0,08–0,14.

**Cara membangun (chat)**
1. Susun kode: [0] NASKAH & WAKTU (`KATA`, `kt('kata')`, `MOMEN` — semua momen diturunkan dari kata,
   bukan angka tulisan tangan) · [1] PALET & FONT (`PAL`, `FONT`, `ARAH_MATAHARI`) · [2] RENDERER + PASCA
   · [3] KABUT & LANGIT · [4] LAUT (topik darat: ganti tanah) · [5] OBJEK UTAMA · [6] ELEMEN BERULANG ·
   [7] ATMOSFER · [8] SINAR-X · [9] KAMERA `KUNCI` · [10] TEKS (`label()`, `proyeksi()`, `subY`) ·
   [11] SCENE `gambar(t)`.
2. Urutan kerja: naskah + fakta + sumber → palet/font → **objek [5] dulu** dengan kamera sementara yang
   melihat objek utuh, potret sampai meyakinkan (bentuk benar, skala meter, detail terhitung) → dunia
   [3][4][6][7] → kamera [9] → teks [10] → potret & perbaiki min. 3 putaran, putaran terakhir khusus
   "detail lagi".
3. Jangan pakai nama global yang dipakai alat bantu (`q W8 SUB E label split seg AMAN W H lerp clamp nz
   rng hash mk kanvas`).
```js
// A. Objek dari "loft" (lambung, kubah, menara bulat): titik(u,s) -> [x,y,z]; u sepanjang benda, s mengelilingi penampang
const lebarL = u => 1.5 + 11.5 * Math.pow(Math.sin(Math.PI * (.1 + .85 * u)), .55);   // setengah lebar
function titikL(u, s) { const a = Math.abs(s), y = lerp(lunas(u), atasL(u), Math.pow(a, 1.25));
  return [X0 + u * PJ, y, Math.sign(s) * lebarL(u) * (1 - Math.pow(1 - a, 3))]; }
// loftGeo(64, 14, titikL) -> normal dipastikan menghadap keluar; tutupGeo(u) menutup ujung

// B. Topik darat: ganti laut dengan tanah (kabut tetap jalan)
const tanah = new THREE.Mesh(new THREE.PlaneGeometry(4000, 4000), new THREE.MeshStandardMaterial({map: texTanah, bumpMap: texTanah, bumpScale: .05, roughness: .95}));
tanah.rotation.x = -Math.PI / 2; tanah.receiveShadow = true; S.add(tanah);   // texTanah: kanvas 1024, repeat [60,60]

// C0. Kamera titik kunci: hook rendah dulu, lalu naik sampai objek utuh
const KUNCI = [[0, [86, 2.3, 24], [28, 8, 2]],      // hook: 2 m di atas ombak, serong haluan
  [2.4, [64, 6, 40], [10, 14, -4]],                   // menyusur sisi
  [5.4, [118, 66, 74], [-16, 22, -14]],               // crane tinggi serong: kapal UTUH + armada
  [7.2, [114, 62, 71], [-14, 21, -12]],
  [10, [110, 57, 68], [-10, 18, -8]]];                // dolly masuk pelan; tetap utuh saat sinar-x
// cek bingkai: proyeksi ujung buritan & haluan harus di x ±200–900 dari 1080
```
   Sasaran kamera dinaikkan (y ±20) supaya objek duduk tengah-bawah: langit di atas, air/tanah di bawah
   untuk subtitle. **Elemen berulang:** satu geometri (boleh hasil gabung), satu `InstancedMesh`, posisi
   lewat `Object3D`; bila bergerak, perbarui matriks lalu `instanceMatrix.needsUpdate = true`.
   **Label:** `const [x,y] = proyeksi(X,Y,Z); L.atur(t, muncul, hilang, x, y);` — cek titik sasaran tidak
   tertutup objek. **Sinar-x:** `kx = sstep(a, a+.9, t)`; kulit `opacity = 1 - .72*kx` (material
   `transparent:true` sejak awal); cangkang fresnel aditif `depthTest:false`; bagian dalam garis + isi
   aditif tipis muncul berurutan. **Subtitle ikut objek:** `subY = clamp(proyeksi titik garis-air
   terbawah + 150, .6H, AMAN.bawah - 70)`.
4. Kanvas akhir 2D: hasil pasca-proses WebGL di-`drawImage`, lalu teks & subtitle digambar di kanvas.

**Gambar uji:** detik 0,3 · 1,5 · detik objek utuh.
- 0,3 (hook): kamera rendah + lapisan depan, objek boleh terpotong tapi jelas benda apa, cahaya satu arah
  (ada sisi gelap), kabut di belakang objek.
- 1,5: judul serif besar terbaca di atas selubung gelap tanpa kotak; kata pertama subtitle dekat objek.
- Objek utuh: seluruh objek dalam bingkai tegak, detail terhitung (jendela, tali, pagar, papan), kabut/
  latar di belakang, label titik+garis menunjuk benda nyata.
- Nol error, satu frame < 1,5 dtk.

**Jebakan → perbaikan**
- Cahaya datar, lambung gelap polos → hemisphere ≤ 0,45, matahari ≥ 3,5 rendah dari samping, isi dingin
  dari sisi gelap, papan + bump.
- Objek kecil/terpotong di 9:16 → serong 3/4 dari haluan + crane naik.
- Kabut tak terlihat → billboard berlapis + kabut tinggi, pita kabut jelas di BELAKANG objek.
- Billboard kabut terpotong garis lurus oleh laut/tanah → alpha memudar ke bawah
  (`smoothstep(0.,7.,y)`) dan dekat kamera.
- Kapal/bangunan jauh seperti kotak → bentuk asli versi sederhana + warna asli + jejak buih/jendela.
- Pohon low-poly kartun → batang bercabang + banyak gumpalan daun bertekstur, bergoyang.
- Efek gelombang radio jadi bola padat → cincin tipis atau partikel.
- Konsep melayang di latar hitam polos → letakkan di dunia nyata yang menyambung.
- Bloom berlebih → ambang 1,0, tekstur & variasi warna.
- Kotak gelap & banding → semua render target `HalfFloatType`.
- Garis putih/bloom meledak → `pow()` basis negatif = NaN; selalu `max(x,0.)`.
- Manusia seperti manekin dekat kamera → hanya siluet kecil di jauh.
- Ujung loft berlubang → pusat tutup = rata-rata cincin, tutup juga sisi atas.
- Komentar `//` di objek satu baris (mis. `MOMEN`) → NaN, layar hitam tanpa error; pakai `/* */`.
- Laut jauh berpola cincin di 16:9 → gelombang kecil pindah ke normal detail fragment.

**Revisi cepat:** kurang sinematik → hemisphere 0,35–0,45, matahari 4+ elevasi 10–20°, +1 lapis kabut di
belakang, dolly + goyang · seperti mainan → detail skala nyata terhitung (pagar, tali, lentera, paku,
noda usia), **turunkan tilt-shift** · objek terpotong → kamera mundur/naik, tunjukkan utuh dulu · teks
susah dibaca → selubung .62 → .75 atau subtitle ke area gelap, jangan kotak · terlalu gelap/silau →
exposure 1,0–1,25, ambang & kekuatan bloom, vinyet · terasa lambat → cek potret tiap 2 dtk; dua potret
mirip = tambah gerak/label/transisi.

Fakta contoh: pelayaran pertama Cheng Ho 1405, 317 kapal (Ming Shi; Britannica "Zheng He"); lambung jung
bersekat kedap air (Needham, *Science and Civilisation in China* 4.3). Untuk video sungguhan cek ulang
semua angka dan tulis sumbernya di chat.

### Resep `tubuh-anime` — Tubuh Manusia Anime

Organ tubuh dilukis dengan kode seperti ilustrasi anime yang hangat: berkilau, bervolume, melayang di
depan langit senja ungu-peach, lalu kamera masuk ke dalamnya mengikuti narasi. Seri asli: **Seri Tubuh
Manusia Part 1–9** (jantung, lambung, mata, gigi, otak, telinga, kulit, rambut, tubuh) di Shorts
@motionformat. Contoh acuan: paru-paru.

**Cocok:** biologi & anatomi (organ, indra, sel, jaringan), cara kerja tubuh, fakta unik tubuh, seri
edukasi bernomor, hewan/tumbuhan dijelaskan dari dalam (daun, akar, sengat lebah). **Tidak cocok:**
berita, sejarah, data murni, cerita bertokoh, penyakit/pengobatan (tanpa klaim medis), darah/luka/
operasi. **Sudah ditolak user:** organ chibi bermata besar bertangan-kaki (maskot, kekanakan) · kartun
datar berwajah dengan sinar radial (murahan, stiker) · diagram vektor di latar navy bergrid titik ("buku
pelajaran"). Yang dipilih: lukisan anime **realistis tanpa wajah** — anatomi benar, cahaya & kilau
seperti film anime.

**Ciri wajib**
1. **Dilukis di canvas 2D** (bukan gambar AI, bukan SVG datar). Tiap organ `Path2D` diwarnai kuas
   `organ()`: gradasi 3 warna, pita bayangan inti bertepi tegas (cel), bayangan tepi tergelap, pita
   terang di sisi cahaya, pantulan hangat dari bawah, rim light → **minimal 5 nada**. Garis tepi warna
   tua keluarga organ (mis. `#4A1034`), tidak pernah hitam; tebal di sisi bayangan, tipis di sisi terang
   (2–4 px).
2. **Cahaya tetap:** utama kiri atas; rim peach `#FFE4C4` tipis di tepi kanan; pantulan hangat `#FF9878`
   dari bawah. 2–3 guratan kilau basah **pendek** di sisi terang + bintang kilau 4 sudut berkedip
   bergiliran.
3. **Tanpa wajah, mata, tangan, kaki.** Tampak depan, proporsi benar; kiri layar = sisi KANAN pemilik
   tubuh. Tanpa manusia utuh (siluet hologram boleh), tanpa darah menetes/luka/gore; merah-merah muda
   boleh asal bersih & cerah.
4. **Latar langit senja** (dilukis sekali, digeser pelan): gradasi `#120D36 · #2A2270 · #563A96 · #9A58A6
   · #E07F9C · #FFB289 · #FFDCAE`; bintang halus di sepertiga atas; matahari rendah kiri bawah + 8 sinar;
   awan kumulus 3 lapis (jauh ungu, tengah, depan buram) **bergumpal bulat bertepi atas terang**, bawah
   memudar; debu cahaya naik pelan.
5. **Kamera tidak pernah diam.** Buka dengan close-up dinding organ (skala ±3,2) di sisi bayangan + rim,
   langit terlihat di sebelahnya; dalam ±3 dtk tarik mundur ke organ utuh (±0,9), lalu terus mendorong
   pelan. Organ hidup: bernapas, berdenyut, mengaduk, bergetar.
6. **Aliran = partikel bercahaya** (inti + halo) di jalur sungguhan (trakea → bronkus → cabang,
   pembuluh, saluran). Warna bermakna: udara masuk biru-muda `160,236,255`, keluar peach `255,200,150`;
   vena ungu-biru, arteri merah. Memudar & mengecil di cabang kecil.
7. **Tipografi:** judul **RocknRoll One** 138–150 px, gradasi teks `#FFFFFF → #FFF3E4 → #FFC39E`,
   bayangan keras ungu 6 px ke bawah + pendar peach, huruf masuk satu per satu dengan blur · chip fakta
   **Murecho** 800 50 px di pil `rgba(40,12,52,.66)` berbingkai peach · kata kunci & angka `#FFD27A`.
8. **Subtitle pil gelap:** `rgba(36,10,46,.78)` bingkai peach tipis, Murecho 800 54 px, maks 4 kata,
   `y:.775` (±1490 px), kunci `#FFD27A`, kata belum diucapkan redup. Organ, label, angka **di atas y
   ±1420**.
9. **Label** pil gelap Murecho 800 **46 px** (tidak di bawah 44) + titik warna di kiri + garis putih
   tipis yang tumbuh ke titik organ dan menempel walau kamera bergerak. Maks 3, x 70–930. **Pil tidak
   menimpa organ**: susun di celah kosong (contoh paru: 2 baris y ±560 dan ±655 di antara chip judul dan
   puncak paru, kiri/kanan trakea); ke organ cukup garisnya. Celah kurang → skala kamera −5 %.
10. **Penutup seri:** organ utuh berdenyut di tengah, nama organ besar (RocknRoll One), pil "Seri Tubuh
    Manusia · **Part N**", lalu @akun — di setiap video.

**Set** (satu per video; cara lukis organ tetap)

| Set | Langit | Aksen | Font judul + teks | Cocok untuk |
|---|---|---|---|---|
| A Senja (bawaan) | ungu tua → magenta → peach | #FFD27A | RocknRoll One + Murecho | jantung, lambung, paru, kulit |
| B Malam berbintang | #070B2C · #16205E · #3A2F86 · #7B4A9E · #D0739A · #FFAE86, bintang lebih banyak + bintang jatuh | #FFD36A + biru #9FD2FF | Dela Gothic One + Zen Maru Gothic | mata, otak, telinga (sinyal listrik) |
| C Fajar lembut | #2B2A5E · #5B6FB0 · #9FC6D8 · #FFE0C8 · #FFF3E2, awan putih-mint | #7FF0D2 | Mochiy Pop One + M PLUS Rounded 1c | gigi, tulang, rambut, sel |

Palet organ (terang · dasar · gelap · bayangan 1 · bayangan 2): jantung/otot `#F46A70 #CF3446 #9A1A3C
#7A0F36 #3C0626` rim `#E2B8FF` · vena `#8384F2 #4B47C4 #28237F #2A2384 #181255` · paru/lambung `#FFC1C9
#F27393 #B8406E #922F6C #4E1248` · lemak `#FFF2B8 #F1C35C #C98C34 #C27A30 #8A4C20` · tulang rawan/gigi
`#FFE6EA #F2B2C2 #CF7C9C #A25486 #5E2A62` (gigi lebih krem `#FFF8EC #EBDCC0 …`).

**Kerangka Shorts 30–60 dtk**

| Detik | Adegan | Kamera | Isi |
|---|---|---|---|
| 0–2,5 | Hook | close-up dinding organ (skala 3+), drift | permukaan berkilau + rim + gerak organ; subtitle pertanyaan |
| 2,5–6 | Organ utuh | tarik mundur mulus (E.io 3 dtk) | judul organ + chip satu angka |
| 6–14 | Kenalan bagian | dorong pelan, geser | 2–4 label bergiliran, aliran mulai |
| 14–28 | Masuk ke dalam | zoom MENEMBUS permukaan → penampang/jaringan | lapisan berlabel, partikel, kamera ikut aliran |
| 28–42 | Inti jawaban | close-up sel/jaringan, lalu keluar | proses utama + angka besar menghitung |
| 42–50 | Rangkuman | tarik jauh ke organ utuh | organ berdenyut, satu kalimat pengikat |
| 50–55 | Penutup | dorong pelan | nama organ + "Seri … · Part N" + @akun |

**16:9:** organ sepertiga kiri/kanan, judul & label di sisi kosong, skala kamera ×0,8, subtitle `y:.86`,
awan 2 lapis di bawah.

**Gerak & transisi:** satu gerak kamera per adegan dari tabel `KAM` (detik, skala, fokus, putar), `E.io`
+ goyang `nz()` ±6 px; tanpa potong keras. Transisi: **zoom menembus** (mendekat sampai tekstur dinding
memenuhi layar, adegan jaringan memudar masuk), **ikuti aliran**, **match cut** penampang ↔ organ,
**tarik jauh** sel → organ. Organ hidup: napas (±4,6 dtk, mengembang 3–6 %), detak (±0,86 dtk "lub" lalu
"dub"), atau remasan. Teks per huruf/kata blur → tajam 0,5 dtk; chip memantul (`E.back`); label: garis
dulu, pil 0,2 dtk kemudian. Kilau berkedip bergiliran (`sin(π·fase)³`); awan & debu beda kecepatan per
lapis.

**Suara:** VO edukasi santai, ramah, tidak menggurui; `[curious]` pembuka, `[pause]` sebelum fakta
penting, `[awe]` penutup; suara berbeda per Part; angka diucapkan kata, ditulis angka di layar; VO
±45–55 dtk untuk Shorts 55–60 dtk. Musik piano lembut + strings + pad ±70 BPM tanpa vokal, satu musik
untuk seluruh seri, vol ±0,25–0,3 di-duck. SFX maks 5 per video, 0,18–0,3, di jeda VO: dengung lembut
detik 0, shimmer judul, whoosh zoom menembus, napas/lub-dub saat organ bergerak besar, klik halus katup
menutup; tanpa bunyi beruntun untuk label.

**Cara membangun (chat)**
1. Susun kode: 1 PALET · 2 LATAR LANGIT (`awanSprite()`, `AWAN` = [sprite, x, y, kecepatan, lapis]) ·
   3 KUAS ANIME (`band()`, `organ()`, `pipa()`, `kilau()`, `bintang()`) · 4 BENTUK ORGAN (diganti per
   topik) · 5 ALIRAN (`RUTE` titik jalur; partikel maju/mundur mengikuti `napas(t)`) · 6 KAMERA `KAM` ·
   7 LABEL `LAB` = {el, p: titik lokal organ, dx, dy, a: detik muncul} · 8 `frame(t)`: langit → awan →
   organ → pendar → aliran → bloom → kilau → awan depan → label → vignet → judul · 9 SCENE.
2. **Mengganti organ:** gambar di koordinat lokal, (0,0) tengah organ, tinggi ±800 unit, kurva `C` 6–12
   segmen per bentuk. Saluran/pembuluh: `pipa([x0,y0,c1x,c1y,c2x,c2y,x1,y1], lebarAwal, lebarAkhir)`.
```js
const GINJAL=P2('M 0 -300 C 170 -300 250 -150 240 0 C 230 170 140 300 0 300 C -90 300 -120 220 -70 150 C -30 90 -40 -80 -80 -140 C -120 -220 -90 -300 0 -300 Z');
const ARTERI=pipa([-60,-20,-160,-30,-260,-40,-360,-40],46,40);
T=T0.translate(0,0).scale(1+.01*Math.sin(t*6));                 // denyut kecil
organ(GINJAL,{lit:'#ffb3a8',base:'#d8576a',dark:'#9c2c50',sh1:'#7a1e4a',sh2:'#40102e',rim:'#ffe0c8',bounce:'#ff9878',hi:'#fff0ee'},
  {k:80,g:[-200,-300,200,300],tex:.18,isi:c=>kilau(c,[[60,-200,10,5,-.8]],[[30,-240,90,-250,140,-210,12]])});
```
   `organ(path, palet, {k, g, tex, isi, lw})`: `k` = lebar bayangan (±15 % tinggi organ) · `g` = garis
   gradasi [x0,y0 terang → x1,y1 gelap] · `tex` = noise 0,15–0,22 · `isi(c)` = detail ter-clip di dalam
   organ (tekstur, celah lobus, pembuluh halus, kilau). Urutan panggilan = urutan lapisan (belakang →
   depan). Detail close-up (pori, lobulus, serat) alpha ≤ 0,15 + blur kecil.
3. **Banyak adegan:** satu fungsi per adegan (`adeganHook(t,C)`, `adeganPenampang(t,C)` …); pilih dengan
   `seg(t,a,b)`; saat pindah, gambar dua adegan 0,4–0,8 dtk dicampur `globalAlpha` sambil kamera terus
   maju. Semua waktu di satu objek `B={hook:[0,2.5],utuh:[2.5,6],…}`.

**Gambar uji:** detik 0,3 · 1,5 · 5.
- 0,3: close-up dinding organ yang jelas organik (tepi organ + rim peach + langit/awan di sebelahnya),
  kilau & bintang kilau; bukan bola berjajar, bukan bidang polos.
- 1,5: kamera sedang mundur, bentuk organ mulai terbaca, partikel/debu bergerak, subtitle pil dengan
  kata kunci kuning.
- 5: organ utuh di tengah dengan cel jelas (kanan-bawah lebih gelap bertepi tegas), judul + chip angka,
  ≥ 1 label ≥ 44 px tidak menimpa organ, awan bergumpal di bawah, subtitle tidak menimpa organ.
- Nol error, satu frame < 1,5 dtk.

**Jebakan → perbaikan**
- Hasil vektor kartun mengkilap/"diagram buku" → wajib `organ()` (pita cel + rim + pantulan), ≥ 5 nada,
  garis tebal-tipis.
- Close-up pembuka jadi bola/telur berjajar → close-up = **dinding organ** + tepi + langit.
- Awan jadi pita kabur/kotak keras di dasar → `awanSprite()` gumpal bulat, tanpa `fillRect` di dasar.
- Tekstur seperti kaca retak/jaring kawat → alpha ≤ 0,15, blur, garis tak beraturan.
- Partikel seperti lampu natal berderet → 3–6 px, memudar setelah setengah jalur, ±100 saja.
- Cabang zig-zag tajam → `quadraticCurveTo` dengan titik kontrol acak berbenih.
- Rim terlalu tebal (stiker berbingkai putih) → rim ≤ `k*.06`, pita terang lebar & lemah (α ±0,2).
- Guratan kilau jadi garis putih panjang → pendek (±60 unit), tebal 9–12, blur.
- Kulit/rambut terasa diagram → makro permukaan, cahaya samping, partikel, kamera menembus lapisan.
- Subtitle menutupi organ → organ di atas y ±1420; bila perlu bagian bawah, subtitle ke `y:.15` di
  adegan itu.
- Kanvas mendadak kosong (path ratusan busur + blur) → maks ±150 titik per path.
- `SyntaxError` di `-(x/s)**2` → tulis `-((x/s)**2)`.
- Fakta terlalu pasti → "sekitar", "ratusan juta", "diperkirakan" (alveolus ±274–790 juta → "ratusan
  juta"); tanpa klaim medis, tanpa "kamu sakit…".

**Revisi cepat:** masih diagram buku → `k` +20 %, pita bayangan α 0,9, +1 guratan kilau + bintang, kurangi
garis tegas dalam organ, kamera bergerak · latar menyaingi organ → turunkan sinar senja & awan tengah,
blur awan depan, pendar belakang organ (organ harus paling terang & tajam) · terasa seram → kurangi
merah tua (`sh2` lebih ungu), pantulan peach naik, tanpa cairan menetes · kurang hidup → napas/detak,
denyut cahaya di pembuluh, debu depan buram, dorong kamera 5–8 % per adegan · mau lebih dalam → zoom
menembus ke jaringan di kalimat VO itu, 1–2 label, tarik keluar · subtitle/label menutupi organ → fokus
kamera naik (`fy` −40) atau skala −5 %, label ke sisi kosong.

### Resep `kartun-cutout` — Kartun Cutout Deadpan (dari video Sejarah Mochi)

Prompt gaya asli user: *flat 2D vector cartoon, thick dark brown outlines, simple cel shading,
cutout puppet animation style, oversized head, small dot eyes, deadpan expression, minimalist
background, soft gradient sky, children's educational explainer style.*

- **Gaya dasar:** flat vector + outline tebal — garis luar cokelat gelap yang rapi, warna solid, tanpa tekstur.
- **Garis:** outline cokelat tua `#3A2516`, tebal 9–12 px (teks besar 12–16 px), rapi dan konsisten, sudut & ujung bulat.
- **Shading:** cel-shading ringan 1–2 tingkat — nada dasar solid + 1 bentuk bayangan lebih gelap di sisi kanan/bawah (opsional tingkat ke-2: bayangan lebih gelap tipis di lipatan/bawah dagu, atau 1 sorot terang kecil). Bayangan dipotong (clip) di dalam bentuk, tepi keras. Tanpa gradien di objek.
- **Tokoh = boneka cutout/puppet:** badan dipecah jadi bagian terpisah — kepala, badan, lengan atas, lengan bawah (+ tangan), paha/kaki — masing-masing digambar sebagai potongan sendiri dengan outline sendiri, lalu digerakkan lewat **sendi** (bahu, siku, pinggul, lutut) dengan rotasi berantai (lengan bawah ikut lengan atas). Sambungan sendi tertutup ujung bulat supaya tidak ada celah saat berputar. Gerak = rotasi sendi, bukan morph bentuk.
- **Proporsi karikatur:** kepala besar (±40% tinggi badan), badan kecil sederhana (trapesium baju, kaki persegi bulat). Mata **bulat kecil putih dengan pupil titik** hitam, mulut garis datar, pipi merah muda samar. Ekspresi **datar dan polos (deadpan)** di hampir semua momen — wajah datar inilah sumber komedinya, jadi jangan dibuat ekspresif berlebihan; reaksi cukup lewat pupil bergeser, kedip, atau alis kecil. Variasi: ikat kepala, sanggul + tusuk konde, kimono + obi, perut membuncit.
- **Motif utama:** objek topik diberi wajah datar yang sama (mata titik + mulut garis) dan ekspresi kecil saat perlu: `><` + mulut zigzag + tetes keringat (asin/kaget), mata tertutup + mulut turun (lemas), senyum kecil (senang). Objek ini muncul di tiap adegan sebagai benang merah.
- **Latar:** minimalis — langit gradien lembut (biru muda → krem persik; ganti nuansa per zaman/tempat: senja oranye-ungu untuk kota, biru-tosca untuk pantai, keemasan untuk momen "beruntung"), **awan blur lembut** (gumpalan putih transparan dengan blur, tanpa outline, melayang pelan), dan alam digambar sebagai **bentuk geometris sederhana tanpa detail** (gunung = segitiga bulat, bukit = setengah lingkaran, pohon = lingkaran/segitiga di atas batang persegi, laut = pita datar). 2–4 bentuk latar saja, lantai/meja kayu dengan satu garis bayangan. Latar tidak bersaing dengan tokoh.
- **Palet dasar:** langit `#8FCFE6→#CDEAF0→#FCE3C4` · tanah `#EBCB98` · kayu `#C07A45/#9A5A30` · objek putih `#FFF8EE/#EADCC8` · biru `#4C78B5` · merah `#D9604C` · ungu `#8E6BB8` · hijau `#9CCB7A` · aksen kuning `#FFC94D` · pink `#F7A8BE`.
- **Font:** Fredoka 700 — teks isi putih/kuning/pink dengan outline cokelat tebal + bayangan cokelat bergeser ke bawah (efek potongan kertas).
- **Elemen layar (pakai ulang):** chip era/tempat berbentuk pil di atas ("ZAMAN EDO", "HAWAII · 1994"); kartu nama kertas dengan selotip pink; stempel teks besar miring ("LAKU KERAS!", "ASIN!"); label titik + garis + teks; gelembung pikiran awan + bohlam; koin, kilau bintang 4 sudut, papan nama kayu yang berbalik (flip) untuk ganti nama; diagram lingkaran & kalender untuk angka.
- **Gerak:** semua dihitung dari `t`, **halus penuh (bukan pose 12 fps)** — user menilai pose patah-patah 12 fps "kurang smooth". Muncul = pop dengan sedikit lewat lalu balik (`back`), hop = |sin|, kamera dorong pelan per adegan + guncang kecil saat tumbukan.
- **Tanda tangan gerak:** tumbukan/aksi utama → objek gepeng-mantul + partikel kecil bergaris + onomatope kuning ("DUK!").
- **Transisi:** geser horizontal (±0,45 dtk, berpusat di jeda VO) + garis kecepatan putih + objek motif menggelinding melintas di bawah.
- **Tata letak 9:16:** chip di y≈330, aksi utama y≈800–1400, objek dibuat besar (kamera adegan 1,1–1,4×) supaya tidak tenggelam di lantai kosong; barisan objek yang disebut narator harus **berhenti tepat di tengah** saat disebut, jangan terpotong tepi.
- **Orang nyata** (penemu, pemilik toko): tampil sebagai kartu nama/benda, wajahnya tidak digambar.
- **Pilihan user di Sejarah Mochi:** tanpa judul pembuka, tanpa subtitle, efek suara ElevenLabs + whoosh milik user, musik latar piano ringan-jenaka (sedikit irama), hasil akhir 1080×1920 60 fps.
- **Gambar uji:** detik 0,5 (aksi utama close-up), ±3 (tumbukan + kamera mundur), ±7 (tampak lebar, objek motif berwajah).
- **Revisi cepat:** objek kekecilan → naikkan zoom kamera adegan; terasa patah → pastikan tidak ada `step()`/pose 12 fps; label tabrakan → pindahkan ke ruang langit atas.

### Resep `kartun-cutout-3d` — Kartun Cutout Deadpan di Dunia 3D

Permintaan user: **hanya tokohnya** yang kartun cutout deadpan; latarnya 3D. Rasanya seperti
wayang kertas yang berdiri di dalam diorama 3D mini. Semua aturan tokoh dari resep
`kartun-cutout` tetap berlaku (garis `#3A2516`, cel 1–2 tingkat, kepala besar, mata bulat kecil
berpupil titik, ekspresi datar-polos, pipi pink, badan puppet bersendi bahu–siku–pinggul–lutut,
Fredoka 700, stempel, chip, onomatope).

**Apa yang 2D, apa yang 3D**
- **2D cutout:** semua tokoh, termasuk objek motif berwajah (dihitung tokoh), plus efek tokoh
  (tetes keringat, `><`, garis gerak, partikel tumbukan, onomatope "DUK!").
- **3D:** tanah, bangunan, perabot, langit, pohon, properti latar yang tidak berwajah.
- **Lapisan layar (2D di atas segalanya):** chip era, kartu nama, stempel, label, subtitle —
  digambar langsung ke kanvas akhir supaya tajam dan tidak ikut perspektif.

**Cara membangun (teruji pola, ikuti urutannya)**
1. **Kanvas akhir 2D** 1080×1920 tetap jadi satu-satunya yang direkam. Di `frame(t)`:
   `renderer.render(scene, cam)` → `ctx.drawImage(renderer.domElement,0,0)` → gambar lapisan
   layar. Renderer WebGL offscreen, ukuran sama, `antialias:true`, pixelRatio 1.
2. **Tokoh = papan kertas di dalam scene.** Tiap tokoh punya kanvas offscreen (±1024×1024,
   ruang kosong di sekeliling untuk lengan) → `CanvasTexture` (`colorSpace = SRGBColorSpace`) →
   `PlaneGeometry` dengan `MeshBasicMaterial({map, transparent:true, alphaTest:0.5,
   toneMapped:false})`. Kode menggambar tokoh dari resep `kartun-cutout` dipakai apa adanya;
   panggil ulang hanya bila pose berubah di frame itu, lalu `texture.needsUpdate = true`.
   MeshBasic = warna flat tidak terpengaruh lampu 3D, jadi tokoh tetap terlihat "tempelan".
3. **Ketebalan kertas:** duplikat plane sedikit di belakang (offset 0,02) berwarna krem
   `#EADCC8` dengan alpha yang sama, supaya saat kamera bergeser terlihat tepi kertas tipis.
4. **Arah hadap:** default papan berdiri tegak menghadap kamera (putar sumbu Y saja ke arah
   kamera). Untuk momen lucu boleh dibiarkan diam lalu kamera mengitari sedikit, memperlihatkan
   bahwa tokohnya pipih — dipakai maksimal sekali per video.
5. **Bayangan:** elips lembut di bawah kaki (plane horizontal, tekstur gradien radial cokelat
   tua, opasitas 0,25), mengecil saat tokoh melompat. Lebih ringan di HP daripada shadow map
   dengan alpha. Lampu 3D boleh punya shadow untuk benda 3D saja.
6. **Animasi tokoh** dari `t`: hop |sin| menggeser posisi plane di Y, gepeng-mantul lewat
   `scale`, lengan diputar di kanvas tekstur. Tanpa `step()`.

**Latar 3D — default "diorama lembut"**
- Bentuk sederhana membulat (`RoundedBoxGeometry`, silinder, kerucut, bola segmen rendah),
  `MeshToonMaterial` dengan gradient map 3 tingkat supaya serumpun dengan cel shading tokoh.
- **Garis tipis pengikat dunia:** outline inverted-hull (mesh dobel, `BackSide`, warna
  `#3A2516`, skala +1,5–2%) pada benda 3D dekat kamera saja. Ini yang membuat 2D dan 3D
  terasa satu dunia. Benda jauh tanpa outline.
- **Palet latar** = palet `kartun-cutout` tapi saturasi turun ±15% dan sedikit lebih terang,
  supaya tokoh paling menonjol. Langit: bola besar `BackSide` dengan gradien
  `#8FCFE6→#CDEAF0→#FCE3C4` (nuansa per zaman/tempat seperti resep 2D).
- **Cahaya:** `HemisphereLight` (langit biru muda / tanah krem) + satu `DirectionalLight` hangat
  dari kiri atas. `scene.fog` warna langit bawah untuk memisahkan lapisan depan-tengah-belakang.
- Isi per adegan 1 set kecil (5–15 benda), bukan kota penuh — mirip panggung diorama.
- **Varian:** "clay" (`MeshStandardMaterial` roughness 0,9, tanpa outline, warna pastel) atau
  "low-poly" (`flatShading:true`). Sebutkan di `gaya.md` bila dipakai.

**Kamera & gerak**
- `PerspectiveCamera` FOV 35–40. Keunggulan gaya ini adalah **paralaks**: kamera selalu
  dolly/pan pelan, tokoh di depan, properti di tengah dan belakang.
- Tanda tangan gerak sama dengan `kartun-cutout` (gepeng-mantul + partikel + "DUK!"),
  ditambah guncang kamera 3D kecil saat tumbukan.
- **Transisi:** kamera meluncur di dalam dunia 3D ke set berikutnya (±0,6 dtk, berpusat di jeda
  VO) sementara objek motif menggelinding ikut di lantai; garis kecepatan putih di lapisan
  layar. Bukan geser halaman.

**Tata letak 9:16:** chip y≈330; tokoh utama mengisi ±35–45% tinggi layar di y≈800–1450;
kamera sedikit dari atas (5–12°) supaya lantai terlihat dan tokoh tidak tenggelam.

**Kinerja HP:** maks. 3–4 tokoh aktif, tekstur tokoh ≤1024 px, total segitiga latar < 60 rb,
tanpa post-processing berat (tanpa bloom/DOF). Render frame-demi-frame (Langkah 8) tidak
terpengaruh lambatnya HP, hanya pratinjau.

**Gambar uji:** detik 0,5 (tokoh close-up di depan set 3D, paralaks terlihat), ±3 (tumbukan +
kamera mundur), ±7 (tampak lebar diorama, objek motif berwajah).

**Revisi cepat:** tokoh terlihat "ditempel" tidak menyatu → tambah bayangan kaki + outline
tipis di benda 3D dekat; tokoh buram → naikkan resolusi kanvas tokoh atau dekatkan kamera;
latar terlalu ramai → turunkan saturasi & tambah kabut; tokoh terlihat miring aneh → pastikan
hanya berputar di sumbu Y.

### Resep `stickman-3d-sinematik` — Stickman Kepala Bulat di Dunia 3D Sinematik (dari video contoh koboi)

Rasa intinya: **tokoh sesederhana mungkin di dunia semewah mungkin.** Tokoh stickman 2D
kepala bulat bergaris hitam berdiri di set 3D bergaya film animasi (cahaya dramatis, debu,
bloom, latar blur), disyut seperti film aksi. Kontras "gambar asal-asalan vs sinematografi
mahal" itulah sumber lucunya. Jangan meniru tokoh/merek kartun yang sudah ada: bentuk
tokoh, nama, dan ciri dibuat sendiri.

**Tokoh (2D, flat, garis hitam)**
- **Kepala:** bulat besar krem-putih `#F3EEE6`, ±1,3× lebar badan, outline hitam `#151515`
  6–8 px (di kanvas 1080). Tanpa leher, kepala langsung menempel di badan.
- **Wajah:** ekspresi dibawa **alis** (garis tebal miring: marah, curiga, sombong). Mata titik/
  oval kecil hitam; saat kaget berubah jadi lingkaran besar putih + pupil titik. Mulut garis
  pendek/kurva kecil; marah/kesakitan = gigi kotak bergrid; sakit = `><`. Ciri: kumis hitam
  tebal, jerami/korek di mulut, tetes keringat biru muda, kilau bintang di mata saat silau.
- **Badan:** kapsul/tabung warna polos tanpa gradien rumit: merah `#D8323A` dengan jahitan
  titik putih, jaket cokelat `#7A5232` di atas kaos tosca `#2FB3A0`, ungu `#7A55B8`, kuning
  `#F2C230`. Sabuk + gesper, sarung pistol/properti tergantung di pinggang.
- **Lengan & kaki:** satu garis hitam tebal (stick) 7–9 px, tangan bulatan kecil, sepatu bot
  kecil. Kaki panjang kurus → pose berdiri tegang terlihat lucu.
- **Pembeda tokoh:** topi besar (koboi krem `#E8D2A0`, topi hitam pita merah, ikat kepala
  hijau) + warna baju + satu ciri wajah. Penonton harus mengenali tokoh dari siluet topinya.
- **Tokoh ikut kena cahaya (wajib):** walau digambar flat, tiap tokoh diberi (1) gradien
  lembut di kepala—atas terang, bawah sedikit gelap, (2) rim light tipis warna cahaya kunci di
  sisi yang menghadap matahari/lampu, (3) tint mengikuti suasana (keemasan saat senja, biru
  saat malam, merah-jingga di dalam salon), (4) bayangan jatuh di tanah 3D yang memanjang
  sesuai arah matahari. Tanpa ini tokoh terlihat "ditempel".
- **Kondisi fisik terlihat:** setelah jatuh, kepala berbintik noda tanah cokelat (tekstur
  speckle), topi lepas, properti terlempar.

**Dunia 3D (set lengkap, detail, toon-painterly)**
- Set lokasi utuh, bukan diorama kecil: jalan kota dengan deretan bangunan kayu, papan nama
  bertulisan serif tebal (mis. "FEED & LIVERY", "PHOTOGRAPHS"), tiang + kabel listrik melintang
  langit, tebing merah di kejauhan, kaktus, rumput kering, kerikil & jejak roda di tanah.
  Interior penuh properti: meja kayu berserat, kartu, chip, teko, lampu minyak, poster
  "WANTED", jendela bulat.
- Material: `MeshToonMaterial` / standar roughness tinggi dengan tekstur kanvas (serat kayu,
  cat pudar); outline gelap tipis hanya pada benda dekat kamera.
- Langit siang: biru jenuh `#1E80F0→#6CBBFF` + awan kartun putih gemuk bersisi bulat.
- Teks hanya ada **di dalam dunia** (papan nama, poster, tanda di dinding) dan boleh dipakai
  untuk lelucon visual ("THINK BEFORE YOU DRAW", "NOBODY HOME").

**Cahaya & color script (ganti suasana per babak cerita)**
- Babak 1 siang cerah: langit biru, matahari tinggi, tanah krem `#E5C3A5`.
- Babak 2 senja keemasan: matahari rendah di ujung jalan, kabut debu oranye `#FEB063`,
  sinar volumetrik, bayangan sangat panjang ungu-biru `#50588D`, siluet kuda/tokoh.
- Babak 3 interior hangat: tungsten merah-cokelat `#AA5025` / `#691C27`, lampu gantung
  memberi pool cahaya di meja, latar gelap `#1E0D1A`.
- Babak 4 malam: biru bulan `#010923`→`#7487BE`, sinar jatuh dari jendela membentuk
  kotak/lingkaran terang di lantai.
- Selalu: bloom di sumber cahaya & api, latar belakang blur (depth of field), vignette
  lembut, grain halus. Kontras tinggi, saturasi tinggi.

**Kamera (sinematografi film aksi)**
- Lensa lebar (`PerspectiveCamera` FOV 50–65), posisi **rendah** setinggi lutut/tanah:
  tanah mengisi sepertiga bawah, garis jalan menarik mata ke titik hilang.
- Daftar shot yang dipakai bergantian:
  wide simetris (tokoh kecil di ujung jalan, "duel"), medium dua tokoh berdampingan
  (dialog), close-up wajah, **extreme close-up properti** (sarung pistol, HP, kartu),
  **bullet-cam** (kamera mengikuti peluru/benda kecil dalam slow-motion dengan jejak api),
  shot **lewat bingkai bulat** (lubang, jendela kapal, teropong), Dutch angle miring 10–20°
  saat tegang.
- Gerak: dolly-in pelan terus-menerus; whip/zoom cepat + motion blur saat aksi;
  slow-motion di momen kunci; guncang kecil saat tumbukan.
- Ritme: ganti shot tiap 1,5–3 dtk, hampir tiap kalimat VO punya shot baru.

**Efek (FX)**
- Api moncong + percikan oranye-kuning, bara/api kecil yang naik bergaris vertikal,
  kilau bintang 4–8 sudut di logam & mata, garis kecepatan putih tipis, cincin kejut di
  tanah, kawah tumbukan dengan pinggiran retak, awan debu, motion blur pada benda cepat.

**Transisi**
- Potong langsung mengikuti kata (dominan).
- Crossfade/double-exposure singkat ±0,3 dtk saat lompat tempat/waktu.
- Match cut: benda yang bergerak (peluru, topi, kartu) membawa kita ke shot berikutnya;
  atau masuk lewat bingkai bulat.
- Zoom blur untuk aksi cepat.

**Subtitle (pembeda gaya ini)**
- **1–2 kata per tampil**, berganti mengikuti `KATA`; tanpa warna aksen, tanpa kotak.
- Putih, sans bulat tebal (Nunito Black / Montserrat ExtraBold), ±64 px di lebar 1080,
  outline hitam tipis 3–4 px + bayangan jatuh lembut.
- Tengah horizontal, y ≈ 1340 (±70% tinggi), di atas area tanah supaya selalu kontras.
- Muncul langsung dengan pop kecil 1,06→1 dalam 0,08 dtk. Tidak ada judul atau teks layar lain.

**Tata letak 9:16:** horizon y≈750–950 (kamera rendah); wajah tokoh utama y≈500–950;
subtitle y≈1340; sepertiga bawah = tanah bertekstur (zona aman subtitle).

**Cara membangun (pola, sesuaikan)**
1. Sama dengan `kartun-cutout-3d`: kanvas akhir 2D 1080×1920, renderer WebGL offscreen,
   tokoh = `PlaneGeometry` + `CanvasTexture` (`alphaTest:0.5`, `toneMapped:false`), menghadap
   kamera di sumbu Y.
2. **Pencahayaan tokoh di kanvas tekstur**, bukan lewat lampu 3D: gambar tokoh flat → di atasnya
   gradien kepala (`source-atop`) → rim light (garis tipis warna kunci di sisi terang) → tint
   suasana (`multiply` warna babak). Simpan warna kunci & tint per adegan di `WAKTU`/`GAYA`.
3. **Bayangan jatuh panjang:** siluet tokoh hitam alpha 0,35, diletakkan sebagai plane
   horizontal di tanah, di-skew/di-skala memanjang ke arah berlawanan matahari.
4. **DOF murah:** render set jauh dan set dekat terpisah; gambar set jauh ke kanvas akhir
   dengan `ctx.filter='blur(3–6px)'`, lalu set dekat + tokoh tajam. Bloom ringan: salin area
   terang (api, matahari, lampu), blur besar, gambar ulang `lighter` opasitas 0,4.
5. Lapisan kanvas terakhir: vignette radial, grain (noise ber-`rng(seed)` per frame),
   lalu subtitle.
6. Bullet-cam: benda kecil 3D dekat lensa, kamera bergerak sejajar, latar blur kuat + jejak
   api (pita partikel yang memudar).

**Kinerja HP:** maks. 3 tokoh aktif, tekstur tokoh ≤1024 px, set < 80 rb segitiga, blur
latar dihitung sekali per adegan bila kamera hanya dolly kecil.

**Gambar uji:** detik 0,5 (close-up tokoh + api/kilau, bloom terlihat), ±3 (bullet-cam
atau extreme close-up properti), ±7 (wide jalan simetris, tokoh kecil, latar blur, bayangan
panjang).

**Revisi cepat:** tokoh terlihat ditempel → tambah rim light + tint + bayangan panjang;
terasa murahan → naikkan bloom, kabut debu, DOF, kamera lebih rendah; terlalu ramai →
kurangi properti di set dekat, biarkan latar blur; subtitle tenggelam → pindah ke tanah
terang atau tebalkan outline; terasa seperti slide → pastikan tiap shot punya dolly/whip.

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

Gaya di luar tabel → **racik sendiri** dengan bagian **10. Racik gaya sendiri** (mulai dari
kerangka 2D kanvas atau 3D three.js). Gaya bawaan juga boleh diracik ulang: ganti
palet/font/latar dengan varian di resepnya supaya dua video tidak kembar.

**Paket Template Motion** (produk tambahan Motion Format, opsional): bila folder skill ini punya
`references/paket-template.md`, paket itu terpasang. Untuk permintaan logo reveal, intro kanal,
lower third, subscribe, end screen, CTA, quote, daftar poin, judul bab, hook Reels, promo singkat,
atau transisi, baca dokumen itu dan pakai templatnya. Bila tidak ada, buat dari gaya bawaan.

## 4. Aturan video

1. **Video, bukan slide.** Kamera selalu bergerak; dunia punya lapisan depan-tengah-belakang;
   perpindahan adegan menyambung (benda/kamera/aksi), bukan "ganti halaman" dengan fade.
2. **Detik 0–2 = hook visual**: sesuatu sudah bergerak dan memukau di frame pertama.
3. **Momen penting diberi waktu** ±2,5 detik; jangan terburu-buru.
4. **Teks terbaca**: di dalam zona aman (`AMAN`), kontras kuat, tanpa kotak/plakat kecuali gaya
   memintanya. Label = titik + garis yang menunjuk objek (`label()`).
5. **Subtitle per kata** menyala sesuai suara (bawaan untuk 9:16). Kata kunci berwarna aksen.
6. **Tiap video berbeda** dari video sebelumnya: palet, font, latar, atau tanda tangan gerak —
   minimal 3 dari 4. Kecuali seri (Part 1, 2, …): seri justru wajib konsisten.
7. **Fakta di layar = fakta di naskah.** Tidak mengarang angka.
8. **Semua gerak dihitung dari waktu `t`** (aturan mesin, lihat bawah).

### Rincian aturan

Aturan ini lahir dari ratusan putaran revisi konten Motion Format. Penonton Reels memutuskan lanjut
atau geser dalam 1–2 detik, dan yang membuat mereka geser hampir selalu sama: terasa seperti
presentasi, teks tak terbaca, atau tak ada yang terjadi.

**Video, bukan slide.** Tanda adegan terasa slide: kamera & latar diam, hanya teks yang muncul ·
adegan berganti dengan fade ke latar yang sama lalu elemen muncul satu-satu · semua benda di tengah,
satu lapis, tanpa kedalaman · benda melayang di latar polos tanpa dunia. Gantinya:
- **Kamera selalu bergerak**: dorong masuk, crane, orbit, geser, atau goyang halus `nz(t)`. Boleh
  pelan, tidak boleh nol.
- **Dunia berlapis**: depan (partikel, daun, debu, bingkai benda) · tengah (subjek) · belakang
  (langit, kota, gradasi), bergerak dengan kecepatan berbeda (paralaks).
- **Perpindahan menyambung**: kamera menembus benda, benda menutup lensa lalu terbuka di adegan baru,
  zoom ke detail, match cut bentuk (roda → jam), potong di ketukan suara. Bila harus menggelap,
  gelapkan ke hitam/warna gelap — **jangan kilatan putih/abu-abu**.
- **Konsep di dunia nyata**: "listrik mengalir" = kabel di dalam dinding rumah yang terbelah, bukan
  panah di latar kosong.

**Hook 0–2 dtk.** Frame pertama sudah bergerak dan indah: subjek terlihat, cahaya jadi, kamera melaju.
Jangan mulai dari layar kosong, logo, atau judul diam; judul boleh masuk di atas gambar yang bergerak.
Kalimat pengait diucapkan di 0,3–2 dtk.

**Ritme.** Momen penting (angka kunci, wujud utama, hasil akhir) bertahan ±2,5 dtk. Ada rentang
tenang ±2 dtk di tengah video (kamera melambat, tanpa teks baru). Satu ide per adegan; adegan Shorts
umumnya 3–7 dtk. Akhiri dengan penutup jelas (jawaban/ringkasan + gambar terindah), bukan berhenti
mendadak.

**Teks.**
- **Zona aman** 9:16: tanpa teks penting di 180 px teratas, 300 px terbawah, 150 px kanan (tertutup
  tombol aplikasi) → `AMAN={atas:180,bawah:1620,kiri:70,kanan:930}`. 16:9: margin ±110 px kiri-kanan.
- **Ukuran minimum** di 1080×1920: judul ≥ 96 px, teks utama ≥ 56, subtitle ≥ 56, label ≥ 44. Di
  16:9 kurangi ±20 %.
- **Tanpa kotak/plakat/pil** kecuali gaya memintanya (mis. subtitle pil `tubuh-anime`). Keterbacaan
  dari bayangan teks berlapis; latar terang → gelapkan area di belakang teks (gradien lokal).
- **Label** = titik bercahaya + garis + teks, ikut objek yang bergerak.
- Font Google Fonts sesuai gaya; hindari font sistem polos dan font yang sama di tiap video. Maks 2
  keluarga font per video (display + pendamping).

**Subtitle.** Bawaan 9:16: per kata dari `KATA`, frasa 2–5 kata, kata muncul saat diucapkan, kata
kunci warna aksen. Posisi bawaan ±68 % tinggi layar; boleh pindah ke ruang kosong dekat objek yang
dibahas, selama di zona aman dan tidak menutup subjek. Satu sumber kebenaran: subtitle dari `KATA`,
bukan diketik ulang di adegan. Tanpa VO → tidak perlu subtitle; teks layar yang membawa cerita.

**Warna & cahaya.** Palet dari gaya atau brand: 1 utama, 1 latar, 1 aksen (+ netral), hex ditulis di
`gaya.md`. Latar tidak harus gelap — pilih dari suasana topik. Cahaya punya arah; bayangan jatuh ke
arah yang sama. Hindari putih murni luas dan hitam murni luas; beri gradasi/tekstur.

**Berbeda tiap video, konsisten dalam seri.** Dua video beda topik: beda min. 3 dari 4 (palet, font,
latar, tanda tangan gerak). Seri (Part 1, 2, …): palet, font, posisi subtitle, pembuka, penutup sama
persis — simpan `gaya.md` proyek pertama dan pakai lagi.

**Isi & kejujuran.** Fakta di layar hanya dari naskah yang disetujui; angka tanpa sumber jangan
dikarang. Tokoh nyata, merek orang lain, karakter berhak cipta: jangan tiru wajah/logonya. Kesehatan:
tanpa klaim medis dan tanpa gambar menjijikkan. Sejarah keagamaan: hormati kebiasaan tidak
menggambarkan sosok tertentu (pakai siluet/benda).

## 5. Mesin & alat (versi chat)

Satu proyek = **satu artifact HTML** (bisa diperbarui berkali-kali; tiap terbitan jadi versi baru).
Susunan di dalamnya:
```
artifact <proyek>
  <!-- komentar: isi gaya.md -->
  const WAKTU = {...}         ← semua detik penting
  const KATA  = [...]         ← waktu per kata untuk subtitle
  const SCENE = {dur, audio:{vo:[...]}, frame(t)}
  pemutar: Putar/Jeda · penggeser · Lembar · Rekam 8 dtk · Rekam penuh · Layar penuh
  penangkap error → kotak merah di layar
  audio: file di artifact atau base64
```
Padanan perintah Claude Code:

| Dulu (`mf.py`) | Sekarang di chat |
|---|---|
| `baru` | buat artifact baru dari kerangka gaya |
| `rakit` | terbitkan versi baru artifact |
| `potret --t …` | tombol **Lembar** (user kirim screenshot bila perlu) |
| `kata` | isi `KATA` dari transkripsi atau pembagian sebanding huruf |
| `cadangan` / `riwayat` / `pulihkan` | catat versi di chat; terbitkan ulang versi lama |
| `render --sampai 8` / `render` | tombol **Render 8 dtk** / **Render penuh** (WebCodecs → MP4 H.264) |

Tidak perlu Python, Chrome, atau ffmpeg di perangkat user; cukup browser HP.

### Isi `SCENE`

| kunci | wajib | isi |
|---|---|---|
| `dur` | ya | durasi detik |
| `frame(t)` | ya | gambar seluruh frame pada detik `t` |
| `build(tl)` | – | animasi teks GSAP pada timeline `tl` yang di-`seek(t)` (bukan diputar sendiri) |
| `audio` | – | `{vo:[{src,at,teks,vol}], sfx:[{src,at,vol}], music:{src,vol}, loops:[{src,a,b,vol}]}` |
| `kata` | – | waktu kata `[{w,t0,t1}]`; kosong → pakai `KATA` |
| `sub` | – | `{gaya:'polos'|'pil'|'mati', font, warna, aksen, kunci:[], maks:4, y:.68 | (t,frasa)=>({x,y})}` |
| `muat()` | – | Promise yang ditunggu sebelum mulai (font, gambar, audio) |
| `siap(t)` | – | Promise setelah tiap lompat waktu (jarang perlu) |

### Perkakas inti (tulis sekali di bagian inti, salin ke proyek berikutnya)

| nama | guna |
|---|---|
| `W H RASIO TEGAK` | ukuran panggung (1080×1920 untuk 9:16), `TEGAK` = layar tegak |
| `AMAN` | `{atas,bawah,kiri,kanan}` batas zona aman teks |
| `kanvas(w,h)` | buat canvas offscreen (tekstur, sprite, lapisan) |
| `lerp clamp sstep seg(t,a,b) E.{out,in,io,s,ox,back,pegas}` | hitungan gerak |
| `nz(t,benih)` | goyang halus −1..1 (kamera genggam, daun, air) |
| `rng(benih)` `hash(n)` | acak berbenih (selalu sama tiap render) |
| `wIn/wOut` | teks masuk/keluar per kata dengan blur berarah — di kanvas: hitung alpha, geser, blur tiap kata dari `t` |
| `label({x,y,dx,dy,teks,warna,ukuran,font})` → `L.atur(t,muncul,hilang[,x,y])` | label penunjuk |
| `grainOn(opacity)` | butiran film (pola dari `rng(nomor frame)`) |

```js
const lerp=(a,b,k)=>a+(b-a)*k, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a));                     // 0→1 linear di [a,b]
const sstep=(a,b,t)=>{const k=seg(t,a,b);return k*k*(3-2*k);};
const E={in:k=>k*k*k, out:k=>1-(1-k)**3, io:k=>k<.5?4*k*k*k:1-((-2*k+2)**3)/2,
  s:k=>k*k*k*(k*(k*6-15)+10), back:k=>{const c=1.70158;return 1+(c+1)*((k-1)**3)+c*((k-1)**2);}};
const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n);};
const rng=s=>()=>((s=(s*1664525+1013904223)>>>0)/4294967296);
const nz=(t,b=0)=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return lerp(hash(i+b*57)*2-1,hash(i+1+b*57)*2-1,u);};
```

**Pola waktu:** hitung semua dari `t` di `frame(t)`:
```js
const k = E.io(seg(t, 3.0, 4.2));          // 0→1 antara detik 3 dan 4,2, halus
const y = lerp(80, 0, k);
```
Ambil detik dari kata: `const T = w => (KATA||[]).find(k => k.w.toLowerCase().startsWith(w))?.t0 ?? 0;`
lalu `seg(t, T('mesin') - .2, T('mesin') + .5)`.

**Canvas 2D:** satu kanvas akhir digambar ulang tiap frame. Tekstur berat (kertas, noise, batu)
dibuat **sekali** ke canvas lain lalu ditempel (`drawImage`); jangan membuat ribuan titik acak tiap
frame. Partikel: daftar dibuat sekali dengan `rng`, posisi dihitung analitis dari `t`
(`y = (y0 + t*v) % H`).

**three.js r128:**
- Muat dari `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js`.
- `new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:true})` — **preserveDrawingBuffer
  wajib**, tanpa itu potret/render hitam. Hasil renderer di-`drawImage` ke kanvas akhir.
- `REN.outputEncoding = THREE.sRGBEncoding; REN.toneMapping = THREE.ACESFilmicToneMapping;` warna hex
  lewat `new THREE.Color(hex).convertSRGBToLinear()`.
- Render di dalam `frame(t)` (`REN.render(scene, cam)`), bukan di loop sendiri.
- Elemen berulang (batu, jendela, pohon, baut) → `InstancedMesh`.
- Label ke titik 3D: `v.set(x,y,z).project(cam)` → layar `((v.x+1)/2*W, (1-v.y)/2*H)` →
  `L.atur(t, a, b, sx, sy)`.
- Jebakan r128: `PMREMGenerator.fromScene` bisa hitam (pakai hemisfer + environment sederhana) ·
  air/kaca yang terlihat dua sisi → `side: THREE.DoubleSide` · benda terbelah → `clippingPlanes` +
  `REN.localClippingEnabled = true` · render target pasca-proses → `HalfFloatType` · `pow()` basis
  negatif di shader → NaN/garis putih, `max(x,0.)` dulu · lapisan penampang berdempet berkedip → celah
  ±0,01.
- Kinerja: satu frame idealnya < 1 dtk saat render; bayangan 2048 cukup; jangan ratusan lampu.

**Jebakan JavaScript yang sudah terjadi:**
- Komentar `//` di tengah ekspresi atau objek satu baris menelan sisa baris (`const y = a + b //
  goyang + nz(t)` → `nz(t)` hilang; di objek → NaN, layar hitam tanpa error). Komentar di baris
  sendiri atau `/* … */`; cek dengan `node --check` di workspace.
- Nama yang sama dengan perkakas (`label`, `seg`, `E`, `W`, `H`, `AMAN`) menimpa perkakas. Pakai nama
  lain.
- Waktu tersebar di banyak tempat → sulit diperpanjang. Kumpulkan di `const WAKTU = {...}`.

**Gambar dari user** (logo, foto produk, gambar AI buatan user): user mengunggah ke chat → salin ke
folder kerja sebagai `assets/gambar/<nama>.png` → ikut diterbitkan dengan `publish_files`. Muat lewat
`SCENE.muat`:
```js
const IMG = {}; const muatGambar = (k, src) => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = r; i.src = src; });
const SCENE = { muat: () => Promise.all([muatGambar('produk', 'assets/gambar/produk.png')]), /* … */ };
```
Foto berlatar → minta PNG transparan bila perlu memotong, atau beri bingkai/kartu yang cocok dengan
gaya. Gambar AI diperlakukan sama: digerakkan dengan paralaks, zoom, lapisan cahaya.

**Cek sendiri:** render frame di workspace (Playwright, `__frame(t)` + `toDataURL`) untuk detik yang
berubah dan buka gambarnya; nol error JS sebelum lanjut. Render lambat (> 2 dtk/frame) → kurangi
bayangan, partikel, atau ukuran tekstur.

**Susunan file & cek sendiri (teruji):** tulis `index.html` + `vo.js` / `efek.js` / `musik.js`
(base64 audio, dimuat `<script src>` relatif) di folder kerja, terbitkan dengan `publish_files`
(mode patch, hanya file yang berubah). Kode dipecah per bagian (inti, adegan, muxer, render,
pemutar) lalu dirakit dengan skrip kecil. Workspace punya **Chrome headless + Playwright +
ffmpeg/ffprobe**: potret frame mana pun lewat `__frame(t)` + `toDataURL`, tes audio terbaca,
dan tes **Render 8 dtk** lalu periksa hasilnya dengan ffprobe — sebelum menyerahkan ke user.

**Aturan emas mesin:** `SCENE.frame(t)` menggambar seluruh frame hanya dari `t`. Setiap posisi,
warna, kamera, partikel dihitung dari `t`. Di dalam `frame(t)` dilarang: `Date`,
`performance.now`, `requestAnimationFrame`, `setTimeout`, `Math.random()` tanpa benih (pakai
`rng(seed)`); GSAP dipakai lewat timeline yang di-`seek(t)`, bukan diputar sendiri. Hanya
**pemutar** yang boleh memakai `requestAnimationFrame`, sekadar untuk membaca `t` dari jam audio
lalu memanggil `frame(t)`. Pakai `performance.now()` sebagai jam pemutar (audio dimulai
serempak lewat Web Audio) — `AudioContext.currentTime` bergerak patah-patah di HP dan membuat
animasi tersendat. Kalau dilanggar, rekaman berbeda dari pratinjau
atau patah-patah.

**Semua yang tampil di video harus digambar ke kanvas** (termasuk teks & subtitle), karena tombol
Rekam hanya merekam kanvas. Elemen DOM hanya untuk tombol pemutar. Untuk `promo-produk`, bagian
"DOM" digambar ulang ke kanvas, atau rekam pakai perekam layar HP.

## 6. Sebelum menyerahkan ke user

- [ ] Sesuai `gaya.md` (palet, font, kamera, tekstur) — cek di Lembar, bukan di kepala
- [ ] Hook bergerak sejak frame pertama; tidak ada adegan yang terasa slide
- [ ] Teks & subtitle di zona aman, terbaca, ejaan benar, tidak menabrak objek penting
- [ ] Suara: subtitle pas dengan ucapan; efek suara di jeda, tidak menutupi kata
- [ ] Tidak ada kotak error merah di pratinjau
- [ ] Render 8 dtk dites sendiri (ffprobe: durasi, fps, codec H.264 + audio) dan ditonton user sebelum Render penuh
- [ ] Laporan ke user: cara menyimpan file hasil rekaman, durasi, dan 1–2 hal yang mungkin ingin ia revisi

## 7. Kalau user bertanya "kenapa hasilnya nggak sama persis dengan video contoh Motion Format?"

Jawab jujur dan singkat: video contoh adalah hasil beberapa putaran revisi; resep memberi rasa
gayanya, detail datang dari revisi. Tawarkan revisi yang paling berdampak dari bagian
"Revisi cepat" di resep gayanya.

## 8. Suara ElevenLabs — voiceover per adegan, efek suara, subtitle

Tujuannya: user cukup ngobrol, lalu suara dibuat, disinkronkan dengan gambar dan subtitle, dan ikut
masuk ke video.

**0. Urutan.** Suara dibuat **setelah** gambar uji adegan 1 dan naskah disetujui, supaya kredit tidak
terbuang bila gaya diganti. Setelah suara ada, panjang tiap adegan mengikuti panjang klipnya.

**1. Cek konektor.** ElevenLabs dipasang sebagai konektor di aplikasi Claude (Kustomisasi → Konektor →
ElevenLabs → login); tidak perlu API key. Pilih tool dari fungsinya (daftar suara, buat suara, buat
efek, transkripsi), karena nama tool bisa berubah.
- Belum tersambung → satu kalimat: "Konektor ElevenLabs belum tersambung. Buka Kustomisasi →
  Konektor, pilih ElevenLabs, login, lalu mulai chat baru." Sambil menunggu, lanjutkan naskah. Atau
  user membuat suara sendiri di aplikasi/web ElevenLabs (Langkah 5).
- Tidak mau ElevenLabs → video tanpa VO (teks layar membawa cerita), atau user merekam suaranya
  sendiri dan mengunggah `vo-01.mp3` … ke chat, lalu lanjut ke poin 6.

**2. Naskah.** Satu baris = satu adegan = satu klip suara.
```markdown
# Naskah: <judul>
Suara: <nama> (<id>) · model <model> · bahasa Indonesia
| # | Adegan (yang terlihat) | Kalimat VO | ±detik |
|---|---|---|---|
| 1 | kamera turun ke mesin cuci, dinding terbelah | Pernah kepikiran, gimana mesin cuci memeras baju? | 3 |
```
Kalimat lisan, pendek; angka ditulis seperti diucapkan ("dua ribu", "lima koma lima"). Bahasa
Indonesia ±2,6 kata/dtk — hitung durasi sebelum generate. Kredit ≈ jumlah karakter (biasanya 0,7–1
kredit per karakter; cek di akun) — sebutkan ke user sebelum generate. Tag nada model v4 ditulis dalam
bahasa Inggris (`[curious]`, `[awe]`, `[whispers]`), maksimal satu per kalimat.

**3. Pilih suara (sekali, lalu konsisten).** Ambil daftar suara, saring yang berbahasa Indonesia/
multibahasa, tawarkan 2–3 pilihan beralasan (hangat/ceria/berwibawa, perempuan/laki-laki) + satu
rekomendasi. Pakai model terbaru (keluarga v4 bila ada). Catat nama + id + model di kepala naskah.
Seri = suara sama.

**4. Hemat kredit.**
1. Adegan 1 dulu sebagai tes; user mendengar, baru sisanya.
2. Jangan menaikkan jumlah variasi; satu klip yang dipakai per kalimat.
3. Jangan memanggil generate lagi untuk "mencoba ulang" atau mengecek hasil — itu memulai dan menagih
   generasi baru. Hasil yang masih diproses ditunggu, tidak di-polling.
4. Revisi naskah → generate ulang klip yang berubah saja.
5. Jeda diatur lewat `at` di `SCENE.audio`, bukan generate ulang.

**5. Berkas.** Nama baku: `vo-01.mp3`, `vo-02.mp3`, …, `sfx-<nama>.mp3`, `musik.mp3`. Semua klip satu
video di **satu flow** (buat flow dulu, pakai `flow_id`-nya untuk semua generate). Di versi chat,
jaringan workspace mati: URL hasil ElevenLabs tidak bisa diunduh ke workspace. Minta user mengunduh
tiap hasil dari tampilan ElevenLabs lalu mengunggahnya ke chat dengan nama yang kamu sebutkan persis;
tunggu sampai berkasnya ada, lalu cek di workspace (`file vo-01.mp3` → "Audio file").

**6. Menyusun waktu.** Durasi klip menentukan timeline:
```
mulai_1 = 0.4
mulai_(n+1) = mulai_n + durasi_n + 0.35     (0,3–0,8 dtk; lebih lama saat ganti babak)
dur = mulai_terakhir + durasi_terakhir + 1.5
```
Ukur durasi di workspace: `ffprobe -v error -show_entries format=duration -of csv=p=0 vo-01.mp3`.
Isi `SCENE.audio` — **`teks` wajib** (dipakai subtitle):
```js
audio: {
  vo:  [{src: 'assets/audio/vo-01.mp3', at: 0.4, teks: 'Pernah kepikiran, gimana mesin cuci memeras baju?'},
        {src: 'assets/audio/vo-02.mp3', at: 3.6, teks: '...'}],
  sfx: [{src: 'assets/audio/sfx-whoosh.mp3', at: 3.3, vol: .4}],
  music: {src: 'assets/audio/musik.mp3', vol: .12}   /* atau null */
}
```
Lalu isi `KATA` (cara di Langkah 5) dan turunkan waktu adegan dari kata kunci (`T('mesin')`, bagian 5).
Bila subtitle mendahului/terlambat di satu tempat, koreksi angka di `KATA` langsung.

**7. Efek suara & musik.**
- **Satu bunyi per momen, dan jarang:** 3–7 efek per video 30–45 dtk (benda besar muncul, transisi
  besar, angka kunci, penutup). Bukan di setiap gerak; tidak ada efek beruntun cepat.
- **Di jeda suara**, bukan menimpa kata. Cari jeda: `ffmpeg -i vo-02.mp3 -af
  silencedetect=n=-35dB:d=0.25 -f null -` (detik file + `at` klip = detik layar).
- Prompt efek bahasa Inggris, pendek + durasi: "soft airy whoosh, 0.6 seconds", "deep mechanical
  clunk, 0.5 seconds", "gentle bright chime, 1 second".
- Volume bawaan: VO 1 · efek .3–.5 · musik .10–.15 (kecuali resep gaya atau cadangan piano di Langkah 5
  menyebut lain). Satu efek boleh dipakai berkali-kali.
- Musik hanya bila user mau atau gaya memintanya; tenang di bawah suara. Konektor terbatas tidak bisa
  membuat musik (lihat Langkah 5).

**8. Render & cek.** Render 8 dtk → user mendengar: suara pas dengan gambar? efek tidak menutup kata?
→ Render penuh. Target loudness ±−15 LUFS (standar Reels/YouTube); bila klip terlalu pelan/keras,
normalkan di workspace (`ffmpeg … -af loudnorm`) sebelum dimasukkan.

**9. Checklist suara**
- [ ] Gambar uji & naskah disetujui sebelum generate
- [ ] Perkiraan kredit disebut; adegan 1 dites dulu; tidak ada generate ulang untuk mengecek
- [ ] Suara/id/model tercatat di kepala naskah
- [ ] Berkas bernama baku, durasi diukur
- [ ] `SCENE.audio.vo` punya `teks`; `KATA` terisi; subtitle pas
- [ ] Efek jarang, di jeda, tidak menutupi kata

## 9. Revisi 1 kalimat

User merevisi dengan kalimat pendek: "logonya lebih besar", "adegan 3 kelamaan", "suaranya kurang
semangat", "gayanya ganti jadi 3D".

**Urutan setiap revisi**
1. **Catat versi dulu**, selalu: satu baris riwayat di chat ("v3 — sebelum: <kalimat revisi user>").
2. Terjemahkan kalimat user jadi perubahan konkret: adegan mana, benda apa, angka berapa. Ambigu →
   pilih tafsiran paling masuk akal dan sebutkan ("aku besarkan logo di adegan 1 dan penutup, sekitar
   30%").
3. Ubah **hanya yang diminta**. Suara, waktu, dan adegan lain tidak disentuh kecuali diminta.
4. Potret detik yang berubah (workspace, atau minta screenshot Lembar) → periksa → perbaiki bila perlu.
5. Terbitkan versi baru, laporkan 1–2 kalimat, tanya apakah sudah pas.

"Balikin yang tadi" / "yang sebelumnya lebih bagus" → terbitkan ulang isi versi sebelum revisi terakhir
(atau versi bernomor dari riwayat).

| User bilang | Lakukan |
|---|---|
| "kurang sinematik / kurang wah" | tambah gerak kamera, cahaya terarah + bayangan, kabut/partikel, lapisan depan; bukan menambah teks |
| "masih polos / kurang detail" | putaran "detail lagi" (daftar di resep gayanya): tekstur bahan, baut/sambungan/jahitan, variasi warna, bayangan kontak, benda kecil di sekitar. Detail **≥ 20 px di layar** dan ada di bagian yang masih terlihat di akhir adegan. Partikel putih kecil di langit biru terbaca salju — beri warna/bentuk lain |
| "teks kurang gede / kurang nendang" | besarkan 25–40 % (judul/hook dulu), tebal 900, kontur/bayangan tebal, hentakan per kata (skala 1,15→1 + kamera sentak kecil), kata kunci di blok warna aksen; cek ulang zona aman & sisi label |
| "terlalu ramai" | kurangi teks dulu, lalu partikel; beri rentang tenang; besarkan subjek |
| "objeknya terpotong / kekecilan" (9:16) | atur ulang komposisi tegak: kamera lebih jauh atau sudut lebih rendah, subjek mengisi 50–70 % tinggi |
| "adegan N kelamaan / kecepetan" | ubah durasi adegan itu saja; bila ada VO, geser jeda (`at`), bukan memotong suara |
| "ganti teks/judul/warna" | ganti di adegan terkait; warna → perbarui `gaya.md` juga |
| "tambah caption/subtitle" | `SCENE.sub` + `KATA` (bagian 8 poin 6) |
| "ganti suara / kurang semangat" | generate ulang dengan suara/tag nada baru (sebut kredit dulu) → ukur durasi baru → geser `at` & waktu adegan → `KATA` ulang |
| "ganti gaya jadi X" | gambar & gaya berubah, suara & waktu tetap: ganti `gaya.md`, bangun ulang visual di waktu yang sama (0 kredit suara) |
| "pakai warna brand-ku" | ambil hex dari logo/situs user; ganti utama & aksen, pertahankan kontras |
| "jadikan 9:16 / 16:9" | artifact baru (salinan), ubah ukuran kanvas, **tata ulang** komposisi tiap adegan; jangan sekadar memotong |
| "tambah efek suara" | satu bunyi di momen yang disebut, di jeda VO |
| "jadikan seri" | salin `gaya.md`, pembuka, penutup, posisi subtitle, suara ke proyek baru; ganti isi saja |

**Prinsip:** revisi visual tidak boleh memakan kredit suara · revisi besar (ganti gaya, ganti rasio) →
tunjukkan gambar uji adegan 1 dulu sebelum mengerjakan semua adegan · revisi yang bertentangan dengan
keterbacaan (teks terlalu kecil, di luar zona aman) → kerjakan sedekat mungkin, sebutkan satu kalimat
alasannya.

## 10. Racik gaya sendiri

Dipakai saat user meminta gaya yang tidak ada di daftar, memberi gambar/video contoh, atau ingin gaya
khas brand-nya. Hasil akhirnya selalu satu `gaya.md` yang konkret.

**Tujuh hal yang membentuk gaya** — isi semuanya; gaya terasa "nanggung" hampir selalu karena beberapa
hal dibiarkan default.

| # | Hal | Contoh konkret (bukan kata sifat kosong) |
|---|---|---|
| 1 | Kamera | ortografik dari pojok 45°/30° · perspektif rendah dari bawah · datar dari depan seperti panggung |
| 2 | Cahaya | matahari rendah dari kiri, hangat, bayangan panjang · cahaya dari dalam benda · lampu sorot tunggal |
| 3 | Palet | 1 utama + 1 latar + 1 aksen + netral, dalam hex, dengan asal-usulnya (brand / suasana topik) |
| 4 | Bahan & tekstur | logam tergores, kertas berserat, cat air meleber, arsir ukiran, plastik mengilap |
| 5 | Tipografi | font display + pendamping dari Google Fonts, ukuran px, perlakuan (bayangan, huruf besar) |
| 6 | Subtitle & label | per kata polos dekat objek · pil gelap di bawah · balon kata dari tokoh |
| 7 | Tanda tangan gerak | satu gerak khas yang diulang: belah bidang lurus · zoom bertingkat · kertas terlipat · garis menggambar |

Tambahkan **latar** (dunia yang mengelilingi subjek) dan **suara** (nada VO, musik ya/tidak, jenis efek).

**Dari gambar/video contoh:** tiru **rasa gayanya** (sudut kamera, cahaya, bahan, palet umum, ritme
potongan, cara teks muncul); topik, komposisi, dan teks tetap milik user. Jangan menyalin logo,
karakter, wajah tokoh nyata, atau aset berhak cipta. Tulis 7 hal dari contoh itu, tunjukkan sebagai
`gaya.md`, lalu buat gambar uji adegan 1 — cara tercepat memastikan rasanya sudah kena.

**Dari brand user:** warna utama & aksen dari logo/situs/kemasan (sebut hex dan sumbernya; ekstraksi
warna logo ada di resep `promo-produk`). Brand punya font → cari padanannya di Google Fonts.
Kepribadian → arah: premium tenang (ruang lega, gerak pelan, serif) · berani anak muda (warna jenuh,
potongan cepat, huruf raksasa) · hangat lokal (tekstur, foto, warna tanah).

**Pilih dasar:** dunia dilukis/ilustrasi/teks → kerangka canvas 2D · benda/ruang 3D, bangunan, mesin →
kerangka three.js · mirip salah satu gaya bawaan → mulai dari resep gaya itu lalu ubah hal yang perlu.

**Contoh `gaya.md`:**
```markdown
# Gaya: Diorama Kaca Pagi (racikan)
- Kamera: perspektif 35°, sedikit dari atas, dorong masuk pelan terus-menerus
- Cahaya: matahari pagi dari kanan belakang, rim light kuning, kabut tipis di lantai
- Palet: hijau daun #3E8E5A (utama, dari logo) · krem kabut #F3EBDD (latar) · jingga #FF8A3D (aksen) · arang #22262B
- Bahan: kaca bening tebal dengan pantulan, kayu berserat, tanaman berdaun lebar
- Tipografi: Fraunces 600 (judul 110 px) + Inter Tight 600 (subtitle 62 px), bayangan lembut
- Subtitle: per kata, polos, ±68% tinggi, kata kunci jingga
- Tanda tangan gerak: kamera menembus dinding kaca ke ruang berikutnya
- Suara: VO hangat perempuan, musik akustik pelan .12, efek: dentingan kaca halus
- Beda dari video sebelumnya: latar terang pagi (sebelumnya malam), font serif
```

**Uji & simpan:** gaya racikan yang berhasil (user senang) → sarankan user menyimpan teks `gaya.md`
itu. Video berikutnya cukup tempel isinya atau bilang "pakai gaya.md dari proyek <nama>".