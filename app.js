const $=s=>document.querySelector(s)
const icon=name=>`<svg class="icon" aria-hidden="true"><use href="icons.svg#${name}"/></svg>`
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const key=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function shift(d,i){const date=new Date(d);date.setDate(date.getDate()+i);return date}
const format=(d,options)=>d.toLocaleDateString('de-DE',options)
const time=m=>m<60?m+' Min.':Math.floor(m/60)+' Std.'+(m%60?' '+m%60+' Min.':'')
const sum=list=>list.reduce((n,t)=>n+t.minutes,0)
const palette={
 BRC:['apricot','briefcase-business'],
 Mathe:['lilac','calculator'],
 VWL:['mint','globe'],
 BIN:['sky','code-xml'],
 Englisch:['rose','languages']
}
function canonical(s){
 const labels={brc:'BRC',mathe:'Mathe',mathematik:'Mathe',bin:'BIN',informatik:'BIN','berufliche informatik':'BIN',vwl:'VWL',volkswirtschaft:'VWL',englisch:'Englisch',english:'Englisch'}
 const id=s.trim().toLowerCase()
 return Object.hasOwn(labels,id)?labels[id]:s
}
function color(s){return Object.hasOwn(palette,canonical(s))?palette[canonical(s)]:['slate','book-open']}
function style(s){return `data-hue="${color(s)[0]}"`}
function setTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light'
 $('#theme').innerHTML=icon(dark?'sun':'moon')
 $('#theme').title=dark?'Helle Ansicht':'Dunkle Ansicht'
 $('#theme').setAttribute('aria-label',$('#theme').title)
 document.querySelector('meta[name=theme-color]').content=dark?'#151625':'#f7f8fc'
}
setTheme(document.documentElement.dataset.theme==='dark')
$('#theme').onclick=()=>{
 setTheme(document.documentElement.dataset.theme!=='dark')
 localStorage.setItem('lernpfad-theme',document.documentElement.dataset.theme)
}
$('#brand').onclick=()=>go(5)
const dateOf=str=>new Date(str+'T12:00')
const human=d=>format(dateOf(d),{day:'2-digit',month:'2-digit'})
const fullDate=d=>format(dateOf(d),{weekday:'short',day:'numeric',month:'long'})
const todayKey=key(new Date())
const storage='lernpfad-v1'
const initialized=localStorage.getItem('abi-2027-initialized')
const pages=JSON.parse(localStorage.getItem('lernpfad-days')??'{}')
const persist=()=>localStorage.setItem('lernpfad-days',JSON.stringify(pages))
let data=JSON.parse(localStorage.getItem(storage)??'[]').filter(t=>!t.demo)
const planVersion='abi-2027-studyflix-1'
if(!initialized||!localStorage.getItem(planVersion)){
 if(!initialized){
  const customDates=new Set(data.map(t=>t.date))
  for(const date of buffers)if(!customDates.has(date)&&!pages[date])pages[date]={buffer:true}
  persist()
 }
 data=synchronizePlan(data,pages,!!initialized,todayKey)
 localStorage.setItem(storage,JSON.stringify(data))
 localStorage.setItem('abi-2027-initialized','yes')
 localStorage.setItem(planVersion,'yes')
}
const exams=[
 ['P1','BRC','2027-04-08'],
 ['P4','BIN','2027-04-26','Eigene Angabe'],
 ['P3','Englisch','2027-04-30'],
 ['P2','Mathe','2027-05-05'],
 ['P5','VWL',localStorage.getItem('abi-oral')||'2027-05-19','Mündlich']
]
const events=[
 ['LG 6','BRC','2027-01-26'],['Klausur','VWL','2027-01-29'],['Vorabi','BIN','2027-02-11'],
 ['Lernziel','VWL','2027-04-21']
]
const oralPending=()=>!localStorage.getItem('abi-oral')
const eventName=([p,s])=>p==='P5'&&oralPending()?'P5 · Beginn des Zeitraums':p+' · '+s
let selected=dateOf(todayKey<'2026-12-21'||todayKey>'2027-06-07'?'2027-01-04':todayKey),tab=5,editing
const ordered=arr=>[...arr].sort((a,b)=>(a.date+(a.start||'')).localeCompare(b.date+(b.start||'')))
function go(index,d=selected){
 tab=index
 select(d)
 window.scrollTo(0,0)
}
function save(){localStorage.setItem(storage,JSON.stringify(data));render()}
document.querySelectorAll('nav button').forEach(el=>{
 const i=Number(el.dataset.tab)
 el.insertAdjacentHTML('afterbegin',icon(['calendar-range','book-open','chart-column','calendar-days','calendar-1','layout-dashboard'][i]))
 el.onclick=()=>go(i)
})
$('#add').insertAdjacentHTML('afterbegin',icon('plus'))
$('#prev').innerHTML=icon('chevron-left')
$('#next').innerHTML=icon('chevron-right')
$('#prev').onclick=()=>select(shift(selected,-7))
$('#next').onclick=()=>select(shift(selected,7))
$('#today').onclick=()=>select(new Date())
function select(d){selected=d;render()}
function bar(p){return `<div class="bar" role="progressbar" aria-label="Fortschritt" aria-valuenow="${Math.round(p)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`}
function render(){
 document.querySelectorAll('nav button').forEach(b=>{
 const active=Number(b.dataset.tab)===tab
 b.classList.toggle('active',active)
 b.setAttribute('aria-pressed',active)
 })
 $('#planner').hidden=tab!==3&&tab!==4
 $('#dashboard').hidden=tab!==5
 $('#library').hidden=tab!==1
 for(const el of document.querySelectorAll('main>.row,#hero,#days,#content'))el.hidden=tab>=3||tab===1
 $('footer').innerHTML='<button id="sources">'+icon('info')+'Planung & Quellen</button> <span>Fortschritt lokal gespeichert</span>'
 $('#sources').onclick=showSources
 if(tab===5)return dashboard()
 if(tab===1)return library()
 if(tab>=3)return planner()
 $('#viewHeading h1').textContent=['Meine Woche','Meine Fächer','Statistik'][tab]
 const start=shift(selected,-((selected.getDay()+6)%7))
 const days=Array.from({length:7},(_,i)=>shift(start,i))
 const list=ordered(data.filter(t=>t.date>=key(start)&&t.date<=key(days[6])))
 const done=list.filter(t=>t.done)
 const percent=list.length?Math.round(done.length/list.length*100):0
 $('#hero').innerHTML=`<div><div class="eyebrow">${icon('flag')} Wochenfortschritt</div>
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
 const event=[...exams,...events].find(e=>e[2]===key(d))
 if(event)btn.classList.add('important')
 const tag=event?eventName(event):pages[key(d)]?.buffer?'Puffer':''
 const description=tasks.map(t=>t.subject+' · '+t.topic)
 btn.setAttribute('aria-label',[format(d,{dateStyle:'full'}),tag,...description].filter(Boolean).join(', '))
 btn.title=[tag,...description].filter(Boolean).join(' • ')
 btn.innerHTML=format(d,{weekday:'short'}).slice(0,2)+`<b>${d.getDate()}</b>
 <span class="dots">${tasks.slice(0,4).map(t=>'<i '+style(t.subject)+'></i>').join('')}</span>
 <span class="agenda">${tag?'<em>'+tag+'</em>':''}
 ${tasks.slice(0,2).map(t=>'<em '+style(t.subject)+'>'+escapeText(t.subject)+'</em>').join('')}
 ${tasks.length>2?'<small>+'+(tasks.length-2)+'</small>':''}
 ${!tag&&!tasks.length?'<small>Frei</small>':''}</span>`
 btn.onclick=()=>select(d)
 $('#days').append(btn)
 }
 const content=$('#content')
 const current=list.filter(t=>t.date===key(selected))
 const title=tab===0?format(selected,{weekday:'long',day:'numeric',month:'long'}):'Wochenbilanz'
 content.innerHTML=`<div class="row"><h2>${title}</h2>${tab?'':'<span class="count">'+current.length+' Einheit'+(current.length===1?'':'en')+'</span>'}</div>`
 if(!tab){
   content.insertAdjacentHTML('beforeend',dayLabels(key(selected)))
   current.forEach(t=>content.append(card(t)))
 }
 if(tab===2&&list.length)weeklyStats(content,list,days)
 if(!(tab?list:current).length&&(tab||!dayLabels(key(selected))))content.insertAdjacentHTML('beforeend',`<div class="summary">Für diese${tab?' Woche':'n Tag'} sind noch keine Lerneinheiten geplant.</div>`)

}
function weeklyStats(content,list,days){
 const totals=days.map(d=>{
  const items=list.filter(t=>t.date===key(d))
  const done=items.filter(t=>t.done)
  return {d,planned:sum(items),completed:sum(done),count:items.length,finished:done.length}
 })
 const peak=Math.max(1,...totals.map(entry=>entry.planned))
 const subjects=[...new Set(list.map(t=>canonical(t.subject)))]
 const rows=subjects.map(name=>{
  const tasks=list.filter(t=>canonical(t.subject)===name)
  const n=tasks.filter(t=>t.done).length
  return `<div class="subjectProgress" ${style(name)}>
   <div class="row"><strong>${escapeText(name)}</strong><span>${n} von ${tasks.length} erledigt</span></div>
   ${bar(n/tasks.length*100)}
  </div>`
 })
 const columns=totals.map(({d,planned,completed})=>{
  const description=format(d,{dateStyle:'full'})+', '+completed+' von '+planned+' Minuten erledigt'
  return `<button class="chartDay" aria-label="${description}" title="${description}">
   <span>${planned}</span>
   <span class="meter" style="height:${100*planned/peak}px"><i style="height:${planned?100*completed/planned:0}%"></i></span>
   <strong>${format(d,{weekday:'short'}).slice(0,2)}</strong>
  </button>`
 })
 content.innerHTML=`<div class="columns"><section class="summary">
  <h2>Lernzeit in Minuten</h2>
  <div class="legend"><span>Geplant</span><span>Erledigt</span></div>
  <div class="chart">${columns.join('')}</div>
  </section><section class="summary"><h2>Einheiten pro Fach</h2>${rows.join('')}</section></div>
  <div class="row subLine"><h2>Wochenbilanz</h2></div><div class="dailyStats"></div>`
 content.querySelectorAll('.chartDay').forEach((el,i)=>el.onclick=()=>go(4,days[i]))
 for(const {d,planned,completed,count,finished} of totals){
  if(!count)continue
  const btn=document.createElement('button')
  btn.innerHTML=`<strong>${format(d,{weekday:'long'})}</strong><span>${finished} von ${count} erledigt</span>
   <span>${time(completed)} von ${time(planned)}</span>${icon('chevron-right')}`
  btn.onclick=()=>go(4,d)
  content.querySelector('.dailyStats').append(btn)
 }
}
function relativeDate(d){
 if(d===todayKey)return 'Heute'
 if(d===key(shift(dateOf(todayKey),1)))return 'Morgen'
 return format(dateOf(d),{weekday:'short',day:'numeric',month:'short'})
}
function clockAt(start,offset){
 const [h,m]=start.split(':').map(Number)
 const total=h*60+m+offset
 return [Math.floor(total/60)%24,total%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function timeRange(t){
 return t.start&&t.mode?t.start+'–'+clockAt(t.start,t.minutes+breakMinutes(t)):t.start
}
function card(t,includeDate=false){
 const el=document.createElement('article')
 if(t.done)el.className='done'
 const label=[includeDate?relativeDate(t.date):'',timeRange(t)].filter(Boolean).join(' · ')
 el.innerHTML=`<button class="box" title="${t.done?'Wieder öffnen':'Abhaken'}" aria-label="${escapeText(t.topic)} erledigt" aria-pressed="${!!t.done}">${icon('check')}</button>
 <button class="details" ${style(t.subject)}>
   <span class="taskline"><strong>${escapeText(t.topic)}</strong><span class="badge">${escapeText(t.subject)}</span></span>
   <span class="taskmeta">${label?icon('calendar')+escapeText(label)+'<i></i>':''}${icon('clock-3')}${time(t.minutes)}</span>
 </button>
 ${resourceLink(t,true)}
 <button class="play" aria-label="Timer starten" title="Timer starten">${icon('play')}</button>`
 el.onclick=e=>{
  if(e.target.closest('a'))return
  if(e.target.closest('.box')){t.done=!t.done;save()}
  else if(e.target.closest('.play'))launch(t)
  else showLesson(t)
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
 form.elements.rounds.checked=!t||!!t.mode&&t.mode!=='Prüfungstraining'
 for(const [k,v] of Object.entries(t??{date:key(selected),minutes:50,start}))if(form.elements.namedItem(k))form.elements.namedItem(k).value=v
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
 values.mode=values.rounds?(editing?.mode==='Wiederholung'?'Wiederholung':'Übung')
   :(editing?.mode==='Prüfungstraining'?'Prüfungstraining':'')
 delete values.rounds
 if(editing){
  if(editing.subject!==values.subject){delete editing.resource;delete editing.area}
  Object.assign(editing,values)
 }
 else data.push(values)
 selected=dateOf(values.date)
 tab=tab===0?0:4
 $('#edit').close()
 save()
}
$('#remove').onclick=()=>{
 if(confirm('Diese Einheit löschen?')){data=data.filter(t=>t!==editing);$('#edit').close();save()}
}
document.querySelectorAll('.close').forEach(b=>{b.innerHTML=icon('x');b.onclick=()=>b.closest('dialog').close()})
let sequence=[{label:'Fokus',minutes:25}],step=0,left=25*60,end=0
let timerTopic=''
const seconds=()=>sequence[step].minutes*60
const inProgress=()=>Boolean(end||left>0&&(step>0||left!==seconds()))
function describeStep(){
 const current=sequence[step],next=sequence[step+1]
 $('#step').textContent=left?current.label+(sequence.length>1?' · '+(step+1)+' von '+sequence.length:''):'Geschafft!'
 $('#target').textContent=timerTopic
 $('#afterStep').textContent=!left?(current.label==='Pause'?'Deine Pause ist vorbei.':'Zeit für eine Pause.'):next?
   'Danach '+time(next.minutes)+' '+next.label:current.label==='Pause'?'Danach endet die Einheit.':'Letzter Abschnitt'
 $('#timer').classList.toggle('rest',current.label==='Pause'&&left>0)
}
function tick(){
 if(end){
  const now=Date.now()
  // Auch nach einem inaktiven Tab die tatsächliche Uhrzeit beibehalten.
  while(end&&now>=end){
   if(step+1<sequence.length){
    step++
    left=seconds()
    end+=left*1000
   }else{left=0;end=0}
   describeStep()
  }
  if(end)left=Math.ceil((end-now)/1000)
 }
 const stamp=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':')
 $('output').textContent=stamp
 $('#focusBtn').innerHTML=icon('timer')+(inProgress()?(sequence[step].label==='Pause'?'Pause ':'')+stamp:'Fokus-Timer')
 $('#start').innerHTML=end?icon('pause')+'Anhalten':icon('play')+(inProgress()?'Weiter':'Start')
}
function resetTimer(){
 end=step=0
 left=seconds()
 describeStep()
 tick()
}
function launch(t){
 if(inProgress()&&!confirm('Aktuellen Timer ersetzen?'))return false
 timerTopic=t.topic
 sequence=sessionParts(t)
 resetTimer()
 end=Date.now()+left*1000
 tick()
 $('#timer').showModal()
 return true
}
$('#focusBtn').onclick=()=>$('#timer').showModal()
$('#start').onclick=()=>{
 if(!left)resetTimer()
 if(end){tick();end=0}
 else end=Date.now()+left*1000
 tick()
}
$('#reset').onclick=resetTimer
setInterval(()=>{if(end)tick()},500)
resetTimer()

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
$('#print').insertAdjacentHTML('afterbegin',icon('printer'))
$('#now').insertAdjacentHTML('afterbegin',icon('calendar-check'))
$('#print').onclick=()=>window.print()
$('#jump').onchange=e=>{
 if(e.target.value)select(dateOf(e.target.value+(tab===3?'-01':'')))
}
function planner(){
 const day=key(selected),month=day.slice(0,7)
 const isMonth=tab===3
 $('#planner').classList.toggle('monthly',isMonth)
 $('#subtitle').textContent=isMonth?'Monatsübersicht':'Tagesübersicht'
 $('.mast h2').textContent=isMonth?format(selected,{month:'long',year:'numeric'}):format(selected,{weekday:'long',day:'numeric',month:'long'})
 $('#jump').type=isMonth?'month':'date'
 $('#jump').value=isMonth?month:day
 $('#exams').innerHTML=exams.map(([p,s,date])=>
 `<button ${style(s)} class="${day===date?'chosen':''}"><b>${p}</b> ${s}<span>${p==='P5'&&oralPending()?'19.05.–07.06.':human(date)}</span></button>`).join('')
 $('#exams').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{
 const d=dateOf(exams[i][2])
 if(exams[i][0]==='P5'&&oralPending())return showSources()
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
 $('#counts').innerHTML=`Prüfungen <b>${exams.filter(e=>inMonth(e[2])&&(e[0]!=='P5'||!oralPending())).length}</b>Lerntage <b>${learned.size}</b>Puffertage <b>${Object.keys(pages).filter(k=>inMonth(k)&&pages[k].buffer).length}</b>`
 sheet.innerHTML='<div id="calendar"></div>'
 const grid=$('#calendar')
 for(const name of ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag']){
 grid.insertAdjacentHTML('beforeend','<div>'+name.slice(0,2)+'<span>'+name.slice(2)+'</span></div>')
 }
 for(let i=0;i<total;i++){
 const d=shift(start,i),k=key(d),btn=document.createElement('button')
 const entries=data.filter(t=>t.date===k)
 const labels=[...exams,...events].filter(e=>e[2]===k).map(e=>`<em class="exam" ${style(e[1])}>${e[0]}<span> · ${e[0]==='P5'&&oralPending()?'ab heute':e[1]}</span></em>`)
 if(pages[k]?.buffer)labels.push('<em>P<span>uffertag</span></em>')
 for(const t of ordered(entries).slice(0,2))labels.push(`<em class="study" ${style(t.subject)}>${t.done?'✓ ':''}${escapeText(t.subject)}<span> · ${escapeText(t.topic)}</span></em>`)
 if(entries.length>2)labels.push('<small>+'+(entries.length-2)+'</small>')
 if(pages[k]&&Object.entries(pages[k]).some(([a,v])=>a!=='buffer'&&v))labels.push('<small>•••</small>')
 btn.className=(inMonth(k)?'':'outside ')+(k===day?'chosen ':'')+(k===key(new Date())?'current':'')
 btn.innerHTML='<b>'+d.getDate()+'</b>'+labels.join('')
 btn.setAttribute('aria-label',format(d,{dateStyle:'full'})+' '+btn.textContent)
 btn.title=entries.map(t=>t.topic).join(' • ')
 btn.onclick=()=>go(4,d)
 grid.append(btn)
 }
 }else daily(day)

}
function daily(day){
 const state=pages[day]??={}
 const tasks=data.filter(t=>t.date===day).sort((a,b)=>(a.start||'').localeCompare(b.start||''))
 $('#counts').innerHTML='<button id="return">'+icon('chevron-left')+' Monat</button>'
 $('#return').onclick=()=>{tab=3;render()}
 const fields=(prefix,todo=false)=>[1,2,3].map(i=>`<div class="entry">${todo?'<input type="checkbox" aria-label="Aufgabe '+i+' erledigt" data-id="done'+i+'">':''}<input data-id="${prefix+i}" aria-label="${prefix+' '+i}" placeholder="${prefix+' '+i}"></div>`).join('')
 sheet.innerHTML=`
 <div id="dayhead"><h2>${tasks.length} ${tasks.length===1?'Einheit':'Einheiten'} · ${time(sum(tasks))} Lernzeit</h2><label><input type="checkbox" data-id="buffer"> Puffertag</label><button class="primary" id="create">+ Einheit</button></div>
 <div id="dayLabels">${dayLabels(day)}</div><div class="paper"><section><h3>${icon('clock')} Zeitplan</h3><div id="schedule"></div></section>
 <section><h3>${icon("flag")}Top-Prioritäten</h3>${fields('Priorität')}<h3>${icon("notebook-pen")}Notizen</h3><textarea data-id="notes" aria-label="Notizen"></textarea></section>
 <section><h3>${icon("droplet")}Trinkmenge</h3><div id="water"></div><h3>${icon("list-checks")}Persönliche To-dos</h3>${fields('Aufgabe',true)}</section></div>`
 $('#create').onclick=()=>openEdit()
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

 schedule.append(item)
 }
 }
 $('#sheet').querySelectorAll('[data-id]').forEach(el=>{
 const prop=el.type==='checkbox'?'checked':'value'
 el[prop]=state[el.dataset.id]??(prop==='checked'?false:'')
 el.oninput=()=>{
  state[el.dataset.id]=el[prop]
  persist()
  if(el.dataset.id==='buffer')$('#dayLabels').innerHTML=dayLabels(day)
 }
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

function showSources(){
 $('#oral').value=localStorage.getItem('abi-oral')||''
 $('#references').showModal()
}
$('#saveOral').onclick=()=>{
 const el=$('#oral')
 if(!el.reportValidity())return
 if(el.value)localStorage.setItem('abi-oral',el.value)
 else localStorage.removeItem('abi-oral')
 exams[4][2]=el.value||'2027-05-19'
 $('#references').close()
 render()
}
function dayLabels(day){
 const labels=[...exams,...events].filter(e=>e[2]===day).map(e=>
   `<em ${style(e[1])}>${eventName(e)}${e[0]==='P5'&&oralPending()?' für VWL bis 07.06. · Datum offen':e[3]?' · '+e[3]:''}</em>`)
 if(pages[day]?.buffer)labels.push('<em>Puffertag · Zeit zum Nachholen oder Ausruhen</em>')
 return labels.length?'<div class="labels">'+labels.join('')+'</div>':''
}
function link(id,short=false,chapter=""){
 const [,path,name]=materials[id]
 const url='https://schafermax809-arch.github.io/'+path+'/'+(chapter?'#'+chapter:'')
 return `<a class="resource" href="${url}" target="_blank" rel="noopener" aria-label="${name} öffnen" title="${name}">${short?icon('book-open')+'<span>'+(chapter?'Übung':'Lernseite')+'</span>':name}${icon('arrow-up-right')}</a>`
}
function resourceLink(t,short=false){
 const id=t.resource||linksFor(canonical(t.subject))[0]
 const route=t.resource && Object.hasOwn(chapters,t.topic)?chapters[t.topic]:''
 return id?link(id,short,route):''
}
function showRhythm(t){
 const parts=sessionParts(t)
 let offset=0
 const steps=parts.map(part=>{
  const stamp=t.start?clockAt(t.start,offset):'+'+offset+' Min.'
  offset+=part.minutes
  return '<li class="'+(part.label==='Pause'?'rest':'')+'"><time>'+stamp+'</time>'+part.label+'<b>'+part.minutes+' Min.</b></li>'
 })
 const extra=breakMinutes(t)
 $('#rhythm').innerHTML=`<div class="row"><h3>Ablauf</h3>
 <button class="muted" id="runLesson">${icon('play')} Timer starten</button></div>
 <ol>${steps.join('')}</ol>
 ${extra?'<small>'+time(t.minutes)+' Lernzeit + '+time(extra)+' Pause</small>':''}`
 $('#runLesson').onclick=()=>{if(launch(t))$('#lesson').close()}
}
function showLesson(t){
 const modal=$('#lesson')
 const area=areas[canonical(t.subject)]?.[t.area]
 $('#lessonLabel').textContent=[...new Set([t.subject,area,t.mode].filter(Boolean))].join(' · ')
 $('#lessonTitle').textContent=t.topic
 $('#lessonMeta').textContent=[format(dateOf(t.date),{weekday:'short',day:'numeric',month:'short',year:'numeric'}),timeRange(t),time(t.minutes)].filter(Boolean).join(' · ')
 $('#lessonMeta').insertAdjacentHTML('beforeend',icon('calendar-days'))
 $('#lessonMeta').onclick=()=>{modal.close();go(4,dateOf(t.date))}
 showRhythm(t)
 $('#lessonTask').textContent=t.notes||'Noch keine Notizen.'
 const ids=linksFor(canonical(t.subject))
 const supporting=t.resource==='V'&&t.area!==4
 if(supporting)$('#lessonTask').textContent+='\n\nArbeite hier mit deinen Kursunterlagen. Deine VWL-Seiten ergänzen das Thema Geldpolitik.'
 $('#lessonLinks').innerHTML=ids.length?'<h3>Deine Lernseiten</h3>'+resourceLink(t)+ids.filter(id=>id!==(t.resource||ids[0])).map(id=>link(id)).join(''):''
 $('#modify').onclick=()=>{modal.close();openEdit(t)}
 $('#toggleDone').textContent=t.done?'Wieder öffnen':'Abhaken'
 $('#toggleDone').onclick=()=>{modal.close();t.done=!t.done;save()}
 modal.showModal()
}
function examList(){
 return exams.map(([p,s,d,meta])=>{
   const range=p==='P5'&&oralPending()
   const left=Math.round((dateOf(d)-dateOf(todayKey))/86400000)
   const countdown=left===0?'Heute':left===1?'Morgen':left>0?'In '+left+' Tagen':'Vergangen'
   return `<button ${style(s)} data-day="${d}" class="examLink">
     <span class="tile">${icon(color(s)[1])}</span>
     <span class="examTitle">${s}<small>${p} · ${meta||'Schriftlich'}</small></span>
     <span class="deadline">${range?'19.05.–07.06.':format(dateOf(d),{day:'2-digit',month:'long'})}<small>${range?'Zeitraum':countdown}</small></span>
    </button>`
 }).join('')
}
function subjectBox(s){
 const items=data.filter(t=>canonical(t.subject)===s)
 const done=items.filter(t=>t.done).length
 const p=items.length?Math.round(done/items.length*100):0
 return `<section class="subjectBox" ${style(s)}><button class="subjectTitle" data-subject="${s}"><span class="tile">${icon(color(s)[1])}</span>
 <strong>${s}</strong><span>${done}/${items.length}</span></button>${bar(p)}
 <div class="linkList">${linksFor(s).map(id=>link(id)).join('')}</div></section>`
}
let showCompleted=false
function dashboard(){
 const root=$('#dashboard')
 const done=data.filter(t=>t.done).length
 const percent=data.length?Math.round(done/data.length*100):0
 const open=ordered(data.filter(t=>!t.done))
 const future=open.filter(t=>t.date>=todayKey)
 const current=future[0]||open[0]
 const next=showCompleted?ordered(data).filter(t=>t.done).reverse():[...future,...open.filter(t=>t.date<todayKey)]
 root.innerHTML=`
 <section class="vista">
 <div class="heroCopy">
 <div class="eyebrow">${icon('graduation-cap')} Abitur 2027 <i></i> Niedersachsen</div>
 <h1>Mein Lernplan</h1>
 <div class="numbers"><span><strong>${done} von ${data.length}</strong> Einheiten erledigt</span><b>${percent} %</b></div>
 ${bar(percent)}
 <button class="primary" id="newTask">${icon('plus')} Einheit hinzufügen</button>
 </div>
 </section>
 <div class="columns"><section class="panel">
 <div class="row subLine"><h2>${showCompleted?'Erledigte Einheiten':'Nächste Einheiten'}</h2>
 <div class="segmented" role="group" aria-label="Einheiten anzeigen">
 <button id="openOnly" aria-pressed="${!showCompleted}">Offen</button><button id="completedOnly" aria-pressed="${showCompleted}">Erledigt</button></div></div>
 <div id="queue"></div>
 <button class="more" id="allTasks">Zum Monatsplan ${icon('arrow-right')}</button>
 </section>
 <aside class="panel"><div class="row subLine"><h2>Prüfungstermine</h2><button class="muted" id="about" aria-label="Planung und Quellen" title="Planung und Quellen">${icon('info')}</button></div>
 <div class="examList">${examList()}</div>
 <button class="more" id="personal">${icon('calendar-plus')} P5-Termin ${oralPending()?'eintragen':'ändern'}</button>
 </aside></div>
 <div class="row subLine"><h2>Deine Lernseiten</h2><button class="muted" id="allSubjects">Alle Fächer ${icon('arrow-right')}</button></div>
 <div class="subjectGrid">${Object.keys(subjectNames).map(subjectBox).join('')}</div>`
 $('#newTask').onclick=()=>{openEdit();form.elements.date.value=key(new Date())}
 $('#openOnly').onclick=()=>{showCompleted=false;dashboard()}
 $('#completedOnly').onclick=()=>{showCompleted=true;dashboard()}
 $('#about').onclick=showSources
 $('#personal').onclick=()=>{showSources();$('#oral').focus()}
 $('#allTasks').onclick=()=>go(3,current?dateOf(current.date):selected)
 $('#allSubjects').onclick=()=>go(1)
 root.querySelectorAll('.subjectTitle').forEach(button=>button.onclick=()=>{
  subject=button.dataset.subject
  areaFilter=''
  go(1)
 })
 root.querySelectorAll('.examLink').forEach((el,i)=>el.onclick=()=>{
  if(exams[i][0]==='P5'&&oralPending())return showSources()
  go(4,dateOf(el.dataset.day))
 })
 const queue=$('#queue')
 if(!next.length)queue.innerHTML='<div class="summary">'+(showCompleted?'Noch keine Einheiten abgehakt.':'Alle Einheiten erledigt.')+'</div>'
 for(const task of next.slice(0,5))queue.append(card(task,true))
}
let subject='BRC',onlyOpen=false,areaFilter=''
function library(){
 const root=$('#library')
 const names=[...new Set([...Object.keys(subjectNames),...data.map(t=>canonical(t.subject))])]
 if(!names.includes(subject))subject='BRC'
 const tasks=ordered(data.filter(t=>canonical(t.subject)===subject))
 const filtered=tasks.filter(t=>(!onlyOpen||!t.done)&&(!areaFilter||String(t.area)===areaFilter))
 const done=tasks.filter(t=>t.done).length
 const totals=Object.hasOwn(areas,subject)?areas[subject]:null
 root.innerHTML=`<div class="row topLine"><div><div class="eyebrow">Abitur 2027</div><h1>Meine Fächer</h1></div>
 <button class="outline" id="basis">${icon('info')} Quellen</button></div>
 <div class="choices">${names.map(s=>`<button aria-pressed="${s===subject}" ${style(s)}>${icon(color(s)[1])}${escapeText(s)}</button>`).join('')}</div>
 <div class="course" ${style(subject)}>
 <div><h2>${escapeText(Object.hasOwn(subjectNames,subject)?subjectNames[subject]:subject)}</h2>
 <p>${done} von ${tasks.length} erledigt · ${time(sum(tasks))} geplant</p>
 ${Object.hasOwn(reviewFrom,subject)?'<p>Endspurt ab '+human(reviewFrom[subject])+' · Wiederholen und Prüfungen üben</p>':''}
 ${bar(tasks.length?Math.round(done*100/tasks.length):0)}
 <p>${({BIN:'Übungsplan aus deinen Kursmaterialien · Abiturumfang noch abgleichen',Mathe:'Kerncurriculum BG Wirtschaft eA · Jahrgangshinweise noch abgleichen',BRC:'Schulplan 2027 · drei Schwerpunkte und Rechengrundlagen',VWL:'Schulplan 2027 · fünf Schwerpunkte und mündliche Übungen'})[subject]||''}</p></div>
 <div class="linkList">${linksFor(subject).map(id=>link(id)).join('')}</div></div>
 <div class="row subLine"><h2>Lerneinheiten</h2><label><input id="only" type="checkbox" ${onlyOpen?'checked':''}> Nur offene</label></div>
 ${totals?`<select aria-label="Schwerpunkt filtern" id="area"><option value="">Alle Themen (${tasks.length})</option>${totals.map((name,i)=>'<option value="'+i+'">'+name+' ('+tasks.filter(t=>t.area===i).length+')</option>').join('')}</select>`:''}
 <div id="groups"></div>`
 $('#basis').onclick=showSources
 root.querySelectorAll('.choices button').forEach((btn,i)=>btn.onclick=()=>{subject=names[i];areaFilter='';library()})
 $('#only').onchange=e=>{onlyOpen=e.target.checked;library()}
 if(totals){
  $('#area').value=areaFilter
  $('#area').onchange=e=>{areaFilter=e.target.value;library();$('#area').focus({preventScroll:true})}
 }
 const groups=$('#groups')
 if(!filtered.length)groups.textContent='Keine passenden Einheiten.'
 for(const t of filtered){
 const el=card(t,true)
 if(totals?.[t.area]){
 const area=document.createElement('small')
 area.textContent=totals[t.area]
 el.querySelector('.details').append(area)
 }
 groups.append(el)
 }
}
render()
