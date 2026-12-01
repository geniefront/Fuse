import assert from 'node:assert/strict'
import { test } from 'node:test'
import { searchEngine } from './engine.mjs'

const search = searchEngine([
  {
    title: 'Shipment tracking',
    category: 'shipping',
    summary: 'Check movement'
  },
  { title: 'Refund invoice', category: 'billing', summary: 'Credit note' }
])
test('a typo still finds the title', () => {
  assert.equal(search('shipmnt', 'all')[0].title, 'Shipment tracking')
})
test('category filter both queried and blank input;', () => {
  assert.equal(search('shipmnt', 'shipping')[0].title, 'Shipment tracking')
  assert.equal(search('shipmnt', 'billing').length, 0)
  assert.equal(search('', 'billing')[0].title, 'Refund invoice')
})
