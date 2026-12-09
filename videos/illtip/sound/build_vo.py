"""Place each Kokoro line at its start time into one 36 s track (vo.wav)."""
import json, numpy as np, soundfile as sf
L = json.load(open('vo_lines.json')); out = np.zeros(int(36 * 24000), np.float32)
for k, t, _ in L:
    s, sr = sf.read(f'vo/{k}.wav', dtype='float32'); i = int(t * sr); out[i:i + len(s)] += s[:len(out) - i]
sf.write('vo.wav', out, 24000); print('ok')
