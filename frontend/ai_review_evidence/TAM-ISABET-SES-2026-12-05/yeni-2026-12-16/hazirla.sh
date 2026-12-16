#!/bin/zsh
# TAM-ISABET yeni adaylar (2026-12-16, kullanıcı: "tam isabet için yeni sesler üretelim").
# Oyundaki A3 tarifi: kırp (0,6 sn, 0,4'ten 0,2 sn sönüm, 180 Hz HP), +0/2/4/5/7/7/7/7 yarım ton, 80 ms ön boşluk,
# tahta tık 0,55 kat 78 ms, loudnorm -16 / TP -1,5, alimiter. Çıktı: seri/<aday>/tam-1..8.wav + dinle/<aday>.mp3
# (oyundaki gibi: her saniye iniş "tak" + sıradaki basamak, 8 tam isabet art arda).
set -e
B=${0:A:h}; F=$B/../../..; TIK=$B/../elevenlabs/a3-tik/tik-sentez.wav; LAND=$F/assets/sounds/land.wav
ST=(0 2 4 5 7 7 7 7); mkdir -p $B/dinle
dinle() { # $1 = basamak klasörü, $2 = çıktı
  local -a in; in=(); local fc=""; local mx=""
  for s in 1 2 3 4 5 6 7 8; do in+=(-i $1/tam-$s.wav -i $LAND); d=$(( s*1000 )); fc+="[$(( (s-1)*2 ))]adelay=${d}[t$s];[$(( (s-1)*2+1 ))]adelay=${d}[l$s];"; mx+="[t$s][l$s]"; done
  ffmpeg -v error -y $in -filter_complex "${fc}${mx}amix=inputs=16:normalize=0,alimiter=limit=0.95[out]" -map "[out]" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $2
}
for f in $B/*.wav; do a=${f:t:r}; o=$B/seri/$a; mkdir -p $o
  ffmpeg -v error -y -i $f -af "silenceremove=start_periods=1:start_threshold=-45dB,atrim=0:0.6,afade=t=out:st=0.4:d=0.2,highpass=f=180" -ac 1 -ar 44100 /tmp/tam-kisa.wav
  for s in 1 2 3 4 5 6 7 8; do r=$(python3 -c "print(2**(${ST[$s]}/12))")
    ffmpeg -v error -y -i /tmp/tam-kisa.wav -i $TIK -filter_complex "[0]asetrate=44100*$r,aresample=44100,atempo=1/$r,adelay=80[n];[1]volume=0.55,adelay=78[t];[n][t]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5,alimiter=limit=0.95" -ac 1 -ar 44100 $o/tam-$s.wav
  done
  dinle $o $B/dinle/$a.mp3
done
mkdir -p $B/seri/simdiki; cp $F/assets/sounds/tam/tam-*.wav $B/seri/simdiki/; dinle $B/seri/simdiki $B/dinle/0-simdiki.mp3
