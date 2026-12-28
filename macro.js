import {svg,txt,ink,gold,blue,round,line,point,result} from './draw.js'
export {ink,gold,blue,round,result}
const lines=s=>s.trim().split(/\r?\n/).map(l=>l.trim().split('|'))
const question=([q,a,b,c,i,why])=>[q,[a,b,c],Number(i),why]
export function unit(d){
 const [challenge,answer]=d.goal
 const target=d.target
 return {...d,quiz:lines(d.quiz).map(question),prediction:question(d.guess.split('|')),
  mechanism:lines(d.mechanism),edges:lines(d.edges),notes:[d.focus,...d.terms.trim().split(/\r?\n/).map(l=>l.trim()),d.table],
  challenge:[challenge,v=>v.every((n,i)=>n===target[i]),answer]}
}
// Signed quantities use one zero and one unit scale. Label and sign repeat the direction.
export function balance(rows,scale){
 const max=Math.max(scale,...rows.map(([,n])=>Math.abs(n)))
 const axis=rows.some(([,n])=>n<0)?159:95
 return svg(rows.map(([l,n])=>l+' '+round(n)).join('，'),rows.map(([l,n,c],i)=>{
 const w=n*(axis===159?73:158)/max,y=i*36+4
 return txt(0,y+16,l,ink,'start')+'<rect rx="3" x="'+(axis+Math.min(w,0))+'" y="'+y+'" width="'+Math.abs(w)+'" height="22" fill="'+(c||(n<0?gold:ink))+'"/>'+txt(339,y+16,round(n),ink,'end')
 }).join('')+line(axis,1,axis,rows.length*36,'#89998e',false,1),rows.length*36)
}
export function plane(xTitle,yTitle,[x0,x1,y0,y1],series,marker){
 const X=x=>42+273*(x-x0)/(x1-x0),Y=y=>175-139*(y-y0)/(y1-y0)
 let g=txt(4,15,yTitle,ink,'start')+txt(322,211,xTitle,ink,'end')
 for(const y of [y0,y0<0&&y1>0?0:(y0+y1)/2,y1])g+=txt(37,Y(y)+4,round(y),ink,'end')+line(42,Y(y),315,Y(y),'#bacbc3',true,1)

 for(const x of (x0===0&&x1===3?[0,1,2,3]:[x0,(x0+x1)/2,x1]))g+=txt(X(x),192,round(x))
 series.forEach(([l,ps],i)=>{
 const c=[ink,gold,blue][i]
 g+=txt(138+72*i,15,l,c)
 for(let k=1;k<ps.length;k++)g+=line(X(ps[k-1][0]),Y(ps[k-1][1]),X(ps[k][0]),Y(ps[k][1]),c,i===2,i===2?1.7:2.6)
 })
 if(marker){const [x,y]=marker; g+=line(X(x),Y(y),X(x),175,blue,true,1)+point(X(x),Y(y),blue)}
 return svg(xTitle+'与'+yTitle+'，'+series.map(s=>s[0]).join('、')+(marker?'，标记点 '+marker.map(round).join('，'):''),g,215)
}
export const pathOf=(n,f)=>Array.from({length:n+1},(_,t)=>[t,f(t)])
export const pct=x=>round(x)+'%'
export const shift=(v)=>v>0?'增加 '+round(v):v<0?'减少 '+round(-v):'不变'
