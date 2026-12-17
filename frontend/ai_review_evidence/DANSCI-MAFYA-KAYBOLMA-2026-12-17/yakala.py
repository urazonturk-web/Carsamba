import subprocess, time, sys, re, os
U="DB1D7574-AEEE-421C-BFD4-97A0019A2B95"; D=sys.argv[1]
p=subprocess.Popen(["xcrun","simctl","spawn",U,"log","stream","--level","debug","--style","compact","--predicate",'eventMessage CONTAINS "[BOT]"'],stdout=subprocess.PIPE,text=True)
kar="amca"; n=0; bitis=time.time()+1500
log=open(os.path.join(D,"bot2.log"),"w")
for line in p.stdout:
    log.write(line); log.flush()
    m=re.search(r"karakter=(\w+)",line)
    if m: kar=m.group(1)
    if "BITTI" in line or time.time()>bitis: break
    m=re.search(r"\] (zipla|asiri)#(\d+)",line)
    if m and kar in ("disko","mafya"):
        n+=1; t0=time.time()
        for j,dt in enumerate((0.35,0.7,1.05,1.4,1.75)):
            w=t0+dt-time.time()
            if w>0: time.sleep(w)
            subprocess.run(["xcrun","simctl","io",U,"screenshot","--type=jpeg",os.path.join(D,f"kare/{n:03d}-{kar}-{m.group(1)}{m.group(2)}-{j}.jpg")],capture_output=True)
p.terminate(); print("atlayis",n)
