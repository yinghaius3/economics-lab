export const KEY='economics-lab.v1'
export const empty=()=>({version:1,last:null,chapters:{},answers:{}})
export const intervals=[1,3,7,14]
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v)
const natural=n=>Number.isSafeInteger(n)&&n>=0
const validId=id=>/^[MA]\d{2}$/.test(id)
export function validate(d){
 const check=b=>{if(!b)throw Error('文件格式或记录值无效')}
 check(isObj(d)&&d.version===1&&isObj(d.chapters)&&isObj(d.answers))
 check(d.last===null||validId(d.last)&&Object.hasOwn(d.chapters,d.last))
 for(const [id,c] of Object.entries(d.chapters)){
  check(validId(id)&&isObj(c)&&natural(c.tab)&&c.tab<=4&&typeof c.star==='boolean'&&typeof c.done==='boolean'&&natural(c.visits)&&Array.isArray(c.vars)&&c.vars.length<=12&&c.vars.every(Number.isFinite))
  check(Array.isArray(c.seen)&&c.seen.every(i=>natural(i)&&i<=4))
  check(c.pred===null||natural(c.pred)&&c.pred<3)
 }
 for(const [key,a] of Object.entries(d.answers)){
  check(/^[MA]\d{2}-[1-9]\d?$/.test(key)&&Object.hasOwn(d.chapters,key.split('-')[0])&&isObj(a)&&natural(a.attempts)&&a.attempts>0&&natural(a.right)&&a.right<=a.attempts&&natural(a.choice)&&a.choice<3&&typeof a.ok==='boolean'&&natural(a.level)&&a.level<4&&natural(a.due)&&a.due<8640000000000000)
  check(a.ok?a.right>0:a.right<a.attempts&&a.level===0)
 }
 return d
}
export function chapter(d,id){
 return d.chapters[id]??={tab:0,seen:[],star:false,done:false,visits:0,vars:[],pred:null}
}
export function grade(d,key,choice,ok,t=Date.now()){
 const a=d.answers[key]
 const level=ok&&a?.ok&&a.due<=t?Math.min(3,a.level+1):ok&&a?.ok?a.level:0
 const due=ok&&a?.ok&&a.due>t?a.due:t+intervals[level]*86400000
 return d.answers[key]={choice,ok,attempts:(a?.attempts||0)+1,right:(a?.right||0)+Number(ok),level,due}
}
