# Oyun seslerini gruplar halinde Gemini'ye dinletir; anahtar ortamdan okunur, hiçbir yere yazılmaz.
import base64, json, os, subprocess, sys, time, urllib.request, urllib.error
S = "assets/sounds/"
GRUPLAR = {
 "amca": ("Amca karakterinin zıplama sesleri (gaz sesi şakası). s=kısa basış, m=orta, l=uzun.", ["fart-s1.wav","fart-s2.wav","fart-m1.wav","fart-m2.wav","fart-l1.wav","fart-l2.wav"]),
 "papagan": ("Papağan karakterinin zıplama sesleri: kısa, orta, uzun basış ve kısık (aşırı basış).", ["papagan/papagan-kisa.wav","papagan/papagan-orta.wav","papagan/papagan-uzun.wav","papagan/papagan-kisik.wav"]),
 "cadi": ("Cadı karakteri: kısa/orta/uzun basışta zıplama sesi ve aşırı basış (büyü bozulur) sesi.", ["cadi/cadi-zipla-s.mp3","cadi/cadi-zipla-m.mp3","cadi/cadi-zipla-l.mp3","cadi/cadi-asiri.mp3"]),
 "disko": ("Dansçı (disko) karakteri: kısa/orta/uzun basışta zıplama sesi ve aşırı basış sesi.", ["disko/disko-zipla-s.mp3","disko/disko-zipla-m.mp3","disko/disko-zipla-l.mp3","disko/disko-asiri.mp3"]),
 "mafya": ("Mafya karakteri: kısa/orta/uzun basışta zıplama sesi ve aşırı basış sesi.", ["mafya/mafya-zipla-s.mp3","mafya/mafya-zipla-m.mp3","mafya/mafya-zipla-l.mp3","mafya/mafya-asiri.mp3"]),
 "genel": ("Genel oyun sesleri. charge=parmak basılıyken şarj dolarken; land=çatıya iniş (oyunun en sık sesi); multi=tek zıplamada birden çok kule geçme; record=yeni rekor; fall=düşüp oyunun bitmesi; terlik-carpma=atılan terlik karaktere çarpıyor.", ["charge.wav","land.wav","multi.wav","record.wav","fall.wav","terlik-carpma.wav"]),
 "tam": ("Tam isabet serisi: art arda tam isabet yaptıkça 1'den 8'e çalan marimba ses merdiveni; her biri bir öncekinden yukarı gitmeli.", [f"tam/tam-{i}.wav" for i in range(1,9)]),
 "mahalle": ("Mahalle seyircisinin tepkileri (çatılardan izleyen komşular): alkış, yuh, şaşırma, ıslık, kargalar, panjur kapanması.", ["mahalle/alkis.wav","mahalle/hooyt.wav","mahalle/iiih.wav","mahalle/islik.wav","mahalle/karga1.wav","mahalle/karga2.wav","mahalle/panjur.wav"]),
 "bulut": ("Bulut/yıldırım denemesi sesleri (deneme özelliği): yıldırım çatırtısı, gök gürültüsü, cızırtı, 'ohu' tepkisi.", ["bulut-catirti.wav","bulut-gurultu.wav","bulut-ciz.wav","bulut-ohu.wav"]),
}
GIRIS = ("Byzantion adlı Türkçe, mizahi bir iPhone oyunu: İstanbul çatılarında tek dokunuşla basılı tutup bırakarak çatıdan çatıya zıplanıyor. "
 "Bir oyun tur başına 1-3 dakika, sesler çok sık tekrar ediyor. Aşağıdaki sesleri sırayla dinle. Grup: {g}\n"
 "Her dosya için JSON dizisinde bir nesne ver: dosya, duyulan (ne duyuyorsun, kısa), olaya_uygun (1-10), komik_mi (1-10, komik olması gerekmiyorsa null), "
 "tekrarda_biktirir (1-10, 10=çok bıktırır), teknik_sorun (kırpılma, cızırtı, tık, gürültü, baştaki boşluk, ani kesilme; yoksa \"yok\"), oneri (kısa). "
 "Grubun tamamı için en sona bir nesne daha: dosya=\"GRUP\", tutarlilik (seslerin birbirine uyumu, kısa), en_zayif (dosya adı). Türkçe yaz, dürüst ol, övgüye kaçma.")
def cagir(model, parts):
    # Python sertifika deposu bozuk; curl kullanılır. Anahtar curl'e stdin'den (-K -) verilir, argümanlarda görünmez.
    import tempfile
    body = json.dumps({"contents":[{"parts":parts}],"generationConfig":{"responseMimeType":"application/json","temperature":0.2}})
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f: f.write(body)
    cfg = 'header = "x-goog-api-key: ' + os.environ["GEMINI_API_KEY"] + '"\n'
    r = subprocess.run(["curl","-sS","-m","180","-K","-","-H","Content-Type: application/json","-d","@"+f.name,
        f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"], input=cfg, capture_output=True, text=True)
    os.unlink(f.name)
    d = json.loads(r.stdout)
    if "error" in d: raise RuntimeError(d["error"].get("status","") + " " + d["error"].get("message","")[:120])
    return d

out = {}
for g,(acik,dosyalar) in GRUPLAR.items():
    parts=[{"text":GIRIS.format(g=acik)}]
    for d in dosyalar:
        mt = "audio/mp3" if d.endswith(".mp3") else "audio/wav"
        parts += [{"text":f"Dosya: {d}"},{"inline_data":{"mime_type":mt,"data":base64.b64encode(open(S+d,'rb').read()).decode()}}]
    for deneme in range(4):
        model = "gemini-3.5-flash" if deneme < 3 else "gemini-flash-latest"
        try:
            r = cagir(model, parts); txt = r["candidates"][0]["content"]["parts"][0]["text"]
            out[g] = {"model":model,"token":r.get("usageMetadata",{}).get("totalTokenCount"),"sonuc":json.loads(txt)}
            print(g, "tamam", model, out[g]["token"], flush=True); break
        except urllib.error.HTTPError as e:
            print(g, "HTTP", e.code, e.read()[:150], flush=True); time.sleep(20)
        except Exception as e:
            print(g, "hata", str(e)[:150], flush=True); time.sleep(10)
    time.sleep(6)
json.dump(out, open(sys.argv[1],"w"), ensure_ascii=False, indent=1)
