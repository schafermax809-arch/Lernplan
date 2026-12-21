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
 const index=[/mathe/i,/engl|span|franz/i,/vwl|geschichte|brc/i,/bio/i,/informatik/i,/deutsch/i].findIndex(re=>re.test(s))
 return palette[index<0?[...s].reduce((n,c)=>n+c.charCodeAt(0),0)%palette.length:index]
}
function style(s){const [a,b]=color(s);return `style="--color:${a};--light:${b}"`}
let selected=new Date(),tab=0,editing
const samples=[
 ['Mathematik','Ableitungsregeln anwenden',45,'Leite fünf Funktionen ab und prüfe die Ergebnisse.'],
 ['Englisch','Eine Rede analysieren',30,'Markiere drei Stilmittel und beschreibe ihre Wirkung.'],
 ['VWL','Geldpolitik der EZB',45,'Erkläre, wie eine Leitzinserhöhung die Nachfrage beeinflusst.'],
 ['Biologie','Stoffkreisläufe im Ökosystem',30,'Zeichne den Kohlenstoffkreislauf.'],
 ['Informatik','Schleifen in PHP',40,'Schreibe eine Schleife, die alle geraden Zahlen bis 20 ausgibt.'],
 ['Deutsch','Argumentation aufbauen',25,'Formuliere eine These mit Begründung und Beispiel.']]
function example(){
 return Array.from({length:7},(_,i)=>{
 const offset=i-(selected.getDay()+6)%7
 return Array.from({length:offset===0?3:i===6?0:2},(_,j)=>{
 const [subject,topic,minutes,notes]=samples[(offset*2+j+12)%6]
 return {subject,topic,minutes,notes,date:key(shift(selected,offset)),demo:true,done:offset<0}
 })
 }).flat()
}
const storage='lernpfad-v1'
let data=JSON.parse(localStorage.getItem(storage)??'null')??example()
function save(){localStorage.setItem(storage,JSON.stringify(data));render()}
document.querySelectorAll('nav button').forEach((el,i)=>{
 el.insertAdjacentHTML('afterbegin',icon(['calendar-days','book-open','chart-column'][i]))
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
 document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('active',tab===i);b.setAttribute('aria-pressed',tab===i)})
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
 if(data.some(t=>t.demo)){
 $('footer').insertAdjacentHTML('beforeend','<button>Beispiele entfernen</button>')
 $('footer button').onclick=()=>{if(confirm('Alle unveränderten Beispiele entfernen?')){data=data.filter(t=>!t.demo);save()}}
 }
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
function openEdit(t){
 editing=t
 $('#formTitle').textContent=t?'Einheit bearbeiten':'Neue Lerneinheit'
 $('#remove').style.visibility=t?'visible':'hidden'
 $('#subjects').replaceChildren(...Array.from(new Set(data.map(t=>t.subject)),s=>new Option(s,s)))
 form.reset()
 for(const [k,v] of Object.entries(t??{date:key(selected),minutes:30}))if(form.elements.namedItem(k))form.elements.namedItem(k).value=v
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
 selected=new Date(values.date+'T12:00')
 tab=0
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
save()
