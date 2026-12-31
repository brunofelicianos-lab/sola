#!/bin/sh
# Converte os Reels da Mesa para uma versão leve (540x960) do feed. Uso: ferramentas/converter-videos.sh (dentro de biblia-app)
cv() { [ -s "videos/$2.mp4" ] || { ffmpeg -nostdin -v error -y -i "../$1.mp4" -vf "scale=540:960:flags=lanczos,fps=30,format=yuv420p" -c:v h264_videotoolbox -b:v 950k -maxrate 1500k -bufsize 3000k -g 60 -c:a aac -b:a 96k -ac 2 -movflags +faststart "videos/$2.tmp.mp4" && mv "videos/$2.tmp.mp4" "videos/$2.mp4"; ffmpeg -nostdin -v error -y -ss 6 -i "videos/$2.mp4" -frames:v 1 -q:v 5 "videos/$2.jpg"; }; }
if [ -n "$1" ]; then cv "$1" "$2"; exit; fi
xargs -P 3 -L 1 "$0" <<L
arrependimento-reels-leve arrependimento
como-nao-amar-jesus-reels como-nao-amar
discipulo-reels-v2 discipulo
encontrados-nele-reels-v2 encontrados
estudar-praticar-reels estudar
filhos-de-deus-reels filhos
graca-de-deus-reels graca
habitacao-reels-sem-musica-leve habitacao
o-cristao-e-as-boas-obras-reels-leve boas-obras
olhos-fixos olhos-fixos
palavra-que-reforma-pinturas-v2 palavra
reino-reels-v3-leve reino
serpente-e-o-hoje-reels-leve serpente
tudo-e-sobre-ele-reels-v2-leve tudo-ele
tudo-posso-reels tudo-posso
o-senhor-e-o-nosso-rio-reels-v3 rio
justificacao-reels justificacao
lutero-lampiao-de-papel lutero
L
