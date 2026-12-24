import {$,el,link,format,date,optionList,filterList,choose,download,setHash} from './ui.mjs'
import {rotations,degrees,ticks,select} from './model.mjs'
const payload=await fetch('./results.json').then(r=>r.json())
const data=payload.records.slice().sort((a,b)=>b.date.localeCompare(a.date))
const clocks=data.filter(d=>d.spin).sort((a,b)=>a.spin-b.spin)
const sides=['a','b']
let running=false, frame, t=100, pair
function pause(){
  cancelAnimationFrame(frame)
  running=false
  $('play').textContent=t>=100?'▶ Play slowly':'▶ Continue'
}
function draw(time){
  t=time
  $('scrub').value=t
  $('clock').textContent=format(t,1)+' ms'
  sides.forEach((k,i)=>{
    const turns=rotations(pair[i].spin,t)
    $(k+k).textContent=format(turns,2)+' turns'
    $('d'+k).style.transform='rotate('+degrees(turns)+'deg)'
    $('t'+k).style.setProperty('--pct',t+'%')
  })
}
function compare(ids){
  pause()
  pair=choose(ids,clocks,payload.pair).map(id=>clocks.find(c=>c.id===id))
  sides.forEach((k,i)=>{
    const row=pair[i]
    $(k).value=row.id
    $('f'+k).textContent=row.spin+' turns/s · '+format(1000/row.spin)+' ms/turn'
    $('s'+k).textContent='AEI · '+date(row.date)+' ↗'
    $('s'+k).href=row.source
    $('t'+k).replaceChildren(...ticks(row.spin).map(p=>{const x=el('i');x.style.left=p+'%';return x}))
  })
  const speed=pair[0].spin>pair[1].spin?[0,1]:[1,0]
  const [fast,slow]=speed.map(i=>pair[i])
  $('ratio').textContent=fast.spin===slow.spin?'Same star, same clock. Pick another star to compare.':fast.what+' rotates '+format(fast.spin/slow.spin)+' times as fast as '+slow.what+'.'
  const hash='compare='+pair.map(c=>c.id).join(',')
  $('perma').href='#'+hash
  setHash(hash)
  draw(100)
  pause()
}
for (const k of sides){
  optionList($(k),clocks.map(c=>[c.id,c.what]))
  $(k).onchange=()=>compare(sides.map(id=>$(id).value))
}
$('fast').onclick=()=>compare([clocks[0].id,clocks.at(-1).id])
$('twins').onclick=()=>compare(['j1035','j1744'])
$('reset').onclick=()=>compare(payload.pair)
$('play').onclick=()=>{
  if(running){pause();return}
  const start=performance.now()-(t>=100?0:t)*150
  running=true
  $('play').textContent='Ⅱ Pause'
  function update(now){
    draw(Math.max(0,Math.min(100,(now-start)/150)))
    if(t>=100)pause()
    else frame=requestAnimationFrame(update)
  }
  frame=requestAnimationFrame(update)
}
$('scrub').oninput=e=>{draw(Number(e.target.value));pause()}
filterList($('project'),data.map(r=>r.project),'All projects')
filterList($('type'),data.map(r=>r.category),'All results')
function show(r,jump=false,sync=true){
  const box=$('story');box.replaceChildren()
  for(const b of $('list').children)b.setAttribute('aria-pressed',String(b.dataset.row===r?.id))
  if(!r){
    box.append(el('h3','No matching records'),el('p','Clear the filters or search a shorter label.'))
    if(sync)setHash('archive')
    return
  }
  if(sync)setHash('story='+r.id)
  const jumpLink=el('a','Record link')
  jumpLink.href='#story='+r.id
  box.append(el('div',date(r.date)+' · '+r.project,'eyebrow'),el('h3',r.event),el('b',r.mark),el('strong',r.what),el('p',r.explanation))
  const tools=el('div',null,'tools')
  const sourceLabel=r.source.includes('mpg.de')?'Albert Einstein Institute':r.source.includes('berkeley')?'Berkeley News':r.source.includes('arxiv')?'Research paper':'Journal paper · PDF'
  tools.append(link(sourceLabel,r.source),jumpLink)
  if(r.spin){
    const b=el('button','Compare this pulsar')
    b.onclick=()=>{compare([r.id,r.id===pair[1].id?clocks.find(x=>x.id!==r.id).id:pair[1].id]);$('comparison').scrollIntoView();$('a').focus({preventScroll:true})}
    tools.append(b)
  }
  if(r.id==='seti'){
    tools.append(link('Explore a separate radio survey in Star Listen','https://coolcode.ca/starlisten/'))
  }
  box.append(tools)
  if(jump){box.focus({preventScroll:true});box.scrollIntoView({block:'nearest'})}
}
function browse(id,sync=true){
  const shown=select(data,$('query').value,$('project').value,$('type').value)
  $('count').textContent=shown.length+' of '+data.length+' records'
  $('list').replaceChildren(...shown.map(r=>{
    const b=el('button')
    b.dataset.row=r.id
    b.append(el('small',r.date.slice(0,4)+' · '+r.project+' / '+r.category),el('span',r.event))
    b.onclick=()=>show(r,true)
    return b
  }))
  const fields=['date','project','category','event','mark','what','explanation','source']
  download($('csv'),'spare-cycles',fields,shown.map(row=>fields.map(f=>row[f])))
  const row=shown.find(r=>r.id===id)||shown[0]
  show(row,false,sync)
  const focus=$('list').querySelector('[aria-pressed="true"]')
  $('list').scrollTop=focus?Math.max(0,focus.getBoundingClientRect().top-$('list').getBoundingClientRect().top+$('list').scrollTop-5):0
}
$('query').oninput=$('project').onchange=$('type').onchange=()=>browse()
function clear(){$('query').value=$('project').value=$('type').value=''}
$('clear').onclick=()=>{clear();browse()}
function route(){
  const hash=new URLSearchParams(location.hash.slice(1))
  clear()
  compare(hash.get('compare')?.split(','))
  browse(hash.get('story'),hash.has('story'))
  if(hash.has('story'))$('story').scrollIntoView({block:'center'})
}
window.addEventListener('hashchange',()=>{if(/^#(story|compare)=/.test(location.hash))route()})
route()
document.body.dataset.ready='true'
