'use strict';
const experiments = [
  {initial:3, choices:[0,3,8], label:'inputX'},
  {initial:4, choices:[0,1,4,6], label:'inputN'},
  {initial:70, choices:[69,70,71], label:'inputScore'}
];
function lessonCode(id, syntax, options, value=experiments[id].initial) {
  const py=syntax==='Python',cpp=syntax==='C++';
  const print=expr=>py?'print('+expr+')':cpp?'std::cout << '+expr+' << "\\n";':'console.log('+expr+');';
  const variable=(name,n)=>(py?'':cpp?'int ':'let ')+name+' = '+n+(py?'':';');
  if(id===0) return [variable('x',value),'x = x + 2'+(py?'':';'),print('x')].join('\n');
  if(id===1){
    const header=py?'for i in range('+value+'):':'for ('+(cpp?'int':'let')+' i = 0; i < '+value+'; ++i) {';
    return [header,'    '+print('"signal"'),...(py?[]:['}'])].join('\n');
  }
  const yes=print(JSON.stringify(options[0])),no=print(JSON.stringify(options[1]));
  return [variable('score',value),py?'if score >= 70:':'if (score >= 70) {','    '+yes,py?'else:':'} else {','    '+no,...(py?[]:['}'])].join('\n');
}
// The trace follows the visible statements of the three fixed lessons.
function lessonTrace(id,value,options){
  if(id===0)return [
    {line:0,vars:'x = '+value,out:[]},
    {line:1,vars:'x = '+(value+2),out:[]},
    {line:2,vars:'x = '+(value+2),out:[String(value+2)]}
  ];
  if(id===2){
    const vars='score = '+value,pass=value>=70;
    return [{line:0,vars,out:[]},{line:1,vars:vars+' · '+value+' ≥ 70 '+(pass?'✓':'✗'),out:[]},
      {line:pass?2:4,vars,out:[options[pass?0:1]]}];
  }
  const frames=[],out=[];
  for(let i=0;i<value;i++){
    frames.push({line:0,vars:'i = '+i,out:[...out]});
    out.push('signal');
    frames.push({line:1,vars:'i = '+i,out:[...out]});
  }
  frames.push({line:0,vars:t('stopped'),out:[...out]});
  return frames;
}
function mountLab(id,q,round){
  const spec=experiments[id];
  const state=round.lab??={value:spec.initial,index:0,open:false};
  const details=document.createElement('details');
  details.className='lab';
  details.innerHTML='<summary>'+t('lab')+'</summary><p>'+t('labHelp')+'</p><label class="lab-input">'+t(spec.label)+' <select id="labValue">'+spec.choices.map(n=>'<option>'+n+'</option>').join('')+'</select></label><div class="trace-code" id="traceCode"></div><div class="trace-state" aria-live="polite"><div><small>'+t('memory')+'</small><samp id="traceVars"></samp></div><div><small>'+t('output')+'</small><samp id="traceOut"></samp></div></div><div class="stepper"><button id="prevStep" class="mark">'+t('prevStep')+'</button><span id="traceCount"></span><button id="nextStep" class="mark">'+t('nextStep')+'</button></div>';
  el('response').after(details);
  details.open=state.open;details.ontoggle=()=>{state.open=details.open};
  const select=el('labValue');
  select.value=String(state.value);
  function update(){
    const frames=lessonTrace(id,state.value,q.options);
    const frame=frames[state.index];
    el('traceCode').innerHTML=lessonCode(id,pref.syntax,q.options,state.value).split('\n').map((line,i)=>
      '<div class="trace-line '+(i===frame.line?'current':'')+'"><span aria-hidden="true">'+(i+1)+'</span><code>'+escapeHtml(line)+'</code></div>').join('');
    el('traceVars').textContent=frame.vars;
    el('traceOut').textContent=frame.out.length?frame.out.join('\n'):t('silent');
    el('traceCount').textContent=t('step')+' '+(state.index+1)+' / '+frames.length+' · '+t('line')+' '+(frame.line+1);
    el('prevStep').disabled=state.index===0;
    el('nextStep').disabled=state.index===frames.length-1;
  }
  select.onchange=()=>{state.value=Number(select.value);state.index=0;update()};
  el('prevStep').onclick=()=>{state.index--;update()};
  el('nextStep').onclick=()=>{state.index++;update()};
  update();
}
