import test from 'node:test'
import assert from 'node:assert/strict'
import {rotations, degrees, ticks, select} from '../web/model.mjs'
import {choose} from '../web/ui.mjs'
test('fractional clock and full rotation markers',()=>{
  assert.equal(rotations(377,100),37.7)
  assert.equal(ticks(377).length,37)
  assert.equal(ticks(10).at(-1),100)
  assert.equal(degrees(.25),90)
  assert.equal(rotations(41,0),0)
})
test('extra records work in both filters and URL selection',()=>{
  const data=[{id:'new',what:'J1234−5678',project:'Other',category:'Discovery'}]
  assert.equal(select(data,'j1234-5678','Other','').length,1)
  assert.equal(select(data,'','Other','Model').length,0)
  assert.deepEqual(choose(['new','new'],data,[]),['new','new'])
  assert.deepEqual(choose(['unknown','new'],data,[]),[])
})
