# 18 Pro Max simülatöründe bot oynarken ekranı kaydeder, [BOT] satırlarını (ses olayları dahil) Mac saatiyle yazar.
# Kullanım: python3 kaydet.py <çıkış klasörü>  → video.mp4, olay.log (her satır: unix_saniye<TAB>satır), basla.txt (kayıt başlangıcı)
import subprocess, sys, time, os, signal
U = "6A7C9685-8471-47E5-A6A2-7578D27957F9"; BID = "com.urazonturk.carsamba"; D = sys.argv[1]; os.makedirs(D, exist_ok=True)
APP = os.path.expanduser("~/Library/Developer/Xcode/DerivedData/carsamba-tanitim/Build/Products/Release-iphonesimulator/frontend.app")
subprocess.run(["xcrun", "simctl", "terminate", U, BID], capture_output=True)
subprocess.run(["xcrun", "simctl", "install", U, APP], check=True)
lg = subprocess.Popen(["xcrun", "simctl", "spawn", U, "log", "stream", "--level", "debug", "--style", "compact",
                       "--predicate", 'eventMessage CONTAINS "[BOT]"'], stdout=subprocess.PIPE, text=True)
time.sleep(2)
rec = subprocess.Popen(["xcrun", "simctl", "io", U, "recordVideo", "--codec=h264", "--force", os.path.join(D, "video.mp4")],
                       stderr=subprocess.PIPE, text=True)
for line in rec.stderr:  # "Recording started" satırını bekle
    if "started" in line.lower(): break
open(os.path.join(D, "basla.txt"), "w").write(f"{time.time():.3f}\n")
subprocess.run(["xcrun", "simctl", "launch", U, BID], check=True)
out = open(os.path.join(D, "olay.log"), "w"); bitis = time.time() + 600
for line in lg.stdout:
    out.write(f"{time.time():.3f}\t{line}"); out.flush()
    if "[BOT] BITTI" in line or time.time() > bitis: break
time.sleep(3)
rec.send_signal(signal.SIGINT); rec.wait(); lg.terminate()
print("bitti", os.path.getsize(os.path.join(D, "video.mp4")))
