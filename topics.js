const dojoTopics=[
 ['Python & OOP','{py}','#245dc4',[
 ['Что выведет код?','class Dog:\n    def speak(self):\n        return "woof"\n\nprint(Dog().speak())',['Dog','woof','None'],1,'Метод speak возвращает строку, а print её выводит.'],
 ['Как называется создание отдельного объекта класса?','pet = Dog()',['Наследование','Создание экземпляра','Импорт'],1,'Dog() создаёт экземпляр класса Dog.']]],
 ['Algorithms & Complexity','O(n)','#693aba',[
 ['Как растёт число операций линейного поиска в худшем случае?','for x in items:\n    if x == target:\n        break',['O(1)','O(log n)','O(n)'],2,'Если цели нет, проверяется каждый элемент.']]],
 ['Computer Architecture','CPU','#08786d',[
 ['Каково десятичное значение двоичного числа 1011?','1011₂ = 1×8 + 0×4 + 1×2 + 1×1',['9','11','13'],1,'Разряды имеют веса 8, 4, 2 и 1.'],
 ['Что обычно теряет данные при отключении питания?','CPU · RAM · SSD',['RAM','SSD','Файл на SSD'],0,'Оперативная память RAM энергозависима.']]],
 ['Databases & SQL','SQL','#a04372',[
 ['Какой запрос вернёт только пользователей с возрастом от 18 лет?','users(id, age)',['SELECT * FROM users;','SELECT * FROM users WHERE age >= 18;','SELECT * FROM users WHERE age < 18;'],1,'WHERE фильтрует строки по условию.'],
 ['Что возвращает COUNT(*) без GROUP BY?','SELECT COUNT(*) FROM users;',['Число строк','Сумму возрастов','Последний идентификатор'],0,'COUNT(*) считает все строки результата.']]],
 ['Networks & Security','NET','#2e6384',[
 ['Какая служба обычно сопоставляет доменное имя с IP-адресом?','example.com → IP',['DNS','USB','SQL'],0,'DNS позволяет получить IP-адрес по доменному имени.'],
 ['Что лучше защищает учётную запись при утечке пароля?','Выбери дополнительную меру защиты.',['Короткий пароль','Второй фактор входа','Тот же пароль везде'],1,'Второй фактор требует дополнительного подтверждения входа.']]],
 ['Computational Logic','∧ ∨','#a24c20',[
 ['Чему равно выражение?','(True and False) or True',['True','False','Ошибка'],0,'Скобки дают False, затем False or True даёт True.'],
 ['Какая операция истинна, только если истинны оба входа?','A = True, B = True',['OR','XOR','AND'],2,'AND требует истинности обоих входов.']]]
];
const dojoTracks=dojoTopics.map(([name,icon,color,rows],i)=>{
 const key='topic'+i;
 copy[key]=[["Python и ООП", "Python & OOP", "Python және ООБ"], ["Алгоритмы и сложность", "Algorithms & Complexity", "Алгоритмдер және күрделілік"], ["Архитектура компьютера", "Computer Architecture", "Компьютер архитектурасы"], ["Базы данных и SQL", "Databases & SQL", "Дерекқорлар және SQL"], ["Сети и безопасность", "Networks & Security", "Желілер және қауіпсіздік"], ["Вычислительная логика", "Computational Logic", "Есептеу логикасы"]][i];
 const ids=rows.map(([question,display,options,key,why],j)=>questions.push({topic:name,question,display,options,key,why,topicTranslation:[[["What does the code print?", "Код не шығарады?", "The speak method returns a string; print displays it.", "speak әдісі жолды қайтарады, print оны шығарады."], ["What is creating an individual object of a class called?", "Кластың жеке нысанын құру қалай аталады?", "Dog() creates an instance of Dog.", "Dog() Dog класының данасын құрады."]], [["How does linear search grow in the worst case?", "Сызықтық іздеудің ең нашар жағдайдағы күрделілігі қандай?", "Every element is checked if the target is absent.", "Ізделетін мән болмаса, әр элемент тексеріледі."]], [["What is binary 1011 in decimal?", "1011 екілік саны ондық жүйеде нешеге тең?", "Place values are 8, 4, 2 and 1.", "Разряд салмақтары 8, 4, 2 және 1."], ["What usually loses data when power is turned off?", "Қуат өшкенде әдетте не деректерді жоғалтады?", "RAM is volatile memory.", "RAM — энергияға тәуелді жад."]], [["Which query returns only users aged 18 or older?", "Қай сұрау тек 18 жастан асқан немесе 18 жастағы пайдаланушыларды қайтарады?", "WHERE filters rows by condition.", "WHERE жолдарды шарт бойынша сүзеді."], ["What does COUNT(*) without GROUP BY return?", "GROUP BY жоқ COUNT(*) нені қайтарады?", "COUNT(*) counts all result rows.", "COUNT(*) нәтиженің барлық жолын санайды."]], [["Which service maps a domain name to an IP address?", "Домен атауын IP мекенжайымен қай қызмет сәйкестендіреді?", "DNS resolves domain names to IP addresses.", "DNS домен атауы бойынша IP мекенжайын табады."], ["What better protects an account if its password leaks?", "Құпиясөз таралып кетсе, тіркелгіні не жақсы қорғайды?", "A second factor requires additional verification.", "Екінші фактор қосымша растауды талап етеді."]], [["What is the value of the expression?", "Өрнектің мәні қандай?", "The parentheses give False; False or True gives True.", "Жақша False береді, False or True нәтижесі True."], ["Which operation is true only when both inputs are true?", "Екі кіріс те ақиқат болғанда ғана қай амал ақиқат?", "AND requires both inputs to be true.", "AND екі кірістің де ақиқат болуын талап етеді."]]][i][j],topicGroup:i})-1);
 if(i===1)ids.unshift(0,1,2,8,9);
 return {key,get name(){return typeof pref === "undefined" ? name : t(key)},icon,color,ids};
});
let dojoSaved={}; try{dojoSaved=JSON.parse(localStorage.getItem(profilePrefix+'onboarding'))||{}}catch{}
const dojoPrefs={done:false,topics:[],methods:[],suit:'ninja',color:'#22D3EE',...dojoSaved};
const dojoMethods=['Решать задачи','Читать конспекты','Проверять себя карточками','Заниматься с ИИ-тренером'];
function persistDojo(){saveDojo();renderDojo();}
function saveDojo(){try{localStorage.setItem(profilePrefix+'onboarding',JSON.stringify(dojoPrefs))}catch{}}
function renderDojo(){
 state.suit=Object.hasOwn(byteSuits,dojoPrefs.suit)?dojoPrefs.suit:'ninja';
 state.bandColor=/^#[0-9a-f]{6}$/i.test(dojoPrefs.color)?dojoPrefs.color:'#22D3EE';
 document.querySelector('.dojo-symbol').innerHTML=getDojoByteSVG('front',{scene:'hero'});
 el('dojoTopics').innerHTML='<div class="sectionbar"><h2>My Informatics Topics</h2><button id="changeTopics" class="mark">⇄ Change topics</button></div><div class="topic-grid">'+[...dojoTracks].sort((a,b)=>Number(dojoPrefs.topics.includes(b.key))-Number(dojoPrefs.topics.includes(a.key))).map(x=>'<button class="topic-tile" data-topic="'+x.key+'" style="--topic:'+x.color+'"><strong>'+x.name+'</strong><span>Open · '+x.ids.length+'</span><i aria-hidden="true">'+escapeHtml(x.icon)+'</i></button>').join('')+'</div>';
 el('changeTopics').onclick=()=>showSurvey(false);
 document.querySelectorAll('[data-topic]').forEach(button=>button.onclick=()=>{const track=dojoTracks.find(x=>x.key===button.dataset.topic);openTopicDetail(track)});
 el('dojoTutor').innerHTML='<div class="dojo-feature"><div>'+getDojoByteSVG('study',{scene:'tutor'})+'</div><section><h2>'+t('aiName')+'</h2><p>Задай свой вопрос о коде или попроси объяснить тему.</p><button id="dojoTutorOpen" class="primary">'+t('aiQuestion')+'</button></section></div>';
 el('dojoTutorOpen').onclick=openTutor;
 el('dojoMascot').innerHTML='<div class="dojo-feature"><div>'+getDojoByteSVG('front',{scene:'wardrobe'})+'</div><section><h2>Настрой Bit</h2><label>Костюм <select id="byteSuit">'+Object.entries(byteSuits).map(([id,name])=>'<option value="'+id+'">'+name+'</option>').join('')+'</select></label> <label>Повязка <input id="byteColor" type="color"></label></section></div><div class="pose-list">'+['front','study','happy','thinking','navigating','sleeping'].map((pose,i)=>'<button class="mark" data-pose="'+pose+'">'+['Приветствие','Учёба','Радость','Размышление','Поиск','Сон'][i]+'</button>').join('')+'</div>';
 el('byteSuit').value=state.suit;el('byteColor').value=state.bandColor;
 const customize=(control,key)=>{const update=()=>{dojoPrefs[key]=control.value;saveDojo();state[key==='color'?'bandColor':key]=control.value;refreshMascots();};control.onchange=update;if(key==='color')control.oninput=update;};
 customize(el('byteSuit'),'suit');customize(el('byteColor'),'color');
 document.querySelectorAll('[data-pose]').forEach(b=>b.onclick=()=>document.querySelector('#dojoMascot .dojo-feature > div').innerHTML=getDojoByteSVG(b.dataset.pose,{scene:b.dataset.pose==='front'?'wardrobe':''}));
}
function showSurvey(first){
 const dialog=el('dojoIntro');
 const methods=new Set(dojoPrefs.methods),topics=new Set(dojoPrefs.topics);
 let step=first?0:2;
 function draw(){
  const sections=[['Добро пожаловать в BitBushido',[]],['Как хочешь учиться?',dojoMethods.map((x,i)=>[i,x])],['Что будешь изучать?',dojoTracks.map(x=>[x.key,x.name])]];
  const [title,items]=sections[step],set=step===1?methods:topics;
  dialog.innerHTML='<div class="intro-byte">'+getDojoByteSVG(['front','study','happy'][step],{scene:['welcome','onboarding','success'][step]})+'</div><h2 id="introTitle">'+title+'</h2>'+items.map(([id,label],i)=>'<label class="survey-choice"><input type="checkbox" value="'+i+'" '+(set.has(id)?'checked':'')+'>'+label+'</label>').join('')+'<div class="chat-actions">'+(step?'<button id="surveyAll" class="mark">Выбрать всё</button>':'')+'<button id="surveyNext" class="primary">'+(step===2?'Готово':'Продолжить')+'</button></div>';
  dialog.querySelectorAll('input').forEach(input=>input.onchange=()=>{const id=items[Number(input.value)][0];input.checked?set.add(id):set.delete(id)});
  if(step)el('surveyAll').onclick=()=>{items.forEach(([id])=>set.add(id));draw();el('surveyNext').focus()};
  el('surveyNext').onclick=()=>{if(step<2){step++;draw();dialog.querySelector('input').focus();return}
    dojoPrefs.done=true;dojoPrefs.topics=[...topics];dojoPrefs.methods=[...methods];dialog.close();persistDojo();el('changeTopics').focus();
  };
 }
 draw();dialog.showModal();
}



