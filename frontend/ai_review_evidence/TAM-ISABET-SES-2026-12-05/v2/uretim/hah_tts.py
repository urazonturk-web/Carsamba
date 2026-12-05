# C adayı: amcanın memnun "Hah!" ünlemi (yerel Chatterbox V3, indirme yok). Seri: Hah! → Hah şöyle! → İşte bu!
import sys, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
out=sys.argv[1]
m=ChatterboxMultilingualTTS.from_pretrained(device="mps", t3_model="v3")
for name,text,sd in [("hah-1","Hah!",3),("hah-2","Hah şöyle!",7),("hah-3","İşte bu!",11)]:
    torch.manual_seed(sd)
    w=m.generate(text, language_id="tr", exaggeration=0.75, cfg_weight=0.35)
    ta.save(f"{out}/{name}-ham.wav", w.cpu(), m.sr)
    print(name, w.shape[-1]/m.sr, flush=True)
