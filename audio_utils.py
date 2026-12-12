import numpy as np
from scipy.signal import butter, sosfilt


def clean_turn(x, sr=24000, gap_ms=60, max_artifact_ms=250, flat_thresh=0.3):
    """Strip leading/trailing silence and broadband TTS static bursts from a turn."""
    x = np.asarray(x)
    if x.dtype == np.int16:
        x = x.astype(np.float32) / 32768.0
    x = x.astype(np.float32) - x.mean()

    hp = sosfilt(butter(4, 80, 'hp', fs=sr, output='sos'), x)
    fl = int(0.010 * sr)
    n = len(hp) // fl
    if n == 0:
        return x
    fr = hp[:n * fl].reshape(n, fl)

    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    p95 = np.percentile(db, 95)
    active = db > (p95 - 35)

    spec = np.abs(np.fft.rfft(fr * np.hanning(fl), axis=1)) + 1e-9
    flat = np.exp(np.log(spec).mean(1)) / spec.mean(1)

    runs, s, last = [], None, None
    gap = gap_ms // 10
    for i, a in enumerate(active):
        if a:
            if s is None:
                s = i
            last = i
        elif s is not None and i - last > gap:
            runs.append((s, last + 1))
            s = None
    if s is not None:
        runs.append((s, last + 1))
    if not runs:
        return x

    # Stage 1: drop trailing short, noise-like runs separated by >60ms
    stripped = False
    while len(runs) > 1:
        a, b = runs[-1]
        if (b - a) * 10 < max_artifact_ms and flat[a:b].mean() > flat_thresh:
            runs.pop()
            stripped = True
        else:
            break

    # Stage 2: strip trailing broadband static bursts in the last 600ms even when gap < 60ms
    # (Gemini 3.8 TTS appends a -6dB static burst 20-30ms after speech ends)
    start_f = runs[0][0]
    tail_end = runs[-1][1]
    scan_lo = max(start_f, tail_end - 60)
    i = tail_end - 1
    while i >= scan_lo:
        if not active[i] or db[i] < (p95 - 12):
            i -= 1
            continue
        if flat[i] > 0.60:
            j = i
            non_static_streak = 0
            last_static = i
            while j >= scan_lo:
                if flat[j] > 0.55 and active[j]:
                    last_static = j
                    non_static_streak = 0
                elif db[j] < (p95 - 12) or not active[j]:
                    non_static_streak += 1
                    if non_static_streak > 5:
                        break
                else:
                    break
                j -= 1
            burst_frames = [k for k in range(last_static, i + 1) if active[k] and flat[k] > 0.55]
            if len(burst_frames) >= 2 and np.mean(flat[burst_frames]) > 0.65:
                tail_end = last_static
                stripped = True
                i = last_static - 1
                continue
        break

    while tail_end > start_f + 1 and not active[tail_end - 1]:
        tail_end -= 1

    start = max(0, start_f * fl - int(0.03 * sr))
    pad_samples = int(0.01 * sr) if stripped else int(0.06 * sr)
    end = min(len(x), tail_end * fl + pad_samples)
    y = x[start:end].copy()

    fi, fo = int(0.008 * sr), int(0.05 * sr)
    if len(y) > fi + fo:
        y[:fi] *= np.linspace(0, 1, fi)
        y[-fo:] *= np.cos(np.linspace(0, np.pi / 2, fo)) ** 2
    return y
