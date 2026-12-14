import assert from 'node:assert/strict'
import test from 'node:test'
import { settings, pathTo, walkable, distance } from '../.vitepress/theme/cabin/room.js'
import { calendar } from '../.vitepress/theme/cabin/environment.js'

const rooms = Object.values(settings).flatMap(s => [s.wide,s.tall])
for (const room of rooms) {
  test(`${room.image}: every approach is reachable without crossing furniture`, () => {
    const targets = [...room.spots, ...[room.spawn,...room.beds].map(([x,y]) => ({x,y}))]
    for (const from of targets) {
      assert.ok(walkable(room,from.x,from.y),from.id)
      for (const to of targets) {
        let start = from
        const path = pathTo(room,start,to)
        assert.equal(path.at(-1),to,`${from.id} to ${to.id}`)
        for (const end of path) {
          const steps = Math.ceil(distance(start,end))
          for (let i=0;i<steps;i++) {
            const x = start.x + (end.x-start.x)*i/steps
            const y = start.y + (end.y-start.y)*i/steps
            assert.ok(walkable(room,x,y),`${from.id} to ${to.id}: ${x}, ${y}`)
          }
          start = end
        }
      }
    }
    assert.deepEqual(pathTo(room,targets[0],{x:0,y:0}),[])
  })
}
test('layout changes preserve the set of destinations', () => {
  const ids = room => room.spots.map(s=>s.id).filter(id=>id!=='welcome').sort()
  for (const room of rooms) assert.deepEqual(ids(room), ids(settings.study.wide))
  assert.notEqual(settings.study.hero,settings.timber.hero)
  assert.equal(new Set(rooms.map(r=>r.image)).size,4)
  assert.equal(new Set(rooms.map(r=>r.front)).size,4)
})
test('local time, seasons and festival decorations', () => {
  const date = (m,d,h) => calendar(new Date(2026,m-1,d,h,4))
  assert.deepEqual([4,7,12,17,19].map(h=>date(6,1,h).period),['夜晚','清晨','白天','黄昏','夜晚'])
  assert.deepEqual([1,4,7,10].map(m=>date(m,1,1).season),['冬','春','夏','秋'])
  assert.equal(date(2,17,7).festival,'春节')
  assert.equal(date(12,25,11).festival,'圣诞')
  assert.equal(date(6,1,0).time,'00:04')
})
