#!/bin/zsh
# Ham adayları kırp (baş/son sessizlik), mono 44,1 kHz, -16 LUFS, en çok 1,2 sn, 30 ms sönüm; dinleme için m4a.
O=${0:a:h:h}; mkdir -p $O/dinle-sayfa
for f in $O/aday-*-ham.wav; do
  n=${${f:t}%-ham.wav}
  ffmpeg -v error -y -i $f -af "silenceremove=start_periods=1:start_threshold=-40dB,atrim=0:1.2,afade=t=out:st=1.1:d=0.1,loudnorm=I=-16:TP=-1.5" -ac 1 -ar 44100 -c:a pcm_s16le $O/$n.wav
  ffmpeg -v error -y -i $O/$n.wav -c:a libmp3lame -b:a 160k $O/dinle-sayfa/$n.mp3
done
ls $O/dinle-sayfa | wc -l
