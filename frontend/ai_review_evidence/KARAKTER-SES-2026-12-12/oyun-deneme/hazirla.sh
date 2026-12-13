#!/bin/zsh
# Deneme modu için aday sesleri assets/sounds/deneme altına hazırlar.
# Tam isabet: AI_REVIEW "TAM-ISABET-SES" tarifi (0,55 sn kırpım, 0,38'den 0,17 sn sönüm, 180 Hz HP,
# +0/2/4/5/7/7/7/7 yarım ton, 80 ms ön boşluk, tık 0,55 kat 78 ms, loudnorm -16/TP -1,5, alimiter).
set -e
K=${0:A:h}/..; F=$K/../..; O=$F/assets/sounds/deneme; mkdir -p $O
TIK=$F/ai_review_evidence/TAM-ISABET-SES-2026-12-05/elevenlabs/a3-tik/tik-sentez.wav
ST=(0 2 4 5 7 7 7 7)
for n in 1 2 3 4 5; do
  src=$K/tam-isabet/elevenlabs/A-$n.wav
  ffmpeg -v error -y -i $src -af "silenceremove=start_periods=1:start_threshold=-45dB,atrim=0:0.55,afade=t=out:st=0.38:d=0.17,highpass=f=180" -ac 1 -ar 44100 /tmp/kisa.wav
  for s in 1 2 3 4 5 6 7 8; do
    r=$(python3 -c "print(2**(${ST[$s]}/12))")
    ffmpeg -v error -y -i /tmp/kisa.wav -i $TIK -filter_complex "[0]asetrate=$((44100))*$r,aresample=44100,atempo=1/$r,adelay=80[n];[1]volume=0.55,adelay=78[t];[n][t]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5,alimiter=limit=0.95" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/tam-a$n-$s.mp3
  done
done
i=0; for k in altin gemi kanca durbun rom can zincir papagan-kisa papagan-orta papagan-uzun papagan-kisik; do
  for n in 1 2 3 4; do
    ffmpeg -v error -y -i $K/korsan/elevenlabs-2/$k-$n.wav -af "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/korsan-$k-$n.mp3
  done
done
ls $O | wc -l
