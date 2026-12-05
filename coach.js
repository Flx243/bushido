'use strict';

// The two hints deliberately stop before the answer. Each row follows the bank's stable question ID.
const hints = {
 ru:[
  ['Прочитай строки сверху вниз. Запиши x после первого присваивания.','В правой части x + 2 подставь старое значение x. Полученное число запишется в x до вызова печати.'],
  ['Раздели код на заголовок цикла и команду вывода. Сколько раз выполняется команда за один проход?','Выпиши значения i, начиная с нуля. Остановись перед верхней границей и поставь по одной отметке за каждую печать.'],
  ['Раздели знак ≥ на два случая: «больше» и «равно».','Сначала проверь условие для 69, затем для 70. Проследи, к какому выводу ведёт истинная ветка.'],
  ['Посмотри на тип значений. С числами знак + выполняет сложение.','Разложи 27 на десятки и единицы. Прибавь к 19 сначала десятки, затем единицы.'],
  ['Подпиши позицию каждого цвета, начиная с нуля.','Число в квадратных скобках — индекс. Найди цвет с такой подписью.'],
  ['Посчитай длину слова и сравни её с порогом сокращения.','Оставь крайние буквы на местах. В середину впиши количество только тех букв, которые убрал.'],
  ['Проверь остаток от деления каждого элемента на 2.','Веди столбец s: если остаток нулевой, прибавь элемент. Иначе перенеси прежнюю сумму.'],
  ['Нарисуй стопку и клади новые буквы сверху.','После каждого удаления зачёркивай только последнюю добавленную букву, которая ещё в стеке.'],
  ['Какая префиксная сумма включает все элементы до пятого включительно?','Убери из неё сумму элементов, стоящих строго до третьего. Проверь границы на маленьком списке.'],
  ['Начни с индексов 0 и 6. Посчитай середину с округлением вниз.','Сравни значение в середине с 14. Исключи проверенный индекс и пересчитай середину оставшегося интервала.'],
  ['Сначала рассади самые большие неделимые группы.','Посмотри, в какую машину поместится пара. Для доказательства минимума проверь, можно ли обойтись одной машиной меньше.'],
  ['Создай таблицу от 0 до 6. Для старта запиши один способ, для закрытой ступени — ноль.','Для каждой открытой ступени сложи числа способов на двух предыдущих. Прыжок через закрытую ступень разрешён.'],
  ['Выпиши все пути из A в D, соблюдая направление стрелок.','Кроме путей из двух рёбер проверь путь через обе промежуточные вершины. Сравни суммы весов.'],
  ['Подпоследовательность можно собрать с пропусками, но переставлять числа нельзя.','Для каждой позиции запиши длину лучшей цепочки, которая здесь заканчивается. Продлевай только цепочки с меньшим последним числом.'],
  ['Для каждой пары предметов отдельно посчитай вес и ценность.','Сравни допустимые пары с лучшим одиночным предметом. Проверь, помещаются ли три самых лёгких предмета.']
 ],
 en:[
  ['Read the statements in order. Write down x just after its first assignment.','Use the old x on the right of x + 2. Store the new value before printing.'],
  ['Separate the loop header from its output statement. How many times does one iteration print?','List the values of i from zero up to, but excluding, the upper bound. Mark each print.'],
  ['Read ≥ as two possibilities: greater than, or equal to.','Try the condition with 69 and then with 70. Follow the output of the true branch.'],
  ['Check the data types. The + operator adds two numbers.','Split 27 into tens and units. Add each part to 19.'],
  ['Label the colours with indices starting at zero.','Match the index inside the brackets to its colour.'],
  ['Count the letters and compare the length with the abbreviation threshold.','Keep the outside letters and count only the letters you remove.'],
  ['Check the remainder when each element is divided by two.','Keep a running total. Add a number only if its remainder is zero.'],
  ['Sketch a pile and add new letters on top.','For each removal cross out the most recently added letter still in the pile.'],
  ['Which prefix contains all elements through the fifth?','Subtract the prefix strictly before the third element. Check the boundary with a short list.'],
  ['Start with indices 0 and 6. Round the midpoint down.','Compare the middle value with 14. Exclude the tested position and find the new midpoint.'],
  ['Seat the largest indivisible groups first.','Find a car that fits the pair. To prove a minimum, consider whether one fewer car could work.'],
  ['Make a table from 0 through 6. The start has one way and the blocked step has zero.','For each open step add the counts at the previous two steps. You may jump over the blocked one.'],
  ['List the routes from A to D following the edge directions.','Besides two-edge paths, check the path through both intermediate vertices. Compare total weights.'],
  ['You may skip numbers, but their order is fixed.','For each position find the best sequence ending there. Extend only sequences with a smaller last number.'],
  ['Calculate both weight and value for each pair.','Compare feasible pairs with the best single item. Check whether the three lightest items fit together.']
 ],
 kk:[
  ['Жолдарды ретімен оқы. Алғашқы меншіктеуден кейінгі x мәнін жаз.','x + 2 өрнегіне x-тің бұрынғы мәнін қой. Нәтиже экранға шығарудан бұрын x-ке жазылады.'],
  ['Циклдің тақырыбы мен шығару командасын ажырат. Бір айналымда команда неше рет орындалады?','i мәндерін нөлден бастап жаз. Жоғарғы шекке жетпей тоқта. Әр шығару үшін бір белгі қой.'],
  ['≥ белгісі екі жағдайды қамтиды: үлкен немесе тең.','Шартты алдымен 69, кейін 70 үшін тексер. Шарт ақиқат болғанда қандай тармақ орындалады?'],
  ['Мәндердің түріне қара. + амалы екі санды қосады.','27 санын ондық пен бірлікке жікте. Екі бөлікті 19-ға кезекпен қос.'],
  ['Әр түстің индексін нөлден бастап жаз.','Тік жақшадағы индекске сәйкес түсті тап.'],
  ['Әріптерді санап, сөздің ұзындығын қысқарту шегімен салыстыр.','Шеткі екі әріпті қалдыр. Ортаға тек алынып тасталған әріптердің санын жаз.'],
  ['Әр санды екіге бөлгендегі қалдықты тексер.','Аралық қосындыны жазып отыр. Қалдық нөл болғанда ғана санды қос.'],
  ['Стекті үйінді түрінде сыз. Жаңа әріпті үстіне қой.','Әр алу кезінде стекте қалған әріптердің ең соңғы қосылғанын сыз.'],
  ['Бесінші элементке дейінгі сандардың барлығы қай префикске кіреді?','Одан үшінші элементтің алдындағы элементтер қосындысын азайт. Шекараны шағын тізіммен тексер.'],
  ['0 және 6 индекстерінен баста. Ортаңғы индексті төмен қарай дөңгелекте.','Ортадағы мәнді 14-пен салыстыр. Тексерілген индексті алып тастап, қалған аралықтың ортасын тап.'],
  ['Алдымен ең үлкен бөлінбейтін топтарды отырғыз.','Екі адамдық топқа қай көлікте орын барын тексер. Ең аз санды дәлелдеу үшін бір көлік кем болса не болатынын қара.'],
  ['0-ден 6-ға дейін кесте құр. Бастапқы басқышқа бір, жабық басқышқа нөл жаз.','Әр ашық басқыш үшін алдыңғы екі басқыштың мәндерін қос. Жабық басқыштан секіріп өтуге болады.'],
  ['Қырлардың бағытын сақтап, A-дан D-ға баратын жолдарды жаз.','Екі қырлы жолдармен қатар екі аралық төбеден өтетін жолды да тексер. Салмақ қосындыларын салыстыр.'],
  ['Сандарды өткізіп жіберуге болады, бірақ реті өзгермейді.','Әр орында аяқталатын ең ұзын тізбекті тап. Соңғы саны кіші тізбектерді ғана ұзарт.'],
  ['Әр жұптың салмағы мен ұпайын бөлек есепте.','Сиятын жұптарды ең құнды жалғыз затпен салыстыр. Ең жеңіл үш заттың бірге сыятынын тексер.']
 ]
};
Object.assign(copy,{
 review:['Повторение тем','Topic review','Тақырыптарды қайталау'],
 guide:['Учебный тренер','Study coach','Оқу жаттықтырушысы'],
 askHint:['С чего начать?','Where do I start?','Неден бастаймын?'],
 secondHint:['Как проверить рассуждение?','How can I check my reasoning?','Ойымды қалай тексеремін?'],
 hint:['Подсказка','Hint','Кеңес'],
 warming:['Собираем первые результаты','Gathering your first results','Алғашқы нәтижелер жиналуда'],
 rule:['Для подтверждения уровня нужны минимум 3 разные задачи этого уровня и не менее двух третей верных ответов с первой попытки без подсказок.','A level needs at least 3 distinct questions at that level, with two thirds or more correct on the first try without hints.','Деңгейді растау үшін сол деңгейден кемінде 3 түрлі есеп шығарып, кемінде үштен екісіне бірінші ретте кеңессіз дұрыс жауап беру керек.'],
 evidence:['С первой попытки без подсказок','First try without hints','Бірінші ретте кеңессіз'],
 practiceMore:['Есть темы для закрепления','More practice will help','Бекітуді қажет ететін тақырыптар бар'],
 assessed:['Подтверждённый уровень','Demonstrated level','Расталған деңгей'],
 weak:['Повторить после ошибки','Revisit after an error','Қатеден кейін қайталау'],
 fixed:['Уже исправлено','Corrected since','Түзетілгені'],
 practiceWeak:['Потренировать эти темы','Practise these topics','Осы тақырыптарды қайталау'],
 tryLevel:['Открыть уровень','Open level','Деңгейді ашу'],
 suggested:['Следующий шаг','Next step','Келесі қадам']
});
// One entry per distinct question, including answers from repeats or bookmarks.
const learning = new Map(profileRead(profilePrefix+'learning',[]));
function recordLearning(id,correct,usedHints){
  const previous=learning.get(id);
  learning.set(id,{
    independentFirst:previous?previous.independentFirst:correct&&!usedHints,
    hadError:!correct||Boolean(previous?.hadError),
    latestCorrect:correct
  });
  save('learning',[...learning]);
}
function coachProfile(){
  const levels=['easy','medium','hard'];
  const rows=levels.map(level=>{
    const ids=courseSections[level].flatMap(s=>s.ids).filter(id=>learning.has(id));
    return {level,total:ids.length,independent:ids.filter(id=>learning.get(id).independentFirst).length};
  });
  const best=rows.filter(r=>r.total>=3&&3*r.independent>=2*r.total).at(-1);
  const weak=[],fixed=[];
  for(const [id,entry] of learning){
    if(!entry.latestCorrect)weak.push(id);
    else if(entry.hadError)fixed.push(id);
  }
  const next=best?levels[Math.min(levels.indexOf(best.level)+1,2)]:'easy';
  return {rows,best,weak,fixed,next};
}
function showDiagnosis(panel){
  const {rows,best,weak,fixed,next}=coachProfile();
  const title=best?t('assessed')+' · '+t(best.level):rows.some(r=>r.total>=3)?t('practiceMore'):t('warming');
  const evidence=rows.filter(r=>r.total).map(r=>'<li>'+t(r.level)+' <b>'+r.independent+' / '+r.total+'</b></li>').join('');
  const topicList=(label,ids)=>ids.length?'<p class="coach-topics"><b>'+t(label)+'</b> · '+ids.map(id=>card(id).topic).join(', ')+'</p>':'';
  panel.innerHTML='<div class="eyebrow">'+t('guide')+'</div><h2>'+title+'</h2><p>'+t('rule')+'</p>'+
    (evidence?'<div class="coach-metrics"><small>'+t('evidence')+'</small><ul>'+evidence+'</ul></div>':'')+
    topicList('weak',weak)+topicList('fixed',fixed);
  const button=document.createElement('button');
  button.className='secondary';

  button.textContent=weak.length?t('practiceWeak'):t('tryLevel')+' · '+t(next);
  button.onclick=()=>{
    if(weak.length){
      // Start a fresh drill when the selected topics change.
      const last=sessions.get('review');
      if(!last||last.round.finished||last.original.join()!==weak.join())sessions.delete('review');
      openTrack('review',weak);
    }else{

      openCourse(next);
    }
  };
  panel.append(button);
}
function mountHints(id,r){
  if(!hints[pref.language][id])return;
  const box=document.createElement('section');
  box.className='coach-hints';
  el('task').querySelector('.editor').after(box);
  function draw(){
    const n=r.hints||0;
    box.innerHTML='';
    if(n){
      const heading=document.createElement('strong');
      heading.textContent=t('guide');box.append(heading);
      const list=document.createElement('ol');
      for(const hint of hints[pref.language][id].slice(0,n)){
        const li=document.createElement('li');li.textContent=hint;list.append(li);
      }
      list.tabIndex=-1;box.append(list);
    }
    if(n<2){
      const button=document.createElement('button');button.className='mark';
      button.textContent=(n?'':t('guide')+' · ')+t(n?'secondHint':'askHint');
      button.onclick=()=>{r.hints=n+1;draw();box.querySelector('ol').focus({preventScroll:true})};box.append(button);
    }
  }
  draw();
}




