id=80
for type in f4bb 3b2d; do
ys=(0 313 616 931 1254); xs=(0 314 627 936 1254)
if [[ $type = 3b2d ]]; then ys=(0 271 515 700 965 1254);xs=(0 260 504 748 997 1254);fi
for ((y=0;y<${#ys[@]}-1;y++));do for ((x=0;x<${#xs[@]}-1;x++));do
convert ../../../generated_images/exec-$type* -crop $((xs[x+1]-xs[x]))x$((ys[y+1]-ys[y]))+${xs[x]}+${ys[y]} +repage -channel A -level 65%,98% +channel -trim +repage -resize 294x294 -background none -gravity center -extent 304x304 -quality 94 art/$id.webp
((id++))
done;done;done
