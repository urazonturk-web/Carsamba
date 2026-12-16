#!/bin/zsh
# Mafya/Cadı/Dansçı aday seslerini deneme paneli için assets/sounds/deneme altına hazırlar (2026-12-15).
# Zıplama: tek adaydan kısa/orta/uzun (0,35 / 0,7 / 1,4 sn, sonu sönümlü); aşırı basış: en çok 2,5 sn.
set -e
K=${0:A:h}; O=$K/../../../assets/sounds/deneme; mkdir -p $O
TR="silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
for c in mafya cadi disko; do for n in 1 2 3 4; do
  src=$K/elevenlabs/$c-zipla-$n.wav
  for b in s:0.35:0.12:-20 m:0.7:0.2:-18 l:1.4:0.3:-16; do
    parts=(${(s.:.)b}); st=$(python3 -c "print(${parts[2]}-${parts[3]})")
    ffmpeg -v error -y -i $src -af "$TR,atrim=0:${parts[2]},afade=t=out:st=$st:d=${parts[3]},loudnorm=I=${parts[4]}:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$c-zipla-$n-${parts[1]}.mp3
  done
  ffmpeg -v error -y -i $K/elevenlabs/$c-asiri-$n.wav -af "$TR,atrim=0:2.5,afade=t=out:st=2.2:d=0.3,loudnorm=I=-16:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$c-asiri-$n.mp3
done; done
ls $O | wc -l
# 2. tur Dansçı (kullanıcı: "plak sesi anlaşılmıyor"): net plak (en kısa 0,6 sn) ve topuk + pul parıltısı.
for k in plak2:0.6:0.9:1.6 topuk:0.5:0.8:1.4; do p=(${(s.:.)k}); for n in 1 2 3 4; do
  src=$K/elevenlabs/disko-${p[1]}-$n.wav; i=0
  for b in s m l; do i=$((i+1)); d=${p[$((i+1))]}; lu=$(( -22 + 2*i ))
    ffmpeg -v error -y -i $src -af "$TR,atrim=0:$d,afade=t=out:st=$(python3 -c "print($d-0.15)"):d=0.15,loudnorm=I=$lu:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/disko-${p[1]}-$n-$b.mp3
  done
done; done
ls $O | wc -l
# 3. tur — ağızdan karakter sesi (2026-12-15, kullanıcı yönü: "Ağızdan karakter sesi"): ses kesilmez (kelime bozulmasın),
# en çok 1,2 sn; kısa/orta/uzun = aynı ses, kısada %12 tiz ve hızlı, uzunda %8 pes ve yavaş. Aşırı basış en çok 3 sn.
for c in mafya cadi disko; do for n in 1 2 3 4; do
  src=$K/elevenlabs/$c-agiz-zipla-$n.wav
  for b in s:1.12:-19 m:1.0:-17 l:0.92:-15; do p=(${(s.:.)b})
    ffmpeg -v error -y -i $src -af "$TR,atrim=0:1.2,afade=t=out:st=1.0:d=0.2,asetrate=48000*${p[2]},aresample=44100,loudnorm=I=${p[3]}:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$c-agiz-zipla-$n-${p[1]}.mp3
  done
  ffmpeg -v error -y -i $K/elevenlabs/$c-agiz-asiri-$n.wav -af "$TR,atrim=0:3,afade=t=out:st=2.7:d=0.3,loudnorm=I=-15:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$c-agiz-asiri-$n.mp3
done; done
ls $O | wc -l
# 4. tur (2026-12-16): Mafya "patron" (kullanıcı: "mafya nın sesleri hiç olmamış"), Dansçı aşırı basış çığlığı
# (kullanıcı ünlü bir şarkıcının bağırmasını istedi; gerçek kişi kuralı gereği adı/taklidi yok, tiz falsetto pop çığlığı). 3. turla aynı işlem.
for n in 1 2 3 4; do
  for b in s:1.12:-19 m:1.0:-17 l:0.92:-15; do p=(${(s.:.)b})
    ffmpeg -v error -y -i $K/elevenlabs/mafya-patron-zipla-$n.wav -af "$TR,atrim=0:1.2,afade=t=out:st=1.0:d=0.2,asetrate=48000*${p[2]},aresample=44100,loudnorm=I=${p[3]}:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/mafya-patron-zipla-$n-${p[1]}.mp3
  done
  for k in mafya-patron-asiri disko-cigl-asiri; do
    ffmpeg -v error -y -i $K/elevenlabs/$k-$n.wav -af "$TR,atrim=0:3,afade=t=out:st=2.7:d=0.3,loudnorm=I=-15:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$k-$n.mp3
  done
done
# 5. tur (2026-12-16, kullanıcı: "para tabancası olsun yap"): Mafya zıplama = para tabancası. Kısa/orta/uzun = 0,5 / 0,8 / 1,2 sn (3/4/5 banknot).
# 6. tur (kullanıcı: "silah sesi gibi olmuş para sesi gibi olmalı"): mafya-parasay (para sayma makinesi), mafya-kaching (yazar kasa + banknot).
for k in mafya-paratab mafya-parasay mafya-kaching; do for n in 1 2 3 4; do i=0; for b in s:0.5:-19 m:0.8:-17 l:1.2:-15; do p=(${(s.:.)b})
  ffmpeg -v error -y -i $K/elevenlabs/$k-$n.wav -af "$TR,atrim=0:${p[2]},afade=t=out:st=$(python3 -c "print(${p[2]}-0.15)"):d=0.15,loudnorm=I=${p[3]}:TP=-1.5" -ac 1 -ar 44100 -c:a libmp3lame -q:a 2 $O/$k-$n-${p[1]}.mp3
done; done; done
