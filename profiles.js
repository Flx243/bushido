'use strict';
function profileRead(key,fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}
}
const profiles=profileRead('dojo.accounts',[]);
const profileId=profileRead('dojo.activeProfile','guest');
const profilePrefix=profileId==='guest'?'algolab.':'algolab.profile.'+profileId+'.';
const currentProfile=profiles.find(p=>p.id===profileId);
const studyLog=profileRead(profilePrefix+'studyLog',{day:'',streak:0,solved:[]});
function saveStudyLog(){try{localStorage.setItem(profilePrefix+'studyLog',JSON.stringify(studyLog))}catch{}}
function localDay(date){return [date.getFullYear(),date.getMonth()+1,date.getDate()].join('-')}
function markVisit(now=new Date()){
 const today=localDay(now);
 if(studyLog.day===today)return;
 const yesterday=new Date(now);yesterday.setDate(now.getDate()-1);
 studyLog.streak=studyLog.day===localDay(yesterday)?studyLog.streak+1:1;
 studyLog.day=today;saveStudyLog();
}
function paintProfile(){
 markVisit();
 el('profileButton').textContent=currentProfile?.name||ui('Войти');
 el('streakCount').textContent='🔥 '+studyLog.streak;
 el('xpCount').textContent=studyLog.solved.length*10+' XP';
}
function awardXP(id){
 if(studyLog.solved.includes(id))return;
 studyLog.solved.push(id);saveStudyLog();paintProfile();
}

const normalizeLogin=s=>s.trim().normalize('NFKC').toLowerCase();
async function passwordDigest(password,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
 const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:Uint8Array.from(atob(salt),c=>c.charCodeAt(0)),iterations:600000},key,256);
 return btoa(String.fromCharCode(...new Uint8Array(bits)));
}
function startProfiles(){
 paintProfile();window.addEventListener('focus',paintProfile);
 const dialog=el('profileDialog'),form=el('authForm'),fields=form.elements,status=el('profileError');
 let mode='login';
 const find=(list,name)=>list.find(p=>normalizeLogin(p.name)===normalizeLogin(name));
 function modeTo(value){
  mode=value;form.reset();status.textContent='';
  const signup=value==='register',legacy=value==='upgrade';
  form.hidden=value==='signed';el('authNav').hidden=legacy||value==='signed';
  el('logout').hidden=!currentProfile||legacy;
  el('loginTab').setAttribute('aria-pressed',String(!signup));el('registerTab').setAttribute('aria-pressed',String(signup));
  el('repeatLabel').hidden=!signup&&!legacy;fields.repeat.required=signup||legacy;
  fields.password.autocomplete=signup||legacy?'new-password':'current-password';
  fields.login.readOnly=legacy;if(legacy)fields.login.value=currentProfile.name;
  el('authSubmit').textContent=legacy?ui('Сохранить пароль'):signup?ui('Зарегистрироваться'):ui('Войти');
  if(legacy)status.textContent=ui('Задай пароль для прежнего профиля. Твой прогресс сохранится.');
  if(value==='signed')status.textContent=ui('Выполнен вход: ')+currentProfile.name;
 }
 function enter(id){localStorage.setItem('dojo.activeProfile',JSON.stringify(id));location.reload()}
 el('loginTab').onclick=()=>modeTo('login');el('registerTab').onclick=()=>modeTo('register');
 el('profileButton').onclick=()=>{modeTo(currentProfile?(currentProfile.hash?'signed':'upgrade'):'login');dialog.showModal()};
 el('logout').onclick=()=>enter('guest');
 fields.login.oninput=()=>{status.textContent=mode==='register'&&find(profileRead('dojo.accounts',[]),fields.login.value)?ui('Этот логин уже занят.'):''};
 form.onsubmit=async e=>{
  e.preventDefault();if(el('authSubmit').disabled)return;
  const name=fields.login.value.trim(),password=fields.password.value,operation=mode;
  if(!name){status.textContent=ui('Введите логин.');return}
  el('authSubmit').disabled=true;
  async function submit(){
   const list=profileRead('dojo.accounts',[]),account=find(list,name);
   if(operation==='login'&&account&&!account.hash){
    fields.repeat.required=true;el('repeatLabel').hidden=false;fields.password.autocomplete='new-password';
    if(!fields.repeat.value){status.textContent=ui('Это прежний профиль. Для первого входа задай и повтори новый пароль.');return}
   }else if(operation==='login'){
    if(!account||await passwordDigest(password,account.salt)!==account.hash){status.textContent=ui('Неверный логин или пароль.');return}
    enter(account.id);return;
   }
   if(operation==='register'&&account){status.textContent=ui('Этот логин уже занят.');return}
   if(password.length<8){status.textContent=ui('Используй пароль длиной от 8 символов.');return}
   if(password!==fields.repeat.value){status.textContent=ui('Пароли не совпадают.');return}
   const salt=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
   const hash=await passwordDigest(password,salt);
   const updated={name,id:account?.id||crypto.randomUUID(),salt,hash};
   const latest=profileRead('dojo.accounts',[]),match=find(latest,name);
   if(match&&(operation==='register'||match.hash)){status.textContent=ui('Этот логин уже занят.');return}
   localStorage.setItem('dojo.accounts',JSON.stringify([...latest.filter(p=>p.id!==updated.id),updated]));
   enter(updated.id);
  }
  try{if(navigator.locks)await navigator.locks.request('dojo-account-write',submit);else await submit()}
  catch{status.textContent=ui('Не удалось сохранить или открыть аккаунт в этом браузере.')}
  finally{el('authSubmit').disabled=false}
 };
}
