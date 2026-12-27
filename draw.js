export const svg=(label,body,h=206)=>`<svg viewBox="0 0 340 ${h}" role="img" aria-label="${label}" class="plot">${body}</svg>`
export const ink='#155f52',gold='#b85024',blue='#3f63a1'
export const line=(x,y,X,Y,c=ink,dash=false,w=2.6)=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" ${dash?'stroke-dasharray="5 4"':''}/>`
export const point=(x,y,c=ink)=>`<circle cx="${x}" cy="${y}" r="5" stroke="white" stroke-width="2" fill="${c}"/>`
export const txt=(x,y,t,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c}" font-size="13" font-weight="600">${t}</text>`
export const round=n=>Number(n.toFixed(2))
export function bars(rows,limit=1){
 const max=Math.max(...rows.map(r=>Math.abs(r[1])),limit)
 return svg(rows.map(([l,n])=>l+' '+round(n)).join('，'),rows.map(([l,n,c=ink],i)=>{
 const y=12+i*44,v=Math.abs(n)*153/max
 return txt(6,y+17,l,c,'start')+`<rect x="103" y="${y}" width="153" height="23" fill="#ebeee8" rx="4"/><rect x="103" y="${y}" width="${v}" height="23" rx="4" fill="${c}"/>`+txt(331,y+17,round(n),c,'end')
 }).join(''),rows.length*44+5)
}
export const result=(graph,stats,note)=>({graph,stats,note})
