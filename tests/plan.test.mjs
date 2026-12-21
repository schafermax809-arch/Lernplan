// Run with node --test tests/plan.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const src=readFileSync(new URL('../plan.js',import.meta.url),'utf8')
const {tasks,areas,materials,chapters,buffers}=runInNewContext(
  src+';({tasks:buildPlan(),areas,materials,chapters,buffers})')
const exams={BRC:'2027-04-08',Mathe:'2027-05-05',BIN:'2027-04-26',VWL:'2027-05-19'}
const blocked=new Set([...Object.values(exams),...buffers,
  '2027-01-26','2027-01-29','2027-02-11','2027-04-21','2027-04-30'])

test('Termine, Ruhezeiten und Überschneidungen',()=>{
  const ends=new Map()
  assert.equal(tasks.length,119)
  assert.equal(new Set(buffers).size,23)
  for(const t of tasks){
    const from=Date.parse(t.date+'T'+t.start+'Z')
    assert.equal(new Date(from).toISOString().slice(0,10),t.date)
    assert.ok(t.date<exams[t.subject]&&!blocked.has(t.date),t.date)
    assert.ok(t.date<'2027-02-01'||t.date>'2027-02-07',t.date)
    assert.ok(from>=(ends.get(t.date)||0),t.date)
    assert.ok(t.minutes>0&&t.minutes<=150)
    ends.set(t.date,from+t.minutes*60000)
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
