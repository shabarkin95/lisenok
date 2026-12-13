id=121; xs=(0 355 710 1065 1420 1774);ys=(0 214 440 660 887)
for y in {0..3};do for x in {0..4};do
convert ../../../generated_images/exec-6d16* -crop $((xs[x+1]-xs[x]))x$((ys[y+1]-ys[y]))+${xs[x]}+${ys[y]} +repage -channel A -fx 'min(1,max(0,(0.93-min(r,min(g,b)))*12))' +channel -trim +repage -resize 294x294 -background none -gravity center -extent 304x304 -quality 94 art/$id.webp
((id++))
done;done
montage $(printf 'art/%d.webp ' {121..140}) -background '#9fddbd' -tile 5x -geometry 80x80+2+2 ../../animaltest.jpg 2>/dev/null
