# Hermes Agent — Creative Remotion Director v1.21.0

## Creative brief
- Big idea: Hermes mengubah model AI dari mesin jawaban menjadi agen yang memakai tools, memori, dan skills untuk menyelesaikan tugas.
- Metafora: ruang kendali digital yang berubah dari satu gelembung chat menjadi sistem kerja aktif.
- Mood: premium cinematic tech explainer; grid halus, node bercahaya, ruang gelap, cyan/violet/blue.
- Anti-referensi: slideshow kartu statis, efek glitch acak, zoom berlebihan.
- Audiens: pengguna teknologi dan kreator digital Indonesia.
- Motif evolutif: gelembung chat → node tools → jaringan memori → alur kerja terverifikasi.
- Data pengikat: Hermes Agent v1.0.0 stable (8 Dec 2026), patch 1.0.4 (14 Dec 2026); konteks Indonesia: perusahaan bergerak dari eksperimen AI ke penerapan bernilai bisnis (Medcom/AWS, 13 Dec 2026).

## Konsep
1. Dari Chat ke Action — terpilih; paling mudah dipahami dalam durasi singkat.
2. Di Balik Otak Hermes — lapisan arsitektur tools, memori, skills.
3. Asisten yang Terus Belajar — fokus pada memori dan prosedur.
  
## Beat sheet (40 detik)
| Beat | Detik | Tujuan emosional | Visual surprise | Perubahan tempo | Sound cue | Alasan |
|---|---:|---|---|---|---|---|
| Pembuka interaktif | 0–5 | Rasa ingin tahu | Chat bubble pecah jadi control room | Sedang → cepat | soft impact | Menetapkan pertanyaan |
| Hook | 5–10 | Kontras | Split chatbot vs agent | Cepat | whoosh | Menjelaskan perbedaan |
| Setup | 10–17 | Kejelasan | Empat tools membentuk lintasan | Cepat | UI ticks | Bukti tindakan |
| Turn | 17–24 | Penemuan | Memory bercabang ke skills/subagents | Sedang | data pulse | Pembeda agent |
| Payoff | 24–33 | Pemahaman + kehati-hatian | Workflow disatukan dan diperiksa | Sedang | riser/impact | Manfaat dan batas |
| CTA | 33–40 | Aksi | Motif node membentuk H | Turun terkontrol | final hit | Penutup |

## Scene sheets
### 1. Pembuka (0–5s)
- VO: Halo, para penjelajah teknologi, pernah ingin AI menuntaskan pekerjaan sehari-hari? Ikuti sampai akhir, lalu follow untuk mengenal agen AI lebih jauh.
- Isi: sapaan niche teknologi dan pertanyaan pemantik.
- Visual: gelembung chat, cincin digital, panel control room; cyan #55E6D2, white #F4F7FB.
- SFX: soft impact 0.2s dan whoosh transisi 0.3s.
- Motion: bubble masuk dengan spring; cincin berputar pelan; panel turun 350ms.
- Background: radial navy #07111F ke #040912 dengan grid tipis.
- On-screen: “AI yang benar-benar bekerja?”; judul besar, subjudul kecil; area tengah atas.

### 2. Hook (5–10s)
- VO: Chatbot biasanya menjawab, tetapi siapa yang benar-benar menjalankan tugas untukmu? Hermes menghubungkan model bahasa dengan alat untuk bertindak langsung.
- Isi: chatbot menjawab; agent memakai tools untuk bertindak.
- Visual: split panel chatbot muted vs Hermes cyan; ikon chat dan workflow.
- SFX: UI click 0.15s, whoosh 0.25s.
- Motion: panel kiri masuk dari kiri, kanan naik dari bawah; tidak serentak.
- Background: grid navy, garis cyan.
- On-screen: “CHAT → ACTION”; dua label perbandingan.

### 3. Tools (10–17s)
- VO: Ia dapat mencari web, memakai browser, mengolah berkas, dan menjalankan perintah. Kamu bisa mengaksesnya lewat terminal atau aplikasi pesan sehari-hari.
- Isi: web search, browser automation, file tools, terminal, messaging gateway.
- Visual: empat kartu web/browser/files/terminal, ikon Lucide via Iconify.
- SFX: 3 UI ticks 0.15s, whoosh 0.25s.
- Motion: kartu cascade dengan stagger 60–90ms, urut sesuai narasi.
- Background: navy radial + orbit line.
- On-screen: “WEB / BROWSER / FILES / TERMINAL”.

### 4. Learning loop (17–24s)
- VO: Memori menyimpan konteks lintas sesi, sementara skills merapikan prosedur berulang. Jadwal otomatis dan subagen membantu memecah pekerjaan menjadi beberapa langkah.
- Isi: persistent memory, reusable skills, cron scheduling, subagent delegation.
- Visual: node brain/memory terhubung ke skills, subagents, schedule.
- SFX: data pulse, soft riser.
- Motion: top node appears first, three branches follow anchor words; camera pans down.
- Background: layered radial navy.
- On-screen: “MEMORY + SKILLS + SUBAGENTS”.

### 5. Payoff (24–33s)
- VO: Artinya, Hermes bukan sekadar chatbot, melainkan sistem kerja yang dapat dikembangkan. Tetap periksa izin, keamanan, biaya model, dan hasil setiap tugas.
- Isi: workflow, but human oversight remains necessary.
- Visual: PLAN → USE TOOLS → CHECK RESULT; shield verification accent.
- SFX: impact 0.25s, confirmation click.
- Motion: sequential horizontal panels, each triggered by VO phrase.
- Background: dark navy with cyan lines and amber caution accent.
- On-screen: “AUTOMATION, WITH CONTROL”.

### 6. CTA (33–40s)
- VO: Proyek ini open-source, tetapi penggunaan model dan hosting belum tentu gratis. Tulis pengalamanmu di komentar dan ikuti untuk panduan berikutnya.
- Isi: open source does not mean all providers/hosting are free; ask for comments and follow.
- Visual: evolving network closes into H monogram.
- SFX: final hit 0.3s.
- Motion: orbit rings contract, monogram scales in, CTA settles.
- Background: minimal radial navy.
- On-screen: “HERMES AGENT” / “Open-source ≠ semua layanan gratis”.

## Motion grammar
1. Radial reveal and controlled orbit.
2. Split-screen lateral entrance.
3. Cascading tool cards with voice-led stagger.
4. Branching network reveal.
5. Sequential horizontal workflow.
6. Concentric closure into monogram.
All motion is frame-driven using useCurrentFrame/interpolate/spring. No CSS animation, setTimeout, or unseeded randomness.

## VO
Voice: id-ID-ArdiNeural, male Indonesian, rate +10%. Instrumental bed is a restrained procedural ambient pad generated offline. Subtitles centered and timed per scene.
