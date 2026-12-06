# TAM İSABET adayları — Stable Audio Open 1.0 (yerel, Stability AI Community License), 2026-12-05.
# Kullanıcı örneği: Candy Crush / Gardenscapes patlama sesleri; önceki ret: fazla ince/tiz, cam gibi değil, fazla müzikli.
# Kullanım: python uret.py <çıkış klasörü>
import sys, json, torch, torchaudio
from einops import rearrange
from stable_audio_tools import get_pretrained_model
from stable_audio_tools.inference.generation import generate_diffusion_cond
out = sys.argv[1]
dev = "mps" if torch.backends.mps.is_available() else "cpu"
model, cfg = get_pretrained_model("stabilityai/stable-audio-open-1.0")
sr = cfg["sample_rate"]; size = 2048 * 54  # ~2,5 sn (tam 47 sn üretmek gereksiz yavaş)
model = model.to(dev)
PROMPTS = [
  "satisfying juicy bubble pop, cartoon mobile game reward sound effect, round and warm, single hit",
  "candy match pop with a soft sparkle, casual puzzle game success sound effect, single hit",
  "cartoon cork pop with a cheerful twinkle, mobile game bonus sound effect",
  "crunchy candy crunch and sweet shimmer, satisfying puzzle game combo sound effect",
  "soft wooden marimba pluck reward, warm and round, casual mobile game sound effect",
  "playful rubbery boing pop, cartoon, satisfying mobile game perfect landing sound effect",
]
SEEDS = [11, 23, 37]
meta = []
n = 0
for p in PROMPTS:
    for s in SEEDS:
        n += 1
        cond = [{"prompt": p, "seconds_start": 0, "seconds_total": 2}]
        a = generate_diffusion_cond(model, steps=100, cfg_scale=7, conditioning=cond, sample_size=size,
                                    sigma_min=0.3, sigma_max=500, sampler_type="dpmpp-3m-sde", device=dev, seed=s)
        a = rearrange(a, "b d n -> d (b n)")[:, : int(2.2 * sr)]
        a = a.to(torch.float32)
        a = (a / a.abs().max().clamp(min=1e-6)).clamp(-1, 1).cpu()
        import wave, numpy as np
        d = (a.numpy().T * 32767).astype(np.int16)
        with wave.open(f"{out}/aday-{n:02d}-ham.wav", "wb") as w:
            w.setnchannels(d.shape[1]); w.setsampwidth(2); w.setframerate(sr); w.writeframes(d.tobytes())
        meta.append({"no": n, "prompt": p, "seed": s})
        print(n, p[:40], s, flush=True); sys.stdout.flush()
json.dump(meta, open(f"{out}/adaylar.json", "w"), ensure_ascii=False, indent=1)
