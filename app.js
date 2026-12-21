const $=s=>document.querySelector(s)
const icon=name=>`<svg class="icon" aria-hidden="true"><use href="icons.svg#${name}"/></svg>`
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function shift(d,i){const date=new Date(d);date.setDate(date.getDate()+i);return date}
const format=(d,options)=>d.toLocaleDateString('de-DE',options)
const time=m=>m<60?m+' Min.':Math.floor(m/60)+' Std.'+(m%60?' '+m%60+' Min.':'')
const sum=list=>list.reduce((n,t)=>n+t.minutes,0)
const palette=[
 ['#6951c5','#ece6ff','calculator'],['#176db2','#dcedff','languages'],['#bd610e','#ffebce','landmark'],
 ['#247958','#daf3df','leaf'],['#aa4480','#ffe2f2','code-xml'],['#ab4b47','#ffe5de','book-open']]
function color(s){
 const index=[/mathe/i,/engl|span|franz/i,/geschichte|brc/i,/bio|vwl/i,/informatik/i,/deutsch/i].findIndex(re=>re.test(s))
 return palette[index<0?[...s].reduce((n,c)=>n+c.charCodeAt(0),0)%palette.length:index]
}
function style(s){const [a,b]=color(s);return `style="--color:${a};--light:${b}"`}
const exams=[
 ['P1','BRC','2027-04-08'],
 ['P2','Mathe','2027-05-05'],
 ['P3','English','2027-04-30'],
 ['P4','Informatik','2027-04-26'],
 ['P5','VWL','2027-04-21',true]
]
const dateOf=str=>new Date(str+'T12:00')
let selected=dateOf('2027-04-01'),tab=3,editing
const storage='lernpfad-v1'
const dataBefore=JSON.parse(localStorage.getItem(storage)??'[]')
let data=dataBefore.filter(t=>!t.demo)
const pages=JSON.parse(localStorage.getItem('lernpfad-days')??'{}')
const persist=()=>localStorage.setItem('lernpfad-days',JSON.stringify(pages))
function save(){localStorage.setItem(storage,JSON.stringify(data));render()}
document.querySelectorAll('nav button').forEach(el=>{
 const i=Number(el.dataset.tab)
 el.onclick=()=>{tab=i;render()}
})
$('#add').insertAdjacentHTML('afterbegin',icon('plus'))
$('#prev').innerHTML=icon('chevron-left')
$('#next').innerHTML=icon('chevron-right')
$('#prev').onclick=()=>select(shift(selected,-7))
$('#next').onclick=()=>select(shift(selected,7))
$('#today').onclick=()=>select(new Date())
function select(d){selected=d;render()}
function bar(p){return `<div class="bar"><i style="width:${p}%"></i></div>`}
function render(){
 document.querySelectorAll('nav button').forEach(b=>{
 const active=Number(b.dataset.tab)===tab
 b.classList.toggle('active',active)
 b.setAttribute('aria-pressed',active)
 })
 $('#planner').hidden=tab<3
 for(const el of document.querySelectorAll('main>.row,#hero,#days,#content'))el.hidden=tab>=3
 $('footer').textContent='Dein Plan wird in diesem Browser gespeichert.'
 if(tab>=3)return planner()
 $('h1').textContent=['Mein Lernplan','Meine Fächer','Statistik'][tab]
 const start=shift(selected,-((selected.getDay()+6)%7))
 const days=Array.from({length:7},(_,i)=>shift(start,i))
 const list=data.filter(t=>t.date>=key(start)&&t.date<=key(days[6]))
 const done=list.filter(t=>t.done)
 const percent=list.length?Math.round(done.length/list.length*100):0
 $('#hero').innerHTML=`<div><div class="row">${icon('flag')} Wochenfortschritt</div>
 <b>${percent} % <small> · ${done.length} von ${list.length} erledigt</small></b>${bar(percent)}
 <div class="meta">${icon('clock')} ${time(sum(done))} von ${time(sum(list))} gelernt</div></div>`
 const same=start.getMonth()===days[6].getMonth()
 $('#range').textContent=format(start,{day:'numeric',month:same?undefined:'short'})+(same?'.':'')+' – '+format(days[6],{day:'numeric',month:innerWidth<740?'short':'long',year:'numeric'})
 $('#days').hidden=tab!==0
 $('#days').replaceChildren()
 for(const d of days){
 const btn=document.createElement('button')
 const chosen=key(d)===key(selected)
 btn.className='day'+(chosen?' selected':'')
 btn.setAttribute('aria-pressed',chosen)
 const tasks=list.filter(t=>t.date===key(d))
 btn.setAttribute('aria-label',format(d,{dateStyle:'full'})+', '+tasks.length+' Einheiten')
 btn.innerHTML=format(d,{weekday:'short'}).slice(0,2)+`<b>${d.getDate()}</b><span class="dots">${tasks.slice(0,4).map(t=>'<i '+style(t.subject)+'></i>').join('')}</span>`
 btn.onclick=()=>select(d)
 $('#days').append(btn)
 }
 const content=$('#content')
 const current=list.filter(t=>t.date===key(selected))
 const title=tab===0?format(selected,{weekday:'long',day:'numeric',month:'long'}):tab===1?'Fächer dieser Woche':'Wochenbilanz'
 content.innerHTML=`<div class="row"><h2>${title}</h2>${tab?'':'<span class="count">'+current.length+' Einheit'+(current.length===1?'':'en')+'</span>'}</div>`
 if(!tab)current.forEach(t=>content.append(card(t)))
 if(tab===1)for(const s of new Set(list.map(t=>t.subject))){
 const items=list.filter(t=>t.subject===s).sort((a,b)=>a.date.localeCompare(b.date))
 content.insertAdjacentHTML('beforeend',`<h3 style="margin:20px 0 10px">${escapeText(s)} · ${time(sum(items))}</h3>`)
 items.forEach(t=>content.append(card(t)))
 }
 if(tab===2)for(const d of days){
 const tasks=list.filter(t=>t.date===key(d))
 if(!tasks.length)continue
 const completed=tasks.filter(t=>t.done)
 content.insertAdjacentHTML('beforeend',`<div class="summary"><h3>${format(d,{weekday:'long'})}</h3><p>${completed.length} von ${tasks.length} erledigt · ${time(sum(completed))} von ${time(sum(tasks))} gelernt</p>${bar(100*sum(completed)/sum(tasks))}</div>`)
 }
 if(!(tab?list:current).length)content.insertAdjacentHTML('beforeend',`<div class="summary">Für diese${tab?' Woche':'n Tag'} sind noch keine Lerneinheiten geplant.</div>`)
 $('footer').textContent='Dein Fortschritt wird in diesem Browser gespeichert.'
}
function card(t){
 const el=document.createElement('article')
 if(t.done)el.className='done'
 el.innerHTML=`<button class="box" aria-label="${escapeText(t.topic)} erledigt" aria-pressed="${!!t.done}">${t.done?icon('check'):''}</button>
 <span class="tile" ${style(t.subject)}>${icon(color(t.subject)[2])}</span>
 <button class="details" ${style(t.subject)}><span>${tab?format(new Date(t.date+'T12:00'),{weekday:'short'})+' · ':''}${escapeText(t.subject)}${t.demo?' · Beispiel':''}</span><h3>${escapeText(t.topic)}</h3></button>
 <span class="duration">${icon('clock')}${time(t.minutes)}</span>
 <button class="play" aria-label="Timer starten">${icon('play')}</button><button class="edit" aria-label="Bearbeiten">${icon('chevron-right')}</button>`
 el.onclick=e=>{
 if(e.target.closest('.box')){t.done=!t.done;save()}
 else if(e.target.closest('.play'))launch(t)
 else openEdit(t)
 }
 return el
}
const form=$('#form')
function openEdit(t,start=""){
 editing=t
 $('#formTitle').textContent=t?'Einheit bearbeiten':'Neue Lerneinheit'
 $('#remove').style.visibility=t?'visible':'hidden'
 $('#subjects').replaceChildren(...Array.from(new Set([...exams.map(e=>e[1]),...data.map(t=>t.subject)]),s=>new Option(s,s)))
 form.reset()
 for(const [k,v] of Object.entries(t??{date:key(selected),minutes:45,start}))if(form.elements.namedItem(k))form.elements.namedItem(k).value=v
 $('#edit').showModal()
}
$('#add').onclick=()=>openEdit()
form.onsubmit=e=>{
 e.preventDefault()
 const values=Object.fromEntries(new FormData(form))
 for(const k of ['subject','topic']){
 values[k]=values[k].trim()
 if(!values[k]){form.elements[k].value='';form.reportValidity();return}
 }
 values.minutes=Number(values.minutes)
 if(editing)Object.assign(editing,values,{demo:false})
 else data.push(values)
 selected=dateOf(values.date)
 tab=tab>=3?4:0
 $('#edit').close()
 save()
}
$('#remove').onclick=()=>{
 if(confirm('Diese Einheit löschen?')){data=data.filter(t=>t!==editing);$('#edit').close();save()}
}
document.querySelectorAll('.close').forEach(b=>{b.innerHTML=icon('x');b.onclick=()=>b.closest('dialog').close()})
let duration=1500,left=1500,end=0
function tick(){
 if(end){left=Math.max(0,Math.ceil((end-Date.now())/1000));if(!left){end=0;$('#target').textContent='Geschafft! Zeit für eine Pause.'}}
 const stamp=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':')
 $('output').textContent=stamp
 $('#focusBtn').innerHTML=icon('timer')+(end||left!==duration?stamp:'Fokus-Timer')
 $('#start').innerHTML=end?icon('pause')+'Pause':icon('play')+'Start'
}
function launch(t){
 if((end||left!==duration&&left)&&!confirm('Aktuellen Timer ersetzen?'))return
 duration=left=t.minutes*60
 end=Date.now()+left*1000
 $('#target').textContent=t.topic
 tick()
 $('#timer').showModal()
}
$('#focusBtn').onclick=()=>$('#timer').showModal()
$('#start').onclick=()=>{if(!left){left=duration;$('#target').textContent=''}end=end?0:Date.now()+left*1000;tick()}
$('#reset').onclick=()=>{end=0;left=duration;$('#target').textContent='';tick()}
setInterval(()=>{if(end)tick()},500)
tick()
render()

function navigate(n){
 const d=shift(selected,n)
 if(tab===3)d.setFullYear(selected.getFullYear(),selected.getMonth()+n,1)
 select(d)
}
$('#back').innerHTML=icon('chevron-left')
$('#forward').innerHTML=icon('chevron-right')
$('#back').onclick=()=>navigate(-1)
$('#forward').onclick=()=>navigate(1)
$('#now').onclick=()=>select(new Date())
$('#print').onclick=()=>window.print()
$('#jump').onchange=e=>{
 if(e.target.value)select(dateOf(e.target.value+(tab===3?'-01':'')))
}
function planner(){
 const day=key(selected),month=day.slice(0,7)
 const isMonth=tab===3
 $('#subtitle').textContent=isMonth?'Monatsübersicht':'Tagesübersicht'
 $('#jump').type=isMonth?'month':'date'
 $('#jump').value=isMonth?month:day
 $('#exams').innerHTML=exams.map(([p,s,date,tentative])=>
 `<button ${style(s)} class="${day===date?'chosen':''}"><b>${p}</b> ${s}<span>${date.slice(8)}.${date.slice(5,7)}.${tentative?' *':''}</span></button>`).join('')
 $('#exams').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{
 const d=dateOf(exams[i][2])
 if(isMonth&&day===key(d))tab=4
 select(d)
 })
 const sheet=$('#sheet')
 if(isMonth){
 const first=dateOf(month+'-01'),start=shift(first,-((first.getDay()+6)%7))
 const length=new Date(first.getFullYear(),first.getMonth()+1,0).getDate()
 const total=Math.ceil((length+(first.getDay()+6)%7)/7)*7
 const inMonth=d=>d.startsWith(month)
 const learned=new Set(data.filter(t=>inMonth(t.date)).map(t=>t.date))
 for(const [k,v] of Object.entries(pages))if(inMonth(k)&&Object.keys(v).some(field=>/^h[0-9]/.test(field)&&v[field].trim()))learned.add(k)
 $('#counts').innerHTML=`Prüfungen <b>${exams.filter(e=>inMonth(e[2])).length}</b>Lerntage <b>${learned.size}</b>Puffertage <b>${Object.keys(pages).filter(k=>inMonth(k)&&pages[k].buffer).length}</b>`
 sheet.innerHTML='<div id="calendar"></div>'
 const grid=$('#calendar')
 for(const name of ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag']){
 grid.insertAdjacentHTML('beforeend','<div>'+name.slice(0,2)+'<span>'+name.slice(2)+'</span></div>')
 }
 for(let i=0;i<total;i++){
 const d=shift(start,i),k=key(d),btn=document.createElement('button')
 const entries=data.filter(t=>t.date===k)
 const labels=exams.filter(e=>e[2]===k).map(([p,s,,tent])=>`<em ${style(s)}>${p}<span> · ${s}</span>${tent?' *':''}</em>`)
 if(pages[k]?.buffer)labels.push('<em>P<span>uffertag</span></em>')
 for(const t of entries.slice(0,2))labels.push(`<em class="study" ${style(t.subject)}>${t.done?'✓ ':''}${escapeText(t.subject)}</em>`)
 if(entries.length>2)labels.push('<small>+'+(entries.length-2)+'</small>')
 if(pages[k]&&Object.entries(pages[k]).some(([a,v])=>a!=='buffer'&&v))labels.push('<small>•••</small>')
 btn.className=(inMonth(k)?'':'outside ')+(k===day?'chosen ':'')+(k===key(new Date())?'current':'')
 btn.innerHTML='<b>'+d.getDate()+'</b>'+labels.join('')
 btn.onclick=()=>{tab=4;select(d)}
 grid.append(btn)
 }
 }else daily(day)
 $('footer').textContent='* VWL am 21.04. ist vorläufig. Änderungen bleiben in diesem Browser.'
}
function daily(day){
 const state=pages[day]??={}
 const tasks=data.filter(t=>t.date===day).sort((a,b)=>(a.start||'').localeCompare(b.start||''))
 $('#counts').innerHTML='<button id="return">'+icon('chevron-left')+' Monat</button>'
 $('#return').onclick=()=>{tab=3;render()}
 const fields=(prefix,todo=false)=>[1,2,3].map(i=>`<div class="entry">${todo?'<input type="checkbox" aria-label="Aufgabe '+i+' erledigt" data-id="done'+i+'">':''}<input data-id="${prefix+i}" aria-label="${prefix+' '+i}" placeholder="${prefix+' '+i}"></div>`).join('')
 sheet.innerHTML=`
 <div id="dayhead"><h2>${format(selected,{dateStyle:'full'})}</h2><label><input type="checkbox" data-id="buffer"> Puffertag</label><button class="primary" id="create">+ Einheit</button></div>
 <div class="paper"><section><h3>${icon('clock')} Zeitplan</h3><div id="schedule"></div></section>
 <section><h3>Top Prioritäten</h3>${fields('Priorität')}<h3>Notizen</h3><textarea data-id="notes" aria-label="Notizen"></textarea></section>
 <section><h3>Trinkmenge</h3><div id="water"></div><div id="examToday"></div><h3>Persönliche To-dos</h3>${fields('Aufgabe',true)}</section></div>`
 $('#create').onclick=()=>openEdit()
 for(const [p,s,k,t] of exams)if(k===day)$('#examToday').innerHTML=`<em ${style(s)}>Prüfung · ${p} ${s}${t?' (vorläufig)':''}</em>`
 const schedule=$('#schedule')
 for(let h=5;h<=21;h++){
 const list=tasks.filter(t=>{
 const hour=t.start?Number(t.start.split(':')[0]):-1
 return h===5?hour<6||hour>21:h===hour
 })
 if(h===5&&!list.length)continue
 const row=document.createElement('div')
 const hour=String(h).padStart(2,'0')
 row.innerHTML=h===5?'<b>Weitere</b>':`<button aria-label="Einheit um ${hour} Uhr hinzufügen">${hour}</button><input aria-label="${hour} Uhr" data-id="h${hour}">`
 if(h!==5)row.querySelector('button').onclick=()=>openEdit(null,hour+':00')
 schedule.append(row)
 for(const t of list){
 const item=card(t)
 item.querySelector('.details span').textContent=[t.start,t.subject].filter(Boolean).join(' · ')
 schedule.append(item)
 }
 }
 $('#sheet').querySelectorAll('[data-id]').forEach(el=>{
 const prop=el.type==='checkbox'?'checked':'value'
 el[prop]=state[el.dataset.id]??(prop==='checked'?false:'')
 el.oninput=()=>{state[el.dataset.id]=el[prop];persist()}
 })
 function water(){
 $('#water').replaceChildren()
 for(let n=1;n<=6;n++){
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',n+' von 6 Gläsern')
 btn.setAttribute('aria-pressed',n<=state.water)
 btn.innerHTML='<svg viewBox="0 0 20 26"><path d="M10 1C8 6 2 12 2 17a8 8 0 0 0 16 0c0-5-6-11-8-16Z"/></svg>'
 btn.onclick=()=>{state.water=state.water===n?n-1:n;persist();water()}
 $('#water').append(btn)
 }
 }
 water()
}
