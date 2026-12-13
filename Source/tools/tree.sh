set -e
j=0
for f in 37c6; do
case $j in
0) yy=(0 280 558 833 1122); xs=(280 580 825 1113 275 567 845 1090 287 541 846 1123 272 542 811 1089);;
1) yy=(0 282 565 815 1122); xs=(297 605 849 1103 307 569 835 1116 288 580 844 1108 299 551 848 1126);;
2) yy=(0 301 560 833 1122); xs=(286 565 851 1127 288 562 839 1118 287 561 837 1120 346 617 985 1402);;
3) yy=(0 278 551 830 1122); xs=(300 570 829 1113 295 570 830 1114 282 565 824 1118 297 562 825 1110);;
esac
for row in {0..3}; do
x=0
for col in {0..4}; do
id=$((20*j+5*row+col))
end=1402; if ((col<4)); then end=${xs[row*4+col]}; fi
src=$(echo ../../../generated_images/exec-$f*.png)
crop=$((end-x))x$((yy[row+1]-yy[row]))+$x+${yy[row]}
if ((id==15||id==16)); then src=$(echo ../../../generated_images/exec-89fb*); crop=881x887+$(((id-15)*881))+0; fi
if ((id==59));then cp art/58.webp art/59.webp; continue;fi
convert "$src" -crop "$crop" +repage -channel A -fx "a*min(1,max(0,(0.95-min(r,min(g,b)))*9))" +channel -trim +repage -resize 294x294 -background none -gravity center -extent 304x304 -quality 94 art/$id.webp
x=$end
done; done
j=$((j+1))
done
