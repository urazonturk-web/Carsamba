#!/bin/zsh
# SENDELEME-HEPSI (2026-12-20). Kullanıcı: "kışlık kıyafetli sendeleme karelerini de üret. hatta bütün karakterlerin kışlık yazlık
# sendeleme hareketleri olsun". Her iş TAM 1 görsel üretim çağrısı; yeniden deneme yok. Sıra: Amca kış, 4 karakter normal, 4 karakter kış.
cd "${0:A:h}"
CX=/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex
ORTAK='Sprite sheet, 1536×1024, 2 rows × 3 columns of 512×512 cells, TRANSPARENT background. 6 frames of a character who has just landed with only the front of the feet on the very edge of a roof, teeters forward, then recovers, in this order: 1 landing on toes, startled; 2 tipping forward, arms flung forward; 3 windmilling arms, one knee lifted, eyes wide; 4 throwing weight backwards, arms behind; 5 almost steady, one arm out; 6 upright, relieved, hand on chest. Side view facing RIGHT. Same thick black ink outline and cel shading as the attached images. Feet at the bottom center of each cell, soles about 28 px above the cell bottom, same figure height in every frame. Every figure fully inside its cell with margin, nothing cropped. No roof, no ground, no shadow, no text, no numbers, no grid lines, no motion lines.'
KURAL='TAM 1 görsel üretim çağrısı. Yeniden deneme YAPMA; sorun çıkarsa dur, tek satırla bildir. Oyun koduna dokunma. Şeffaflık olmazsa düz #FF00FF ile yine KAYDET. Bitince tek satır: dosya adı, boyut, sorun.'
is() { # $1 çıktı, $2 istem, kalanlar ekler
  local out=$1 ist=$2; shift 2; local ekler=(); for f in "$@"; do ekler+=(-i "$f"); done
  print -r -- "$ist" > "${out%.png}.istem.txt"
  $CX exec --skip-git-repo-check -m gpt-6.2-sol -c model_reasoning_effort=high -s workspace-write "${ekler[@]}" -- "Kıvılcım için — SENDELEME-HEPSI-2026-12-20 (Byzantion). Kullanıcı onayı: bu karakter/mevsim için 1 görsel. Çıktı: bu klasöre $out. $KURAL
İstem (İngilizce, olduğu gibi kullan):
$ist" < /dev/null > "${out%.png}.log" 2>&1
  echo "$out $(ls -la $out 2>/dev/null | awk '{print $5}')"
}
typeset -A AD=(mafya "the chubby mafia boss (grey flat cap, round gold sunglasses, grey goatee, black double-breasted suit, red carnation, black violin case under his arm, silver aluminium briefcase chained to his wrist with a gold chain)" cadi "the old witch (wild white hair, patched pointed hat, green shawl, ragged dark dress, purple striped stockings, curled shoes, holding her broom)" korsan "the pirate (tricorn hat, eye patch, long red braided beard, red coat, striped shirt, WOODEN PEG LEG on one side, green parrot on his shoulder)" disko "the disco dancer (huge brown afro with a comb stuck in it, orange sunglasses, sideburns, gold sequin 70s suit, purple shirt, orange platform shoes)")
typeset -A KIS=(mafya "a long black wool overcoat over the suit and a thick grey knitted scarf; keep the cap and sunglasses" cadi "a thick purple knitted scarf and striped woolen mittens; keep the pointed hat" korsan "a thick red knitted scarf and a fur-lined coat collar; keep the tricorn hat; the parrot also wears a tiny scarf" disko "fluffy white earmuffs over the afro and a long glittery knitted scarf")
is amca-sendeleme-kis.png "Edit the attached sprite sheet amca-sendeleme.png: keep EXACTLY the same 6 poses, same old man, same position and scale in each cell. Only change his clothes to his WINTER outfit exactly as in the attached amca-kis-ref.png: green knitted beanie with a white pompom and checked scarf, same tracksuit. $ORTAK" amca-sendeleme.png amca-kis-ref.png
for k in mafya cadi korsan disko; do
  is $k-sendeleme.png "Draw the SAME 6 poses as the attached amca-sendeleme.png (same body motion, same cell positions), but the character is ${AD[$k]} exactly as in the attached $k-ref.png: same face, same clothes, same proportions, same signature items. $ORTAK" amca-sendeleme.png $k-ref.png
done
for k in mafya cadi korsan disko; do
  [[ -f $k-sendeleme.png ]] || { echo "$k kış atlandı: normal sayfa yok"; continue; }
  is $k-sendeleme-kis.png "Edit the attached sprite sheet $k-sendeleme.png: keep EXACTLY the same 6 poses, same character, same position and scale. Only add a WINTER outfit: ${KIS[$k]}. Same drawing style. $ORTAK" $k-sendeleme.png
done
echo BITTI
