import os
import subprocess
import wave

import numpy as np

FFMPEG = os.path.join(
    "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe"
)
AUDIO = os.path.join("public", "audio")

# target max duration (seconds) per voiceover, matched to scene length with margin
TARGETS = {"vo1": 7.5, "vo2": 8.5, "vo3": 6.5, "vo4": 13.5, "vo5": 14.5, "vo6": 20.0}
SRC = {
    "vo1": "vo1.mp3",
    "vo2": "vo2.mp3",
    "vo3": "vo3.mp3",
    "vo4": "vo4.mp3",
    "vo5": "vo5.mp3",
    "vo6": "vo6.mp3",
}


def run(args):
    return subprocess.run(
        [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", *args],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def read_wav(path):
    with wave.open(path, "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        ch = w.getnchannels()
        raw = w.readframes(n)
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch > 1:
        data = data.reshape(-1, ch).mean(axis=1)
    return data, sr


def write_wav(path, samples, sr):
    pcm = np.clip(samples, -1, 1)
    pcm = (pcm * 32767).astype(np.int16)
    with wave.open(path, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())


def resample(samples, factor):
    n = int(len(samples) / factor)
    x_old = np.linspace(0, 1, len(samples), endpoint=False)
    x_new = np.linspace(0, 1, n, endpoint=False)
    return np.interp(x_new, x_old, samples).astype(np.float32)


for name, src in SRC.items():
    mp3 = os.path.join(AUDIO, src)
    decoded = os.path.join(AUDIO, name + ".dec.wav")
    run(["-i", mp3, decoded])
    data, sr = read_wav(decoded)
    os.remove(decoded)

    thresh = 0.015
    idx = np.where(np.abs(data) > thresh)[0]
    if len(idx) > 0:
        pad = int(0.03 * sr)
        start = max(0, idx[0] - pad)
        end = min(len(data), idx[-1] + pad)
        data = data[start:end]

    dur = len(data) / sr
    target = TARGETS[name]
    final = os.path.join(AUDIO, name + ".wav")

    if dur > target:
        factor = dur / target
        data = resample(data, factor)
        print(f"{name}: {dur:.2f}s -> {len(data)/sr:.2f}s (speed x{factor:.2f})")
    else:
        print(f"{name}: {dur:.2f}s (fits <= {target}s)")

    write_wav(final, data, sr)