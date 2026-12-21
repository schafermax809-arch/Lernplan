// Run with node --test tests/plan.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const src=readFileSync(new URL('../plan.js',import.meta.url),'utf8')
const {tasks,areas,materials,chapters,buffers,originalPlan,synchronizePlan,
  sessionParts,breakMinutes,reviewFrom,examSteps}=runInNewContext(
  src+`;({tasks:buildPlan(),areas,materials,chapters,buffers,originalPlan,synchronizePlan,
    sessionParts,breakMinutes,reviewFrom,examSteps})`)
const exams={BRC:'2027-04-08',Mathe:'2027-05-05',BIN:'2027-04-26',VWL:'2027-05-19'}
const blocked=new Set([...Object.values(exams),...buffers,
  '2027-01-26','2027-01-29','2027-02-11','2027-04-21','2027-04-30'])

test('Termine, Ruhezeiten und Überschneidungen',()=>{
  const ends=new Map()
  assert.equal(tasks.length,181)
  assert.equal(new Set(buffers).size,23)
  for(const t of tasks){
    const from=Date.parse(t.date+'T'+t.start+'Z')
    assert.equal(new Date(from).toISOString().slice(0,10),t.date)
    assert.ok(t.date<exams[t.subject]&&!blocked.has(t.date),t.date)
    assert.ok(t.date<'2027-02-01'||t.date>'2027-02-07',t.date)
    assert.ok(from>=(ends.get(t.date)||0)+25*60000,t.date)
    assert.notEqual(new Date(from).getUTCDay(),0)
    assert.ok(!['2026-12-24','2026-12-25','2026-12-26','2027-01-01'].includes(t.date))
    assert.ok(t.minutes>0&&t.minutes<=150)
    const end=from+(t.minutes+breakMinutes(t))*60000
    assert.ok(new Date(end).getUTCHours()<20)
    ends.set(t.date,end)
  }
})
test('Arbeitsaufträge und Themenabdeckung',()=>{
  for(const t of tasks){
    assert.ok(t.notes?.length>50,t.topic)
    assert.ok(t.topic&&t.topic.length<=100)
    assert.ok(areas[t.subject][t.area])
    assert.equal(materials[t.resource][0],t.subject)
  }
  for(const [name,topics] of Object.entries(areas)){
    topics.forEach((topic,i)=>assert.ok(tasks.some(t=>t.subject===name&&t.area===i),topic))
  }
  for(const title of Object.keys(chapters))assert.ok(tasks.some(t=>t.topic===title),title)
  assert.equal(new Set(tasks.map(t=>t.resource)).size,9)
})

test('Alle bisherigen Lernziele, Schultage und Fachzuordnungen bleiben erhalten',()=>{
 const original=originalPlan()
 assert.equal(original.length,119)
 assert.equal(new Set(tasks.map(t=>t.topic)).size,tasks.length)
 for(const t of original){
  const next=tasks.find(n=>n.topic===t.topic)
  assert.ok(next,t.topic)
  for(const field of ['date','area','subject','resource'])assert.equal(next[field],t[field],t.topic)
  assert.ok(next.notes.startsWith(t.notes))
 }
})

test('Fächerwechsel, Gewichtung und Wiederholungsphasen',()=>{
 const dates=new Set(tasks.map(t=>t.date))
 assert.equal(dates.size,101)
 let pairs=0
 for(const date of dates){
  const day=tasks.filter(t=>t.date===date)
  assert.ok(day.length<=2)
  if(day.length===2){
   pairs++
   assert.notEqual(day[0].subject,day[1].subject,date)
   assert.ok(day[1].start>='14:30')
   if(day[0].start==='16:30')assert.ok(day[0].minutes+day[1].minutes<=100)
  }
 }
 assert.equal(pairs,80)
 const sum=list=>list.reduce((minutes,t)=>minutes+t.minutes,0)
 assert.equal(sum(tasks),136*60)
 const totals={}
 for(const [name,exam] of Object.entries(exams)){
  const subject=tasks.filter(t=>t.subject===name)
  totals[name]=sum(subject)
  assert.ok(Date.parse(exam)-Date.parse(reviewFrom[name])>=14*86400000)
  const final=subject.filter(t=>t.date>=reviewFrom[name])
  assert.ok(final.some(t=>t.mode==='Prüfungstraining'))
  assert.ok(final.some(t=>t.mode==='Wiederholung'))
  assert.ok(final.every(t=>t.mode!=='Übung'))
 }
 assert.ok(Math.min(totals.BRC,totals.Mathe)>Math.max(totals.VWL,totals.BIN))
 assert.equal(tasks.filter(t=>t.mode==='Wiederholung').length,84)
 assert.equal(tasks.filter(t=>t.mode==='Prüfungstraining').length,15)
})

test('Timer und Lernzeit berücksichtigen kurze und lange Pausen sowie durchgehende Prüfungen',()=>{
 for(const t of tasks){
  const parts=sessionParts(t)
  const focus=parts.filter(p=>p.label!=='Pause')
  assert.equal(focus.reduce((a,p)=>a+p.minutes,0),t.minutes,t.topic)
  if(t.mode==='Prüfungstraining'){
   assert.equal(breakMinutes(t),0)
   if(examSteps[t.topic])assert.equal(parts.length,examSteps[t.topic].length)
  }else{
   assert.ok(focus.every(p=>p.minutes<=25))
   assert.equal(breakMinutes(t),Math.floor((t.minutes-1)/25)*5+(t.minutes===100?25:0))
  }
 }
 const extended=sessionParts({minutes:125,mode:'Übung'})
 assert.deepEqual(Array.from(extended,s=>s.minutes),[25,5,25,5,25,5,25,25,25])
 assert.equal(extended[7].label,'Pause')
 assert.equal(breakMinutes({minutes:45}),0)
 assert.equal(sessionParts({topic:'Generalprobe BRC',minutes:100,mode:'Prüfungstraining'}).length,1)
})

test('Aktualisierung bewahrt eigene, erledigte, gelöschte und verschobene Einträge',()=>{
 const old=originalPlan()
 const today='2026-12-21'
 const plain=synchronizePlan(old,{},true,today)
 assert.deepEqual(plain,tasks)
 assert.deepEqual(synchronizePlan(plain,{},true,today),plain)
 old[0].done=true
 old[1].notes+=' Meine Ergänzung.'
 old[2].start='19:00'
 const removed=old.splice(3,1)[0]
 old.push({subject:'Physik',date:'2027-01-04',topic:'Selbst geplant',minutes:30})
 const pages={'2027-01-05':{buffer:true},'2027-01-06':{h18:'Training'},'2027-01-07':{notes:'Seite 31'}}
 const next=synchronizePlan(old,pages,true,today)
 const on=(list,d)=>list.filter(t=>t.date===d)
 for(const date of ['2026-12-21','2026-12-22','2026-12-23','2027-01-04','2027-01-05','2027-01-06']){
   assert.deepEqual(on(next,date),on(old,date))
 }
 assert.ok(!next.some(t=>t.date===removed.date))
 assert.equal(on(next,'2027-01-07').length,2)
 assert.equal(pages['2027-01-07'].notes,'Seite 31')
 const later=synchronizePlan(originalPlan(),{},true,'2027-01-01')
 assert.equal(on(later,'2026-12-21').length,1)
 assert.equal(on(later,'2027-01-04').length,2)
})
