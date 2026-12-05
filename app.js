'use strict';
const el = id => document.getElementById(id);
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(profilePrefix+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(profilePrefix+key,JSON.stringify(value)); } catch {}
}
const pref = {language:'ru',syntax:'Python',zoom:'100%',vision:false,...read('settings',{})};
for (const id of ['language','syntax','zoom']) {
  const control=el(id);
  if (![...control.options].some(o=>o.value===pref[id])) pref[id]=control.options[0].value;
  control.value=pref[id];
}
const stored=read('bookmarks',[]);
const bookmarks=new Set((Array.isArray(stored)?stored:[]).filter(i=>Number.isInteger(i)&&questions[i]));
const sessions=new Map();
const tracks={easy:[0,1,2],extra:[3,4],medium:[5,6,7,8,9],hard:[10,11,12,13,14],...courseTracks};
let active=null;
const t=key=>copy[key][['ru','en','kk'].indexOf(pref.language)];
function card(id) {
  const q=questions[id]; if(q.topicTranslation){const [en,kk,enWhy,kkWhy]=q.topicTranslation;return {...q,topic:t('topic'+q.topicGroup),question:pref.language==='en'?en:pref.language==='kk'?kk:q.question,why:pref.language==='en'?enWhy:pref.language==='kk'?kkWhy:q.why,options:q.options.map(ui),display:ui(q.display)};} if(q.localized)return {...q,...q.localized[pref.language]};
  if(pref.language==='ru') {
    const notes={9:' Индексы с нуля, обе границы включительны.',11:' Можно шагнуть на одну или две ступени и перепрыгнуть закрытую.',12:' Граф направленный.',13:' Можно пропускать элементы, сохраняя порядок.',14:' Вместимость — 7 кг. В каждой паре указаны вес в килограммах и ценность в очках. Каждый предмет доступен один раз.'};
    return {...q,question:q.question+(notes[id]||'')};
  }
  const translation=translations[pref.language]?.[id]; if(!translation)return q;
  const [topic,question,why,options=q.options]=translation;
  return {...q,topic,question,why,options};
}
function escapeHtml(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function applySettings(){
  document.documentElement.lang=pref.language;
  document.documentElement.style.setProperty('--size',parseInt(pref.zoom)/100);
  document.body.classList.toggle('accessible',pref.vision);
  el('vision').setAttribute('aria-pressed',String(pref.vision));
  document.title='BitBushido · '+t('heading');
  document.querySelectorAll('[data-t]').forEach(node=>node.textContent=t(node.dataset.t));
  active?render():buildCatalog();
}
for(const id of ['language','syntax','zoom']) el(id).onchange=()=>{
  pref[id]=el(id).value;save('settings',pref);applySettings();
};
el('vision').onclick=()=>{pref.vision=!pref.vision;save('settings',pref);applySettings()};
function round(ids){return {ids:[...ids],answers:[],selection:null,locked:false,finished:false}}
function newSession(id,ids){return {id,original:[...ids],history:[],round:round(ids)}}
function buttonLabel(id){
  const s=sessions.get(id);
  return t(s?(s.round.finished?'result':'resume'):'begin');
}
function buildCatalog(){
  el('levels').innerHTML=['easy','medium','hard'].map(id=>
    '<button class="track '+id+'" data-track="'+id+'"><span class="poster"><canvas aria-hidden="true"></canvas></span><span class="track-body"><b class="track-name">'+t(id)+'</b><span class="track-desc">'+t(id+'Desc')+'</span><span class="track-status"><b>'+buttonLabel(id)+'</b><span>'+t('sections')+'</span></span></span></button>'
  ).join('');
  document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>openCourse(b.dataset.track));
  el('savedStart').hidden=!bookmarks.size;
  el('savedStart').textContent='★ '+t('saved')+' · '+bookmarks.size;
  showDiagnosis(el('catalogCoach')); renderDojo();
  drawPosters();drawTerrain();
}
function openTrack(id,reviewIds){
  const ids=reviewIds??(id==='saved'?[...bookmarks]:tracks[id]);
  if(!ids.length)return;
  active=sessions.get(id)||newSession(id,ids);sessions.set(id,active);
  el('catalog').hidden=true;el('practice').hidden=false;
  render();el('title').focus();window.scrollTo(0,0);
}
function catalog(){
  if(active?.id==='saved' && active.original.join()!==[...bookmarks].join())sessions.delete('saved');
  active=null;el('practice').hidden=true;el('catalog').hidden=false;buildCatalog();el('levelHeading').focus();
}
function toggleBookmark(id){
  bookmarks.has(id)?bookmarks.delete(id):bookmarks.add(id);
  save('bookmarks',[...bookmarks]);
  if(active.id!=='saved')sessions.delete('saved');
  showBookmark(id);
}
function showBookmark(id){
  const b=el('bookmark'),on=bookmarks.has(id);
  b.textContent=(on?'★ ':'☆ ')+t(on?'remove':'add');b.setAttribute('aria-pressed',String(on));
}
function submit(){
  const r=active.round;
  if(r.locked||r.finished||r.selection===null)return;
  const id=r.ids[r.answers.length];
  const correct=r.selection===questions[id].key;
  if(correct)awardXP(id);
  recordLearning(id,correct,r.aiHelp||r.hints||0);
  r.answers.push(r.selection);r.locked=true;render();el('response').focus();
}
function next(){
  const r=active.round;
  if(!r.locked||r.finished)return;
  r.locked=false;r.selection=null;r.hints=0;r.aiHelp=false;delete r.lab;
  if(r.answers.length===r.ids.length){
    const missed=r.ids.filter((id,i)=>r.answers[i]!==questions[id].key);
    active.history.push({missed,total:r.ids.length,score:r.ids.length-missed.length});r.finished=true;
  }
  render();el('title').focus();
}
const label=n=>n?t('retry')+' '+n:t('first');
function render(){
  const r=active.round, index=r.answers.length-Number(r.locked);
  el('trackName').textContent=t(active.id);
  el('round').textContent=label(active.history.length-Number(r.finished));
  el('map').innerHTML=r.ids.map((id,i)=>{
    const current=i===index&&!r.finished,answered=i<r.answers.length;
    const status=answered?(r.answers[i]===questions[id].key?'correct':'wrong'):(current?'now':'later');
    return '<div class="row '+(current?'current':'')+'"><span>'+card(id).topic+'</span><small>'+t(status)+'</small></div>';
  }).join('');
  const score=r.answers.filter((v,i)=>questions[r.ids[i]].key===v).length;
  const history='<ul class="history">'+active.history.map((h,i)=>'<li><span>'+label(i)+'</span><b>'+h.score+' / '+h.total+'</b></li>').join('')+'</ul>';
  el('progress').innerHTML='<div class="stat">'+t('checked')+' <b>'+r.answers.length+' / '+r.ids.length+'</b></div><div class="meter">'+r.ids.map((_,i)=>'<i class="'+(i<r.answers.length?'done':'')+'"></i>').join('')+'</div>'+t('score')+' · '+score+(!r.finished?history:'');
  if(r.finished){
    const last=active.history.at(-1);
    el('task').innerHTML='<h2 id="title" tabindex="-1">'+t(last.missed.length?'done':'win')+'</h2><div class="result">'+last.score+' / '+last.total+'</div>'+history+'<div class="actions">'+(last.missed.length?'<button id="retry" class="primary">'+t('again')+'</button>':'')+'<button class="secondary" id="reset">'+t('restart')+'</button></div>';
    if(last.missed.length)el('retry').onclick=()=>{active.round=round(last.missed);render();el('title').focus()};
    if(active.id==='easy'&&!last.missed.length){
      const more=document.createElement('button');
      more.className='primary';more.textContent=t('more');more.onclick=()=>openTrack('extra');
      el('task').querySelector('.actions').prepend(more);
    }
    el('reset').onclick=()=>{active.history=[];active.round=round(active.original);render();el('title').focus()};
    const panel=document.createElement('section');
    panel.className='coach-card';el('task').append(panel);showDiagnosis(panel);
    return;
  }
  const id=r.ids[index],q=card(id),right=r.selection===q.key;
  el('task').innerHTML='<div class="qhead"><div class="kicker">'+t('question')+' '+(index+1)+' / '+r.ids.length+' · '+q.topic+'</div><button id="bookmark" class="mark"></button></div><h2 id="title" tabindex="-1">'+q.question+'</h2><div class="editor"><div class="filetab">● &nbsp; '+(q.display?q.topic:({Python:'main.py','C++':'main.cpp',JavaScript:'main.js'})[pref.syntax])+'</div><pre class="code"><code>'+escapeHtml(snippet(id,pref.syntax,q.options))+'</code></pre></div><div class="opts" role="radiogroup" aria-labelledby="title">'+q.options.map((o,i)=>'<label class="option"><input type="radio" name="answer" value="'+i+'" '+(r.selection===i?'checked ':'')+(r.locked?'disabled':'')+'><span>'+o+'</span></label>').join('')+'</div>'+
    (r.locked?'<div id="response" tabindex="-1" class="feedback '+(right?'':'wrong')+'"><b>'+t(right?'correct':'wrong')+'. </b>'+(!right?t('answer')+' — '+q.options[q.key]+'. ':'')+q.why+'</div>':'')+
    '<button id="act" class="primary" '+(r.selection===null?'disabled':'')+'>'+t(r.locked?(index===r.ids.length-1?'show':'next'):'check')+'</button><small class="source">'+(q.source?t('source')+' · <a target="_blank" rel="noopener" href="'+q.source[1]+'">'+q.source[0]+'</a>':id<3?t('case')+' · Co-Pilot 2026':t('original')+' · AlgoLab')+'</small>';
  if(!r.locked){const companion=document.createElement('div');companion.className='bit-practice-guide';companion.innerHTML=getDojoByteSVG('thinking',{scene:'practice'});el('task').querySelector('.qhead').prepend(companion);}
  showBookmark(id);el('bookmark').onclick=()=>toggleBookmark(id);
  if(!r.locked)mountHints(id,r);
  if(r.locked){
    const choices=el('task').querySelectorAll('.option');
    const markAnswer=(index,state,symbol)=>{
      const choice=choices[index];
      choice.classList.add('answer-'+state);
      const icon=document.createElement('b');
      icon.setAttribute('aria-hidden','true');
      icon.textContent=symbol;
      choice.querySelector('span').append(icon);
    };
    markAnswer(q.key,'correct','✓');
    if(!right)markAnswer(r.selection,'wrong','×');
  }
  if(r.locked) bitFeedback(el('response'),right);
  if(r.locked && id<3) mountLab(id,q,r);
  document.querySelectorAll('[name=answer]').forEach(input=>input.onchange=()=>{r.selection=Number(input.value);el('act').disabled=false});
  el('act').onclick=r.locked?next:submit;
}
el('savedStart').onclick=()=>openTrack('saved');
el('back').onclick=catalog;
function drawPosters(){
 document.querySelectorAll('.poster canvas').forEach((canvas,i)=>{
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(devicePixelRatio,2);
  canvas.width=w*scale;canvas.height=h*scale;
  const ctx=canvas.getContext('2d');
  ctx.scale(scale,scale);ctx.translate(w/2,h/2);
  ctx.scale(Math.min(w/120,1),Math.min(w/120,1));
  ctx.strokeStyle=getComputedStyle(canvas).color;ctx.lineWidth=1.2;
  for(let j=0;j<16;j++){
   ctx.beginPath();
   if(i===0){ctx.ellipse(0,0,40,15,j*Math.PI/16,0,2*Math.PI)}
   else if(i===1){ctx.save();ctx.translate((j-8)*2,(j-8)*1.8);ctx.rotate(-.54);ctx.rect(-27,-18,54,36);ctx.restore()}
   else{const y=(j-8)*4;const r=8+Math.pow(Math.abs(j-7.5)/7.5,1.5)*29;ctx.ellipse(0,y,r,r*.25,0,0,Math.PI*2)}
   ctx.stroke();
  }
 });
}
function drawTerrain(){
 const canvas=el('art'),w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;const g=canvas.getContext('2d');g.scale(d,d);
 for(let i=10;i<w;i+=13)for(let j=8;j<h;j+=13){g.fillStyle='#8d81a9';g.fillRect(i,j,1,1)}
 function point(x,y){const z=1.12*Math.exp(-((x-.12)**2/.15+(y+.13)**2/.25))+.55*Math.exp(-((x+.52)**2/.1+(y-.23)**2/.15))+.12*Math.sin(x*5+y*3);return [w*(.5+.30*x+.18*y),h*(.65+.14*y-.11*x-.38*z)]}
 for(let axis=0;axis<2;axis++)for(let i=0;i<=32;i++){g.beginPath();for(let j=0;j<=44;j++){const a=i/16-1,b=j/22-1,p=axis?point(a,b):point(b,a);j?g.lineTo(...p):g.moveTo(...p)}g.strokeStyle=axis?'rgba(62,37,111,.78)':'rgba(70,43,119,.52)';g.lineWidth=.8;g.stroke()}
}

applySettings();
window.addEventListener('resize',()=>{if(!active){drawTerrain();drawPosters()}});


el('dojoHome').onclick=()=>{ if(active) catalog(); else el('levelHeading').focus(); };
el('dojoCoach').onclick=()=>{ if(active) catalog(); el('catalogCoach').scrollIntoView({block:'nearest'}); el('catalogCoach').querySelector('button').focus({preventScroll:true}); };
el('dojoChat').onclick=openTutor;
if (!dojoPrefs.done) showSurvey(true);



startProfiles();

