export function rotations(rate, ms){
  return rate*ms/1000
}
export function degrees(turns){
  return (turns-Math.floor(turns))*360
}
export function ticks(rate, ms=100){
  const n=rotations(rate,ms)
  return Array.from({length:Math.floor(n)},(_,i)=>100*(i+1)/n)
}
export function select(rows, query, project, category){
  const normal=s=>s.toLowerCase().replaceAll('−','-')
  const term=normal(query.trim())
  return rows.filter(r=>(!project||r.project===project)&&(!category||r.category===category)&&
   normal([r.what,r.project,r.event,r.date,r.mark,r.explanation].join(' ')).includes(term))
}
