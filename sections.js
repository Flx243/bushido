const localized=(ru,en,kk)=>[ru,en,kk];
const courseSections={easy:[],medium:[],hard:[]};
const courseTracks={};
function courseTask(name, question, data, answer, alternatives, explanation){
 const options=[answer,...alternatives].map(String);
 const key=questions.length%3;
 [options[0],options[key]]=[options[key],options[0]];
 const localized=Object.fromEntries(['ru','en','kk'].map((lang,i)=>[lang,{topic:name[i],question:question[i],why:explanation[i]}]));
 return questions.push({...localized.ru,options,key,display:data,localized})-1;
}
function section(level,name,existing,make){
 const id=level+'Section'+(courseSections[level].length+1);
 copy[id]=name;
 const ids=[...existing];
 for(let i=0;ids.length<10;i++)ids.push(make(i));
 const info={id,ids};courseSections[level].push(info);courseTracks[id]=ids;
}
const variables=localized('Переменные и арифметика','Variables and arithmetic','Айнымалылар және арифметика');
section('easy',variables,[0,1,2,3],i=>{
 const x=6+i,d=3+i,out=x*2-d;
 return courseTask(variables,localized('Какое значение получится после двух присваиваний?','What value remains after the two assignments?','Екі меншіктеуден кейін қандай мән қалады?'),`x = ${x}\nx = 2 × x − ${d}`,out,[out+1,out+d],localized('Подставь прежнее x в правую часть и соблюдай порядок действий.','Substitute the old x and apply operator precedence.','Өрнекке бұрынғы x мәнін қойып, амалдар ретін сақта.'));
});

function family(level,name,question,reason,generate,existing=[]){
 section(level,name,existing,i=>{
  const [data,answer,a,b]=generate(i);
  return courseTask(name,question,data,answer,[a,b],reason);
 });
}
family('easy',localized('Циклы','Loops','Циклдер'),
 localized('Сколько раз выполнится тело цикла?','How many times does the loop body run?','Цикл денесі неше рет орындалады?'),
 localized('Перечисли значения от начала до границы, исключая саму границу.','List values from the start up to the excluded bound.','Бастапқы мәннен шекке дейінгі сандарды жаз. Шек кірмейді.'),
 i=>{const n=i+2,b=n+i+3;return ['for i in range('+n+', '+b+'):',b-n,b-n-1,b-n+1]});
family('easy',localized('Списки и индексы','Lists and indices','Тізімдер және индекстер'),
 localized('Какое число находится по указанному индексу?','Which value is at this index?','Осы индекстегі сан қандай?'),
 localized('Первый элемент имеет индекс 0.','The first element has index 0.','Бірінші элементтің индексі 0.'),
 i=>{const a=[i+2,3*i+20,5*i+70],j=i%3;return ['a = ['+a.join(', ')+']\na['+j+']',a[j],a[(j+1)%3],a[(j+2)%3]]},[4]);
family('medium',localized('Префиксные суммы','Prefix sums','Префикстік қосындылар'),
 localized('Найди сумму элементов со второго по четвёртый. P[k] — сумма первых k элементов.','Find the sum from the second to fourth element. P[k] sums the first k elements.','Екінші элементтен төртіншіге дейінгі қосындыны тап. P[k] — алғашқы k элементтің қосындысы.'),
 localized('Вычти P[1] из P[4].','Subtract P[1] from P[4].','P[4] мәнінен P[1] мәнін азайт.'),
 i=>{const k=i+1,p=[0,k,k+4,2*k+8,3*k+12];return ['P = ['+p.join(', ')+']',p[4]-p[1],p[4],p[3]-p[1]]},[8,6]);
family('medium',localized('Бинарный поиск','Binary search','Екілік іздеу'),
 localized('На каком индексе будет вторая проверка, если цель больше первого среднего элемента?','Which index is probed second if the target is greater than the first midpoint value?','Ізделетін мән алғашқы ортаңғы мәннен үлкен болса, екінші тексерілетін индекс қандай?'),
 localized('Отбрось левую часть вместе с первой серединой. Округли середину оставшегося отрезка вниз.','Discard the left half including the first midpoint. Round the new midpoint down.','Сол бөлікті алғашқы ортамен бірге алып таста. Жаңа ортаны төмен дөңгелекте.'),
 i=>{const r=8+2*i,m=r/2,v=Math.floor((m+1+r)/2);return ['left = 0\nright = '+r+'\nmid = floor((left + right) / 2)',v,v-1,v+1]},[9]);
family('medium',localized('Строки и структуры','Strings and data structures','Жолдар және деректер құрылымдары'),
 localized('Сколько элементов останется после операций со стеком?','How many elements remain after these stack operations?','Стек амалдарынан кейін неше элемент қалады?'),
 localized('Каждый push добавляет один элемент, каждый pop удаляет один.','Each push adds one element and each pop removes one.','Әр push бір элемент қосады, әр pop бір элементті алып тастайды.'),
 i=>{const a=i+4,b=2+i%3,c=1+i%2;return ['size = '+a+'\npush × '+b+'\npop × '+c,a+b-c,a+b,a-c]},[5,7]);
family('hard',localized('Кратчайшие пути','Shortest paths','Ең қысқа жолдар'),
 localized('Какова стоимость кратчайшего пути из A в D?','What is the shortest path cost from A to D?','A-дан D-ға ең қысқа жолдың құны қанша?'),
 localized('Сложи веса каждого маршрута и выбери минимальную сумму.','Sum the weights on each route and choose the minimum.','Әр жолдың салмақтарын қосып, ең аз қосындыны таңда.'),
 i=>{const a=i+2,b=i+4,c=i+3,d=i+8;return ['A → B ('+a+'), B → D ('+b+')\nA → C ('+c+'), C → D ('+d+')',a+b,c+d,a+d]},[12]);
family('hard',localized('Динамическое программирование','Dynamic programming','Динамикалық бағдарламалау'),
 localized('Сколько способов подняться на n ступеней шагами по 1 или 2?','How many ways reach step n with jumps of 1 or 2?','1 немесе 2 басқыш аттап n-ге неше жолмен жетуге болады?'),
 localized('Начни с ways[0] = ways[1] = 1, затем складывай два предыдущих значения.','Start with ways[0] = ways[1] = 1, then add the two preceding counts.','ways[0] = ways[1] = 1 деп бастап, алдыңғы екі мәнді қос.'),
 i=>{const n=i+3;let a=1,b=1;for(let j=2;j<=n;j++)[a,b]=[b,a+b];return ['n = '+n+'\nways[n] = ways[n−1] + ways[n−2]',b,a,a+b]},[11,13]);
family('hard',localized('Оптимизация','Optimisation','Оңтайландыру'),
 localized('Какова максимальная ценность набора при лимите веса? Каждый предмет можно взять один раз.','What is the maximum value under the weight limit? Each item can be picked once.','Салмақ шегінен аспай жиналатын ең көп ұпай қанша? Әр затты бір рет алуға болады.'),
 localized('Проверь допустимые пары и сравни их с лучшим одиночным предметом.','Check feasible pairs against the best single item.','Сиятын жұптарды ең құнды жалғыз затпен салыстыр.'),
 i=>{const a=i+2,b=i+5,c=i+8;return ['Capacity = 6\nA = (2 kg, '+a+')\nB = (4 kg, '+b+')\nC = (5 kg, '+c+')',Math.max(a+b,c),Math.max(a+b,c)+2,Math.max(a+b,c)-1]},[10,14]);
Object.assign(copy,{
 sections:localized('3 секции · 30 задач','3 sections · 30 questions','3 бөлім · 30 есеп'),
 sectionCount:localized('10 задач','10 questions','10 есеп'),
 caseOnly:localized('Секция 4 · 3 задачи','Section 4 · 3 questions','4-бөлім · 3 есеп')
});
function openCourse(level){
 const dialog=el('courseDialog');
 const list=dialog.querySelector('.course-list');
 dialog.querySelector('h2').textContent=t(level);
 list.innerHTML=courseSections[level].map(({id},i)=>'<button class="secondary" data-section="'+id+'">'+(i+1)+'. '+t(id)+' · '+t('sectionCount')+'</button>').join('')+
  (level==='easy'?'<button class="mark" id="caseOnly">'+t('caseOnly')+'</button>':'');
 list.querySelectorAll('[data-section]').forEach(button=>button.onclick=()=>{dialog.close();openTrack(button.dataset.section)});
 if(level==='easy')el('caseOnly').onclick=()=>{dialog.close();openTrack('easy')};
 dialog.querySelector('.close-course').textContent=t('aiClose');
 dialog.showModal();
}

