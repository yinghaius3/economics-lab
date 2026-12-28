import {harbor} from './harbor.js'
import course from './course.js'
import {concepts,frontier} from './concepts.js'
import {KEY,chapter,empty,validate,grade} from './store.js'
import {logo,icon,landscape} from './art.js'
import {challenges} from './challenges.js'
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const lessons=Object.fromEntries(course.map(c=>[c.id,c]))
const questions=course.flatMap(c=>c.quiz.map((q,i)=>({key:c.id+'-'+(i+1),c,q,i})))
const comparisons=new Map()
function restore(raw){
 const d=validate(JSON.parse(raw))
 for(const o of questions){
  const a=d.answers[o.key]
  if(a&&a.ok!==(a.choice===o.q[2]))throw Error('答案不匹配')
 }
 for(const c of course){
  const state=d.chapters[c.id]
  if(!state)continue
  if(state.done&&!byId(c).every(o=>d.answers[o.key]))throw Error('已完成章节缺少作答')
  if(state.vars.length&&(state.vars.length!==c.controls.length||state.vars.some((x,i)=>{
   const [,min,max,step]=c.controls[i]
   return x<min||x>max||!Number.isInteger((x-min)/step)
  })))throw Error('实验条件无效')
 }
 return d
}
function byId(c){return questions.filter(o=>o.c===c)}
const tabs=['建立直觉','理解机制','探索边界','章节测验','核心概念']
const sequence=[0,4,1,2,3]
let data=empty(),blocked=false,ready=false,notice='',timer,mode='due',round=null,backup,stored=null
try{
 stored=localStorage.getItem(KEY)
 if(stored!==null)data=restore(stored)
}catch{blocked=true;notice='本地存储不可用或旧记录异常，暂不覆盖。请导出记录并检查浏览器设置。'}
function toast(text){
 $('#toast').textContent=text
 clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3200)
}
function save(){
 try{
  if(blocked)throw Error()
  if(localStorage.getItem(KEY)!==stored){
   notice='另一页面已更新记录。本页暂停写入，请导出需要保留的进度后刷新。'
   toast(notice)
   return
  }
  const json=JSON.stringify(data)
  localStorage.setItem(KEY,json)
  stored=json
 }catch{notice='记录暂时只在本页有效，请在离开前导出备份。';toast(notice)}
}
const entry=c=>chapter(data,c.id)
const answer=o=>data.answers[o.key]
const byChapter=byId
const finished=()=>course.filter(c=>entry(c).done).length
const queue=kind=>questions.filter(o=>answer(o)&&(kind==='wrong'?!answer(o).ok:kind==='due'?answer(o).due<=Date.now():true)).sort((a,b)=>answer(a).due-answer(b).due)
const date=t=>new Date(t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
const href=(c,i=entry(c).tab)=>'#'+c.id+'/'+i
const num=c=>c.id.slice(1)
const btn=(act,label,cls='primary')=>`<button class="${cls}" data-act="${act}">${label}</button>`
const link=(path,label,cls='primary')=>`<a href="${path}" class="${cls}">${label}</a>`
const iconBtn=(act,name,symbol,on=false)=>`<button data-act="${act}" aria-label="${name}" class="iconbtn" ${symbol==='star'?'aria-pressed="'+on+'"':''}>${icon(symbol,22,on)}</button>`
function header(page){
 $('header').innerHTML=`<div class="bar"><a href="#home" class="brand">${logo}<span>经济学实验室<small>ECONOMICS LAB</small></span></a><nav aria-label="主导航">${[['home','课程'],['review','复习'],['star','收藏'],['me','我的']].map(([id,l])=>`<a href="#${id}" ${page===id?'aria-current="page"':''}>${icon(id)}${l}${id==='review'&&queue('due').length?'<b>'+queue('due').length+'</b>':''}</a>`).join('')}</nav></div>`
}
function rows(items){
 return `<div class="rows">${items.map(c=>{
 const s=entry(c)
 return `<a class="row" href="${href(c)}"><span class="tile tone${Number(num(c))%6}">${icon(c.id,27)}</span><span class="rowtxt"><small>${books[c.id[0]][0]} · 第 ${num(c)} 章${s.visits?'　·　'+(s.done?'已完成':'学习中'):''}</small><strong>${c.title}</strong></span>${s.star?icon('star',17,true):''}<span class="ring ${s.done?'full':s.visits?'part':''}" aria-label="${s.done?'已完成':s.visits?'学习中':'未开始'}">${s.done?icon('check',15):''}</span>${icon('more',17)}</a>`
 }).join('')}</div>`
}
const books={M:['上册','微观经济学','个人、企业与市场'],A:['下册','宏观经济学','国家、货币与世界']}
function home(){
 const volume=location.hash==='#macro'?'A':location.hash==='#micro'?'M':lessons[data.last]?.id[0]||'M'
 const items=course.filter(c=>c.id[0]===volume),book=books[volume]
 const last=items.find(c=>c.id===data.last),c=last&&!entry(last).done?last:items.find(c=>!entry(c).done)||last||items[0],done=items.filter(c=>entry(c).done).length
 const split=c.hook.replace('，','，<wbr>')
 return `<div class="volumes" role="navigation" aria-label="选择分册">${Object.entries(books).map(([k,b])=>`<a href="#${k==='A'?'macro':'micro'}" ${k===volume?'aria-current="page"':''}>${b[0]} · ${b[1]}</a>`).join('')}</div>
 <section class="hero">${volume==='A'?harbor():landscape()}<div class="heroText"><div class="eyebrow"><i></i>${entry(c).visits?'上次学习':'从这里开始'}　/　第 ${num(c)} 章</div><h1>${split}</h1>${link(href(c),(entry(c).visits?'继续学习':'开始学习')+icon('next'))}</div></section>
 <section class="catalog"><div class="between"><div><div class="eyebrow">${book[0]}　 /　 ${book[2]}</div><h2>${book[1]}</h2></div><div class="progress"><b>${done}</b> / ${items.length} 章已完成<progress value="${done}" max="${items.length}"></progress></div></div>${rows(items)}</section>`
}
const sections=items=>items.map(([h,p])=>`<section class="prose"><h3>${h}</h3><p>${p}</p></section>`).join('')
function predict(c){
 const [q,opts,right,why]=c.prediction,v=entry(c).pred
 return `<section class="predict"><small>先猜一猜 · 不计入测验</small><h3>${q}</h3>${opts.map((t,i)=>btn('pred:'+i,t,'option '+(v===i?'chosen':'')+(v!==null&&i===right?' correct':''))).join('')}${v!==null?`<p role="status"><b>${right===v?'猜对了':'再想一步'}。</b>${why}</p>`:''}</section>`
}
function vals(c){
 const s=entry(c)
 return s.vars=c.controls.map(([,min,max,step,initial],i)=>{
 const n=s.vars[i]
 return n>=min&&n<=max&&Number.isInteger((n-min)/step)?n:initial
 })
}
function plot(c){
 const {graph,stats,note}=c.calc(vals(c))
 return `<div class="graph">${graph}</div><div class="stats">${stats.map(([name,v])=>`<div><small>${name}</small><strong>${v}</strong></div>`).join('')}</div><p class="note">${note}</p>`
}
function control([name,min,max,step,,u,labels],i,v){
 if(labels)return `<fieldset><legend>${name}</legend><div class="segments">${labels.map((l,j)=>`<button data-act="set:${i}-${j+min}" aria-pressed="${v===j+min}">${l}</button>`).join('')}</div></fieldset>`
 return `<label><span class="between">${name}<output>${v+u}</output></span><input aria-label="${name}" data-var="${i}" type="range" min="${min}" max="${max}" step="${step}" value="${v}" style="--p:${(v-min)/(max-min)*100}%"></label>`
}
function taskState(c){
 return challenges[c.id][1](vals(c))?'✓ 已达成，试着解释原因':'调整上方条件，检验你的判断'
}
function refreshLab(c){
 $('#feedback').innerHTML=plot(c)
 if(c.compare)$('#compare').innerHTML=compare(c)
 if($('#task-state'))$('#task-state').textContent=taskState(c)
}
function compare(c){
 const base=comparisons.get(c.id)
 if(!base)return btn('pin','固定当前方案，开始对照','light')
 const {label,items,hint}=c.compare(base,vals(c))
 return `<small>对照方案 · 本页有效</small><p>${label}</p>
 <table><caption>方案对照（${c.compareUnit||"元"}）</caption><thead><tr><th>项目</th><th>对照</th><th>当前</th><th>变化</th></tr></thead><tbody>
 ${items.map(([k,a,b,d])=>`<tr><th scope="row">${k}</th><td>${a}</td><td>${b}</td><td>${d>0?'+':''}${d}</td></tr>`).join('')}
 </tbody></table><p>${hint}</p><div class="actions">${btn('pin','改用当前方案','text')}${btn('unpin','结束对照','text')}</div>`
}
function lab(c){
 const v=vals(c)
 const switches=c.presets?`<div class="presets">${c.presets.map(([name],i)=>btn('preset:'+i,name,'light')).join('')}</div>`:''
 const task=tab===1&&challenges[c.id]?`<section class="task"><small>试着做到 · 不计分</small><p>${challenges[c.id][0]}</p><b role="status" id="task-state">${taskState(c)}</b><details><summary>查看推演</summary><p>${challenges[c.id][2]}</p></details></section>`:''
 return `<aside class="lab"><div class="between"><small>动手实验　/　假设情境</small>${iconBtn('reset','重置实验','reset')}</div><h3>${c.lab}</h3><div class="unit">${c.unit}</div>${switches}<div id="feedback" aria-live="polite">${plot(c)}</div><div class="controls">${c.controls.map((def,i)=>control(def,i,v[i])).join('')}</div>${c.compare?'<div id="compare">'+compare(c)+'</div>':''}${task}</aside>`
}
function lesson(c,t){
 const pos=sequence.indexOf(t),before=sequence[pos-1],after=sequence[pos+1]
 const s=entry(c)
 let body=''
 if(t===0)body=`<p class="lead">${c.lead}</p><div id="prediction">${predict(c)}</div>${lab(c)}<section class="take"><h3>${c.tag}</h3><p>${c.idea}</p></section>`
 if(t===1)body=`<div class="mission"><small>实验任务</small><p>${c.mission}</p></div>${lab(c)}${sections(c.mechanism)}${sections([['换个场景',c.field]])}<div class="take"><h3>容易踩的坑</h3><p>${c.trap}</p></div>`
 if(t===2)body=sections(c.edges)+`<div class="take"><small>回到开头</small><h3>${c.hook}</h3><p>${c.idea}</p></div>`
 if(t===2){
  const refs=course.filter(o=>[c.related,c.also].includes(o.id)||[o.related,o.also].includes(c.id))
  if(refs.length)body+='<section class="prose"><h3>跨册阅读</h3>'+refs.map(o=>link(href(o,0),o.id+' · '+o.title+icon('next'),'text')).join('')+'</section>'
  if(c.source)body+='<p class="source"><a target="_blank" rel="noopener noreferrer" href="'+c.source[1]+'">延伸阅读 · '+c.source[0]+' ↗</a>（需联网）</p>'
 }
 if(t===3)body=quiz(c)
 if(t===4)body=concepts(c)
 return `<article class="lesson"><div class="between topline">${link('#home',icon('back')+'课程目录','text')}${iconBtn('star',s.star?'取消收藏':'收藏章节','star',s.star)}</div>
 <div class="eyebrow">${books[c.id[0]][1]}　 /　 第 ${num(c)} 章</div><h1>${c.hook}</h1><div class="subtitle">${c.title}　·　假设案例</div>
 <div class="tabs">${sequence.map(i=>`<a href="${href(c,i)}" ${i===t?'aria-current="page"':''}>${tabs[i]}</a>`).join('')}</div>
 <div class="body ${t<2?'withLab':''}">${body}</div>
 ${after!==undefined?`<div class="foot">${pos?link(href(c,before),icon('back')+tabs[before],'text'):''}${link(href(c,after),(t===1?'选读 · ':'')+tabs[after]+icon('next'))}</div>`:''}</article>`
}
function quiz(c){
 if(!round){
 let list=byChapter(c).filter(o=>!answer(o))
 if(!list.length)return summary(c)
 round={list,i:0}
 }
 return question()
}
function summary(c){
 const n=byChapter(c).filter(o=>answer(o)?.ok).length,s=entry(c),next=course[course.indexOf(c)+1]
 return `<div class="summary"><small>章节测验 · 每题最近一次作答</small><h2>${n} / ${c.quiz.length} 题正确</h2><p>${n<c.quiz.length?'答错的题已收入错题本。':'本章全部答对。'}下次复习时间可在复习页查看。</p><div class="actions">${!s.done?btn('finish','标记本章完成 '+icon('check')):link(next?href(next):'#home',next?(c.id==='M12'?'进入下册 ':'下一章 ')+icon('next'):'返回目录')}${btn('redo','重新测验','light')}${link('#review','去复习','text')}</div></div>${byChapter(c).map(o=>`<details><summary>${answer(o).ok?'✓':'×'}　${o.q[0]}</summary><p>你的选择为「${o.q[1][answer(o).choice]}」。正确答案为「${o.q[1][o.q[2]]}」。${o.q[3]}</p></details>`).join('')}`
}
function question(){
 const {list,i,pick}=round,o=list[i],[q,opts,right,why]=o.q,revealed=pick!==undefined
 return `<div class="question"><div class="between"><small>${o.c.id}　·　${o.c.title}</small><small>${i+1} / ${list.length}</small></div><progress max="${list.length}" value="${i+Number(revealed)}"></progress><h3>${q}</h3>
 ${opts.map((opt,j)=>`<button data-act="pick:${j}" class="option ${revealed&&j===right?'correct':pick===j?'wrong':''}" ${revealed?'disabled':''}><b>${'ABC'[j]}</b>${opt}${revealed&&j===right?' ✓':pick===j?' ×':''}</button>`).join('')}
 ${revealed?`<div class="take" role="status"><h3>${pick===right?'回答正确':'正确答案为 '+ 'ABC'[right]}</h3><p>${why}</p><small>下次复习　${date(answer(o).due)}</small></div>${btn('next',(i+1===list.length?'查看结果':'下一题')+icon('next'))}`:''}</div>`
}
function review(){
 const list=queue(mode)
 return `<section class="narrow"><div class="eyebrow">REVIEW</div><h1>复习</h1>${round?question()+btn('quit','退出练习','text'):`
 <div class="tabs">${[['due','到期'],['wrong','错题本'],['all','全部记录']].map(([k,l])=>btn('mode:'+k,l+' '+queue(k).length,mode===k?'active':'')).join('')}</div>
 ${list.length?btn('practice',mode==='wrong'?'重练错题':'开始复习')+`<div class="records">${list.map(o=>`<button data-act="item:${o.key}"><small>${o.c.id} · ${answer(o).ok?'答对':'答错'}　下次 ${date(answer(o).due)}</small>${o.q[0]}</button>`).join('')}</div>`:`<p class="empty">${mode==='wrong'?'目前没有错题。':mode==='due'?'目前没有到期的题目。':'答过的测验题会出现在这里。'}${mode==='due'&&queue('all').length?' 下次复习在 '+date(answer(queue('all')[0]).due)+'。':''}</p>`}
 <details open><summary>复习时间怎样安排？</summary><p>首次作答后隔 1 天复习。到期答对，间隔依次延至 3、7、14 天，之后维持 14 天。答错即进入错题本，间隔回到 1 天。重练答对移出错题本，提前答对不延后原定时间。每天按 24 小时计算。</p></details>`}</section>`
}
function me(){
 const records=queue('all').map(answer),sum=k=>records.reduce((n,a)=>n+a[k],0)
 return `<section class="narrow"><div class="eyebrow">MY LAB</div><h1>我的学习</h1><div class="metrics">${[['已完成章节',finished()],['答过的题目',records.length],['累计作答',sum('attempts')],['累计答对',sum('right')]].map(([k,v])=>`<div><strong>${v}</strong><small>${k}</small></div>`).join('')}</div><p>统计包含重练。章节测验答完后，可自行标记完成。</p>
 ${lessons[data.last]?'<h3>上次学习</h3>'+rows([lessons[data.last]]):''}
 <h3>学习数据</h3><p>记录保存在本浏览器和站点。清除浏览数据、更换设备或更换网址前，请导出 JSON 文件。导入将替换当前记录。</p><div class="actions">${btn('export',icon('save')+'导出备份')}${btn('import',icon('upload')+'导入记录','light')}<input type="file" hidden accept=".json,application/json" id="file"></div><p id="importStatus" role="status"></p>
 <h3>安装与离线</h3><p id="offline">${offline()}</p><p>在手机浏览器的分享或菜单中选择“添加到主屏幕”或“安装应用”。离线前请确认上方显示已就绪。安装入口由浏览器提供。</p><small>经济学实验室　·　合订本 2.0　·　全课程使用假设案例</small></section>`
}
function offline(){return ready?'离线资源已就绪，可断网学习。':'离线资源尚未就绪。请通过 HTTPS 或 localhost 打开，并保持联网。'}
let current,tab,prev=''
function render(reset=false){
 if(reset)$('#toast').textContent=''
 const [page,t]=location.hash.slice(1).split('/')
 current=lessons[page]?.id?lessons[page]:null
 tab=['0','1','2','3','4'].includes(t)?Number(t):0
 if(reset)round=null
 if(current&&reset){
  const s=entry(current)
  if(prev!==page)s.visits++
  s.tab=tab;data.last=page
  if(!s.seen.includes(tab))s.seen.push(tab)
  save()
 }
 prev=page
 header(current||page==='micro'||page==='macro'?'home':page||'home')
 document.title=(current?current.title+' · ':'')+'经济学实验室'
 const stars=course.filter(c=>entry(c).star)
 main.innerHTML=(notice?'<p role="alert">'+notice+'</p>':'')+(current?lesson(current,tab):page==='review'?review():page==='star'?`<section class="narrow"><div class="eyebrow">SAVED</div><h1>我的收藏</h1>${stars.length?rows(stars):'<p class="empty">在章节右上角点按书签，即可收藏该章。</p>'+link('#home','浏览课程')}</section>`:page==='me'?me():home())
 if($('#ppf'))try{
  const v=localStorage.getItem(KEY+'.ppf')
  if(v!==null&&/^[0-6]$/.test(v)){
   $('#ppf').value=v
   $('#ppf').style.setProperty('--p',Number(v)/6*100+'%')
   $('#frontier').innerHTML=frontier(Number(v))
  }
 }catch{}
 if(reset){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function rerenderQuiz(){
 render()
 const target=$('.question')||$('.summary')
 if(target){target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'})}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [act,arg]=b.dataset.act.split(':'),c=current,s=c&&entry(c)
 switch(act){
 case 'star':s.star=!s.star;save();b.outerHTML=iconBtn('star',s.star?'取消收藏':'收藏章节','star',s.star);toast(s.star?'已收藏本章':'已取消收藏');break
 case 'pred':s.pred=Number(arg);save();$('#prediction').innerHTML=predict(c);break
 case 'set':{
  const [i,v]=arg.split('-').map(Number)
  s.vars[i]=v
  b.parentElement.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
  refreshLab(c)
  save();break
 }
 case 'reset':s.vars=[];$('.lab').outerHTML=lab(c);save();break
 case 'preset':s.vars=[...c.presets[arg][1]];$('.lab').outerHTML=lab(c);save();break
 case 'pin':comparisons.set(c.id,[...vals(c)]);$('#compare').innerHTML=compare(c);break
 case 'unpin':comparisons.delete(c.id);$('#compare').innerHTML=compare(c);break
 case 'finish':s.done=true;save();rerenderQuiz();toast('本章已完成');break
 case 'redo':round={list:byChapter(c),i:0};rerenderQuiz();break
 case 'mode':mode=arg;render();break
 case 'quit':round=null;render(true);break
 case 'practice':case 'item':round={list:arg?questions.filter(o=>o.key===arg):queue(mode),i:0};rerenderQuiz();break
 case 'pick':{
  if(round.pick!==undefined)return
  const o=round.list[round.i]
  round.pick=Number(arg)
  grade(data,o.key,round.pick,round.pick===o.q[2]);save()
  $('.question').outerHTML=question()
  $('.question .primary').focus({preventScroll:true})
  $('.question .take').scrollIntoView({block:'nearest'});break
 }
 case 'next':
  round.i++;delete round.pick
  if(round.i===round.list.length){
   round=null
   if(!c){render(true);toast('本轮练习已完成');break}
  }
  rerenderQuiz();break
 case 'export':{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.download='economics-lab-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);break
 }
 case 'import':$('#file').click();break
 case 'cancel':dialog.close();break
 case 'confirm':
  try{
   const json=JSON.stringify(backup)
   localStorage.setItem(KEY,json)
   stored=json
   comparisons.clear()
   data=backup;blocked=false;notice='';dialog.close();render(true);toast('已恢复学习记录')
  }catch{dialog.close();toast('存储失败，原记录已保留')}
  break
 }
})
main.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='ppf'){
  el.style.setProperty('--p',el.valueAsNumber/6*100+'%')
  $('#frontier').innerHTML=frontier(el.valueAsNumber)
  try{localStorage.setItem(KEY+'.ppf',el.value)}catch{}
  return
 }
 if(!el.hasAttribute('data-var'))return
 const i=Number(el.dataset.var),v=el.valueAsNumber,[,min,max,,,unit,labels]=current.controls[i]
 entry(current).vars[i]=v
 el.previousElementSibling.querySelector('output').textContent=labels?labels[v-min]:v+unit
 el.style.setProperty('--p',(v-min)/(max-min)*100+'%')
 refreshLab(current)
 save()
})
main.addEventListener('change',async e=>{
 if(e.target.id!=='file')return
 const file=e.target.files[0];if(!file)return
 e.target.value=''
 try{
  if(file.size>2000000)throw Error()
  const d=restore(await file.text())
  if(!$('#importStatus'))return
  backup=d
  dialog.innerHTML=`<h3>替换学习记录？</h3><p>备份含 ${Object.keys(d.answers).length} 道题的记录。将覆盖当前学习数据，建议先导出本机备份。</p><div class="actions">${btn('cancel','取消','light')}${btn('confirm','确认替换')}</div>`
  dialog.showModal()
 }catch{if($('#importStatus'))$('#importStatus').textContent='无法导入。请检查备份格式与版本，原记录未变。'}
})
window.addEventListener('hashchange',()=>render(true))
window.addEventListener('storage',event=>{
 if((event.key===KEY||event.key===null)&&event.newValue!==stored){
  notice='另一页面已更新记录。本页暂停写入，请导出需要保留的进度后刷新。'
  toast(notice)
 }
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden||round)return
 if(location.hash==='#review')render()
})
// Remember reading position separately so scrolling never overwrites quiz data.
const positionKey=KEY+'.position'
function remember(){
 if(!current||tab===3)return
 try{sessionStorage.setItem(positionKey,JSON.stringify([current.id,tab,scrollY]))
 if(localStorage.getItem(KEY)===stored)localStorage.setItem(positionKey,sessionStorage.getItem(positionKey))}catch{}
}
window.addEventListener('pagehide',remember)
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember()})
const last=lessons[data.last]
if(!location.hash&&last&&!entry(last).done)history.replaceState(null,'',href(last))
history.scrollRestoration='manual'
render(true)
try{
 const [id,layer,y]=JSON.parse(localStorage.getItem(positionKey)||'[]')
 if(current?.id===id&&layer===tab&&Number.isFinite(y))window.scrollTo(0,y)
}catch{}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;if($('#offline'))$('#offline').textContent=offline()}).catch(()=>{})
