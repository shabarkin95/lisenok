for j in {1..21};do
for k in 0 1;do PYTHONPATH=torchlib python xenia.py $k cues orig near n title welcome facts h >> x$k.log 2>&1 & done
wait
count=$(ls old/magic-forest/narration|wc -l);echo $count; if [ "$count" = 1491 ];then break;fi
done
