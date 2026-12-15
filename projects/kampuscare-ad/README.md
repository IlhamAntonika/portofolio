# KampusCare — Iklan Video 75 Detik

Video iklan bergerak untuk **KampusCare**, aplikasi pelaporan fasilitas kampus dan pemantauan status ruang kelas secara real-time. Video dibuat sepenuhnya dengan kode (programmatic video) memakai **Remotion (React + TypeScript)**, lengkap dengan animasi, narasi Bahasa Indonesia bersuara perempuan, dan musik latar.

- **Durasi:** 75 detik (2250 frame @ 30fps)
- **Rasio:** 9:16 vertikal, 1080×1920 (cocok untuk Reels/TikTok/Shorts)
- **Narasi:** `edge-tts`, suara `id-ID-GadisNeural` (perempuan)
- **Musik:** dibuat programatik dengan NumPy (lo-fi upbeat, 100 BPM)

## Alur cerita (problem → solution)

| # | Adegan | Durasi | Isi |
|---|--------|--------|-----|
| 1 | Hook | 8 dtk | "Kelas penuh? Masih muter cari ruangan?" |
| 2 | Problem | 9 dtk | AC mati, kursi patah, lampu rusak, kran bocor; lapor ribet |
| 3 | Kenalan | 7 dtk | Perkenalan KampusCare + dua solusi utama |
| 4 | Demo status ruang | 14 dtk | Cek status ruangan real-time, kartu berubah otomatis |
| 5 | Demo lapor 1 tap | 15 dtk | Alur lapor: tap → pilih kategori → foto + lokasi → kirim |
| 6 | Benefit + CTA | 22 dtk | Tiga benefit, lalu ajakan mengunduh aplikasi |

## Struktur

```
kampuscare-ad/
├─ src/
│  ├─ Root.tsx            # Registrasi composition (75 dtk, 1080×1920)
│  ├─ Video.tsx           # Timeline 6 adegan + audio
│  ├─ theme.ts            # Palet warna brand
│  ├─ components/         # Caption, PhoneMockup, Logo, StatusScreen, dll.
│  └─ scenes/             # Hook, Problem, Intro, StatusDemo, ReportDemo, Outro
├─ scripts/
│  ├─ gen_audio.py        # Buat VO (edge-tts) + musik (NumPy)
│  └─ trim_vo.py          # Potong senyap VO, sesuaikan ke durasi adegan
├─ public/                # Aset statis (ikon aplikasi)
├─ package.json
└─ remotion.config.ts
```

## Menjalankan

```bash
npm install
python scripts/gen_audio.py    # butuh paket: edge-tts, numpy
python scripts/trim_vo.py
npm run studio                 # pratinjau interaktif
npm run render                 # render keluar/kampuscare-ad-75s-9x16.mp4
```

Hasil video versi final juga tersedia di `assets/kampuscare-ad-75s.mp4` pada situs portofolio ini.
