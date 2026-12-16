#!/bin/bash
# Kullanım: seviyele.sh <hedef-klasör> ; satırlar: dosya hedefLUFS
S=/private/tmp/claude-501/s/147071780604/scratchpad/lufs
lufs(){ ffmpeg -nostdin -v error -y -i "$1" -af "apad=pad_dur=2" -ac 1 $S/m.wav; ffmpeg -nostdin -hide_banner -i $S/m.wav -af ebur128=peak=true -f null - 2>&1 | awk '/Integrated loudness/{f=1} f&&/I:/{print $2; exit}'; }
tp(){ ffmpeg -nostdin -hide_banner -i "$1" -af ebur128=peak=true -f null - 2>&1 | awk '/True peak/{f=1} f&&/Peak:/{print $2; exit}'; }
while read f t; do
  src=$S/orig/$(echo $f | tr / _); [ -f $src ] || cp $f $src
  L=$(lufs $src); g=$(python3 -c "print($t-($L))"); ext=${f##*.}
  if [ $ext = mp3 ]; then enc=(-c:a libmp3lame -b:a 128k); else enc=(-c:a pcm_s16le); fi
  for i in 1 2 3; do
    ffmpeg -nostdin -v error -y -i $src -af "volume=${g}dB,alimiter=limit=0.891:attack=1:release=40:level=false" -ar 44100 -ac 1 "${enc[@]}" $S/out.$ext
    N=$(lufs $S/out.$ext); g=$(python3 -c "print($g+($t)-($N))")
  done
  cp $S/out.$ext $f
  echo "$f once $L sonra $(lufs $f) tepe_once $(tp $src) tepe_sonra $(tp $f) kazanc_dB $(python3 -c "print(round($g,1))")"
done
