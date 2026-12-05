'use strict';
// Translate remaining fixed interface labels, not learner content or conversation history.
const fixedUI = new Set(['profileDialog','topicDialog','dojoIntro','dojoTopics','dojoTutor','dojoMascot','advancedPage']);
function translateUI(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){
  if(n.parentElement?.closest('script,style,textarea,#chatLog,code,pre'))continue;
  const original=n.nodeValue, trimmed=original.trim();let next=ui(trimmed);
  if(next===trimmed){for(const sep of [' · ','⇄ ']){if(trimmed.includes(sep)){next=trimmed.split(sep).map(ui).join(sep);break;}}}
  if(next!==trimmed)n.nodeValue=original.replace(trimmed,next);
 }
 root.querySelectorAll('[title],[aria-label],[placeholder]').forEach(e=>{for(const a of ['title','aria-label','placeholder'])if(e.hasAttribute(a)){const v=e.getAttribute(a),w=ui(v);if(v!==w)e.setAttribute(a,w);}});
}
let queued=false;
function refreshUI(){queued=false;for(const id of fixedUI){const node=el(id);if(node)translateUI(node);}for(const id of ['streakCount','xpCount']){const node=el(id);node.title=ui(node.title);}}
const observer=new MutationObserver(()=>{if(!queued){queued=true;requestAnimationFrame(refreshUI);}});
for(const id of fixedUI)observer.observe(el(id),{childList:true,subtree:true,characterData:true});
el('language').addEventListener('change',()=>{paintProfile();refreshUI();});refreshUI();
