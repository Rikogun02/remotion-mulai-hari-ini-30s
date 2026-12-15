from pathlib import Path
import subprocess, sys, math, wave, struct

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "public" / "audio"
AUDIO.mkdir(parents=True, exist_ok=True)
SCRIPT = (
"Halo, para penjelajah teknologi, pernah ingin AI menuntaskan pekerjaan sehari-hari? "
"Ikuti sampai akhir, lalu follow untuk mengenal agen AI lebih jauh. "
"Chatbot biasanya menjawab, tetapi siapa yang benar-benar menjalankan tugas untukmu? "
"Hermes menghubungkan model bahasa dengan alat untuk bertindak langsung. "
"Ia dapat mencari web, memakai browser, mengolah berkas, dan menjalankan perintah. "
"Kamu bisa mengaksesnya lewat terminal atau aplikasi pesan sehari-hari. "
"Memori menyimpan konteks lintas sesi, sementara skills merapikan prosedur berulang. "
"Jadwal otomatis dan subagen membantu memecah pekerjaan menjadi beberapa langkah. "
"Artinya, Hermes bukan sekadar chatbot, melainkan sistem kerja yang dapat dikembangkan. "
"Tetap periksa izin, keamanan, biaya model, dan hasil setiap tugas. "
"Proyek ini open-source, tetapi penggunaan model dan hosting belum tentu gratis. "
"Tulis pengalamanmu di komentar dan ikuti untuk panduan berikutnya."
)
subprocess.run([
    "edge-tts", "--voice", "id-ID-ArdiNeural", "--rate=+10%",
    "--text", SCRIPT, "--write-media", str(AUDIO / "voiceover.mp3"),
    "--write-subtitles", str(AUDIO / "voiceover.vtt")
], check=True)

# A restrained, royalty-free procedural ambient bed: soft sine pads and a gentle pulse.
sr, seconds = 44100, 42
chords = [(110.00, 164.81, 220.00), (98.00, 146.83, 196.00), (130.81, 196.00, 261.63), (110.00, 164.81, 220.00)]
with wave.open(str(AUDIO / "ambient.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
    frames=[]
    for n in range(sr*seconds):
        t=n/sr
        block=min(3, int(t/10.5))
        fade=min(1, t/2, (seconds-t)/2)
        pad=sum(math.sin(2*math.pi*f*t) for f in chords[block])/3
        pulse=math.sin(2*math.pi*55*t)*(0.08+0.06*math.sin(2*math.pi*0.12*t))
        sample=max(-1,min(1,(pad*0.12+pulse)*fade))
        v=int(sample*32767)
        frames.append(struct.pack('<hh',v,v))
    w.writeframes(b''.join(frames))
print("Generated Edge TTS ArdiNeural voiceover and ambient instrumental.")