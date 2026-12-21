#!/bin/zsh
# MEVSIM-KIYAFET (2026-12-21). Kullanıcı: "Kış, yağmur, pijama" + "Hepsini başlat" (öteki 4 karakterin mevsim takımı).
# Her iş TAM 1 görsel üretim çağrısı; yeniden deneme yok. Kaynak: mevcut kareler aynı yerleşimle (yerlesim.json) → yalnız kıyafet değişir.
# Karakter başına 8 çağrı (şarj ×3, uçuş+düşüş ×3, sendeleme yağmur+pijama), 4 karakter paralel.
cd "${0:A:h}"
CX=/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex
KURAL='TAM 1 görsel üretim çağrısı. Yeniden deneme YAPMA; sorun çıkarsa dur, tek satırla bildir. Oyun koduna dokunma. Şeffaflık olmazsa düz #FF00FF ile yine KAYDET. Çıktı boyutu kaynakla aynı olsun. Bitince tek satır: dosya adı, boyut, sorun.'
KORU='Keep EXACTLY the same poses, the same character, the same face and expression, the same position and the same size of every figure inside its cell, and the same empty cells. Only change the clothes as described. If a figure has lost its hat in a frame, do not add headwear to that frame. Same thick black ink outline and cel shading. TRANSPARENT background, nothing cropped, no text, no numbers, no grid lines, no ground, no shadow.'
typeset -A KIS=(mafya "a long black wool overcoat over the suit and a thick grey knitted scarf; keep the flat cap, sunglasses, violin case and the chained silver briefcase" cadi "a thick purple knitted scarf and striped woolen mittens; keep the pointed hat and the broom" korsan "a thick red knitted scarf and a fur-lined coat collar; keep the tricorn hat, eye patch, wooden peg leg; the parrot also wears a tiny scarf" disko "fluffy white earmuffs over the afro and a long glittery knitted scarf; keep the sunglasses and the gold suit")
typeset -A YAG=(mafya "a long shiny black raincoat (trench coat) over the suit, collar up; keep the flat cap, sunglasses, violin case and the chained silver briefcase" cadi "a dark green hooded rain cape over her shawl, the pointed hat poking up through it; keep the broom" korsan "a yellow oilskin rain coat instead of the red coat; keep the tricorn hat, eye patch, beard, wooden peg leg; the parrot looks soaked and grumpy" disko "a transparent clear plastic raincoat over the gold sequin suit and a clear plastic rain bonnet over the afro; keep the sunglasses")
typeset -A PIJ=(mafya "a long striped silk dressing gown over the suit, a droopy striped nightcap with a pompom instead of the flat cap, fluffy slippers instead of shoes; keep the sunglasses, violin case and the chained silver briefcase" cadi "a long droopy striped nightcap with a pompom instead of the pointed hat, a long white nightgown under her shawl, fluffy slippers; keep the broom" korsan "a long droopy striped nightcap with a pompom instead of the tricorn hat, a striped nightshirt under the coat, one plaid slipper on the real foot (the peg leg stays wooden); the parrot wears a tiny nightcap" disko "shiny purple satin pajamas instead of the gold suit, a hairnet over the afro, fluffy pink slippers instead of the platform shoes; keep the sunglasses")
is() { # $1 çıktı, $2 kaynak, $3 kıyafet
  local out=$1 src=$2 ist="Edit the attached sprite sheet. $KORU New outfit: $3."
  print -r -- "$ist" > "${out%.png}.istem.txt"
  $CX exec --skip-git-repo-check -m gpt-6.2-sol -c model_reasoning_effort=high -s workspace-write -i "$src" -- "Kıvılcım için — MEVSIM-KIYAFET-2026-12-21 (Byzantion). Kullanıcı onayı: bu karakter/mevsim/sayfa için 1 görsel. Kaynak: $src. Çıktı: bu klasöre $out. $KURAL
İstem (İngilizce, olduğu gibi kullan):
$ist" < /dev/null > "${out%.png}.log" 2>&1
  echo "$out $(ls -la $out 2>/dev/null | awk '{print $5}')"
}
kar() {
  local k=$1
  for m in kis yagmur pijama; do
    local d; case $m in kis) d=${KIS[$k]};; yagmur) d=${YAG[$k]};; pijama) d=${PIJ[$k]};; esac
    is $k-sarj-$m.png $k-sarj-kaynak.png "$d"
    is $k-ucus-$m.png $k-ucus-kaynak.png "$d"
    [[ $m == kis ]] || is $k-sendele-$m.png $k-sendele-kaynak.png "$d"
  done
}
for k in mafya cadi korsan disko; do kar $k & done
wait
echo BITTI
