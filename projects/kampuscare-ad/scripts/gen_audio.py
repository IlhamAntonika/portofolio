import asyncio
import wave

import numpy as np
import edge_tts

VOICE = "id-ID-GadisNeural"
LINES = [
    ("vo1.mp3", "Kelas udah penuh, tapi kamu masih muter-muter nyari ruangan kosong?", "+18%"),
    ("vo2.mp3", "AC mati, kursi patah, ruangan berantakan. Mau lapor, tapi bingung harus ke siapa.", "+18%"),
    ("vo3.mp3", "Tenang, sekarang ada KampusCare! Solusi cerdas buat kampus kamu.", "+20%"),
    (
        "vo4.mp3",
        "Buka aplikasinya, dan cek status ruangan secara real-time. Lab Komputer satu kosong, "
        "Ruang dua ratus empat sedang dipakai, Ruang seratus dua dalam perbaikan. Tinggal lihat, langsung tahu.",
        "+18%",
    ),
    (
        "vo5.mp3",
        "Ada fasilitas rusak? Tinggal tap tombol lapor. Pilih kategorinya, ambil foto, "
        "lokasi terisi otomatis, lalu kirim. Cukup satu tap, laporanmu langsung diteruskan.",
        "+18%",
    ),
    (
        "vo6.mp3",
        "Dengan KampusCare, kamu hemat waktu, kampus jadi lebih nyaman, dan laporan transparan. "
        "Cek ruangan, lapor fasilitas. Satu aplikasi. Yuk, unduh KampusCare sekarang!",
        "+20%",
    ),
]


async def gen_vo():
    for name, text, rate in LINES:
        communicate = edge_tts.Communicate(text, VOICE, rate=rate)
        await communicate.save("public/audio/" + name)
        print("saved", name)


def gen_music():
    sr = 44100
    dur = 75.0
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    sig = np.zeros_like(t)

    beat = 60.0 / 100.0  # 100 BPM

    # chord pad: Am - F - C - G, each held 4 beats
    chords = [
        [220.00, 261.63, 329.63],
        [174.61, 220.00, 261.63],
        [261.63, 329.63, 392.00],
        [196.00, 246.94, 293.66],
    ]
    seg = beat * 4
    i = 0
    start = 0.0
    while start < dur:
        chord = chords[i % len(chords)]
        mask = (t >= start) & (t < start + seg)
        tt = t[mask] - start
        env = np.clip(np.minimum(tt / 0.25, (seg - tt) / 0.4), 0, 1)
        for f in chord:
            sig[mask] += np.sin(2 * np.pi * f * tt) * 0.10
            sig[mask] += np.sin(2 * np.pi * f * 2 * tt) * 0.025
            sig[mask] += np.sin(2 * np.pi * f * 0.5 * tt) * 0.03
        sig[mask] *= env
        i += 1
        start += seg

    # arpeggio sparkle (eighth notes)
    notes = [523.25, 659.25, 783.99, 659.25, 880.00, 783.99, 659.25, 587.33]
    nd = beat / 2
    for k in range(int(dur / nd)):
        f = notes[k % len(notes)]
        n = int(sr * 0.22)
        tt = np.arange(n) / sr
        env = np.exp(-tt * 9) * 0.045
        idx0 = int(k * nd * sr)
        end = min(idx0 + n, len(t))
        sig[idx0:end] += np.sin(2 * np.pi * f * tt[: end - idx0]) * env[: end - idx0]

    # kick on every beat
    for k in range(int(dur / beat)):
        n = int(sr * 0.18)
        tt = np.arange(n) / sr
        phase = 2 * np.pi * (120 * (1 - np.exp(-tt * 22)) / 22 + 48 * tt)
        env = np.exp(-tt * 11)
        idx0 = int(k * beat * sr)
        end = min(idx0 + n, len(t))
        sig[idx0:end] += np.sin(phase[: end - idx0]) * env[: end - idx0] * 0.22

    # hat on offbeats
    rng = np.random.default_rng(0)
    for k in range(int(dur / beat)):
        n = int(sr * 0.05)
        tt = np.arange(n) / sr
        env = np.exp(-tt * 60)
        noise = rng.standard_normal(n)
        idx0 = int((k * beat + beat / 2) * sr)
        end = min(idx0 + n, len(t))
        sig[idx0:end] += noise[: end - idx0] * env[: end - idx0] * 0.05

    sig = sig / (np.max(np.abs(sig)) + 1e-9) * 0.5

    fade = int(sr * 0.6)
    sig[:fade] *= np.linspace(0, 1, fade)
    sig[-fade:] *= np.linspace(1, 0, fade)

    pcm = (sig * 32767).astype(np.int16)
    with wave.open("public/audio/music.wav", "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    print("music done", dur, "s")


if __name__ == "__main__":
    gen_music()
    asyncio.run(gen_vo())
