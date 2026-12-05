'use strict';
Object.assign(copy,{
 aiName:["Bit — ИИ-тренер", "Bit — AI tutor", "Bit — ЖИ жаттықтырушы"],aiClose:['Закрыть','Close','Жабу'],
 aiQuestion:['Твой вопрос','Your question','Сұрағың'],aiSend:['Отправить','Send','Жіберу'],aiYou:['Ты','You','Сен'],
 aiHint:['С какой строки начать разбор?','Which line should I start with?','Талдауды қай жолдан бастаймын?'],
 aiPlan:['Что мне потренировать дальше?','What should I practise next?','Келесіде нені жаттықтыруым керек?'],
 aiThinking:['Тренер готовит ответ…','The tutor is thinking…','Жаттықтырушы жауап дайындап жатыр…'],
 aiShare:["Вопрос, история диалога, текущая задача и результаты обучения передаются внешнему ИИ-сервису.", "Your question, conversation, current task and learning results are sent to an external AI service.", "Сұрақ, диалог, ағымдағы есеп және оқу нәтижелері сыртқы ЖИ қызметіне жіберіледі."],
 aiStart:["Открой сайт по его веб-адресу для общения с ИИ.", "Open the website at its web address to use the tutor.", "ЖИ пайдалану үшін сайттың веб-мекенжайын аш."],
 aiKey:["ИИ временно недоступен. Обратись к администратору.", "AI temporarily unavailable. Contact the administrator.", "ЖИ уақытша қолжетімсіз. Әкімшіге хабарлас."],
 aiQuota:["Лимит запросов исчерпан. Попробуй позже.", "Request limit reached. Try again later.", "Сұрау лимиті таусылды. Кейін қайтала."],
 aiFail:['Ответ не получен. Проверь подключение и попробуй отправить ещё раз.','No reply received. Check the connection and try sending again.','Жауап келмеді. Байланысты тексеріп, қайта жібер.'],
 aiEmpty:["Ответ пуст. Попробуй переформулировать вопрос.", "Empty response. Try rephrasing your question.", "Жауап бос. Сұрақты басқаша қой."],
 aiModel:["ИИ временно недоступен. Попробуй позже.", "AI temporarily unavailable. Try again later.", "ЖИ уақытша қолжетімсіз. Кейін қайтала."],
 aiRequest:["Не удалось обработать запрос. Попробуй позже.", "Could not process the request. Try again later.", "Сұрауды өңдеу мүмкін болмады. Кейін қайтала."],
 aiBusy:['Сервер уже обрабатывает запрос. Попробуй ещё раз через несколько секунд.','The server is processing another request. Try again shortly.','Сервер басқа сұрауды өңдеп жатыр. Сәлден соң қайтала.']
});
const chatSessions=new Map();
let chatView=null;
function currentChat(){
  const round=active?.round;
  const id=round&&!round.finished?round.ids[round.answers.length-Number(round.locked)]:null;
  const task=id===null?null:card(id);
  const profile=coachProfile();
  const context={
    language:pref.language,syntax:pref.syntax,
    track:active?t(active.id):null,
    task:task?{topic:task.topic,question:task.question,code:snippet(id,pref.syntax,task.options),options:task.options,
      checked:round.locked,...(round.locked?{chosen:task.options[round.selection],explanation:task.why}:{})}:null,
    results:{distinct:learning.size,demonstrated:profile.best?.level??null,byLevel:profile.rows,
      needsPractice:profile.weak.map(i=>card(i).topic),corrected:profile.fixed.map(i=>card(i).topic),
      recommended:profile.weak.length?'review errors':profile.next}
  };
  const key=[pref.language,pref.syntax,active?.id??'catalog',id??'summary'].join('/');
  if(!chatSessions.has(key))chatSessions.set(key,{turns:[],draft:'',pending:'',error:''});
  return {context,round,id,state:chatSessions.get(key)};
}
function showChatLog(){
  const {state}=chatView;
  const header=el('chatDialog').querySelector('.chat-head');
  if(header){let avatar=header.querySelector('.bit-chat-avatar');if(!avatar){avatar=document.createElement('div');avatar.className='bit-chat-avatar';header.prepend(avatar);}bitSetScene(avatar,state.pending?'thinking':state.error?'sad':state.turns.length?'study':'front',state.pending?'chat-wait':state.error?'chat-error':state.turns.length?'chat-reply':'chat');}
  const log=el('chatLog');
  log.replaceChildren();
  const messages=state.pending?[...state.turns,{role:'user',text:state.pending}]:state.turns;
  for(const m of messages){
    const bubble=document.createElement('article'),who=document.createElement('b'),text=document.createElement('p');
    bubble.className='bubble '+m.role;who.textContent=m.role==='user'?t('aiYou'):'Bit';
    text.textContent=m.text;bubble.append(who,text);log.append(bubble);
  }
  log.scrollTop=log.scrollHeight;
  const local=location.protocol==='file:';
  el('chatInput').disabled=local||Boolean(state.pending);
  el('chatIdea').disabled=el('chatInput').disabled;
  el('chatSend').disabled=el('chatInput').disabled||!el('chatInput').value.trim();
  el('chatStatus').textContent=t(local?'aiStart':state.pending?'aiThinking':state.error||'aiShare');
}
function openTutor(){
  chatView=currentChat();
  const {context,state}=chatView;
  el('chatContext').textContent=(context.task?.topic??t('progress'))+' · '+context.syntax;
  el('chatIdea').textContent=t(context.task&&!context.task.checked?'aiHint':'aiPlan');
  el('chatInput').value=state.draft;
  el('chatDialog').showModal();showChatLog();
  if(!el('chatInput').disabled)el('chatInput').focus();
}
document.getElementById('openChat').onclick=openTutor;
document.getElementById('closeChat').onclick=()=>el('chatDialog').close();
document.getElementById('chatInput').oninput=()=>{
  chatView.state.draft=el('chatInput').value;
  el('chatSend').disabled=!el('chatInput').value.trim();
};
document.getElementById('chatIdea').onclick=()=>{
  chatView.state.draft=el('chatIdea').textContent;
  el('chatInput').value=chatView.state.draft;el('chatSend').disabled=false;el('chatInput').focus();
};
document.getElementById('chatForm').onsubmit=async event=>{
  event.preventDefault();
  const view=chatView,{state,round,id}=view;
  const context=currentChat().context;
  const text=el('chatInput').value.trim();
  if(!text||state.pending||location.protocol==='file:')return;
  state.pending=text;state.error='';el('chatInput').value='';showChatLog();
  const user={role:'user',text};
  try{
    const reply=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({context,turns:[...state.turns.slice(-8),user]}),signal:AbortSignal.timeout(50000)});
    const data=await reply.json();
    if(!reply.ok||typeof data.answer!=='string'){
      state.error=({key:'aiKey',credentials:'aiKey',model:'aiModel',request:'aiRequest',quota:'aiQuota',busy:'aiBusy',empty:'aiEmpty'})[data.error]||'aiFail';
    }else{
      state.turns.push(user,{role:'model',text:data.answer});state.draft='';
      if(round&&!round.finished&&!round.locked&&round.ids[round.answers.length]===id)round.aiHelp=true;
    }
  }catch{state.error='aiFail'}
  finally{
    state.pending='';
    if(state.error)state.draft=text;
    if(chatView?.state===state){
      el('chatInput').value=state.draft;showChatLog();
      if(el('chatDialog').open)el('chatInput').focus();
    }
  }
};
