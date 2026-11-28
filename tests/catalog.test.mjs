import test from 'node:test'
import assert from 'node:assert/strict'
import { collectTrees } from '../src/trees/validate.mjs'

const sample = {
  id: 'paper-pine', title: '종이 소나무', author: '솔',
  description: '종이를 접듯 글자를 모은 나무.', medium: '웹',
  website: 'https://example.com/paper-pine', Preview: () => null,
}

test('folder order defines the catalogue without requiring optional metadata', () => {
  const second = { ...sample, id: 'second' }
  assert.deepEqual(collectTrees({
    './02-second/index.jsx': second, './01-paper-pine/index.jsx': sample,
  }), [sample, second])
})

test('two folders cannot publish the same work id', () => {
  assert.throws(() => collectTrees({ a: sample, b: sample }), /중복.*paper-pine/)
})

test('a work and its source must link to an HTTP or HTTPS site', () => {
  for (const field of ['website', 'source']) {
    for (const value of ['javascript:alert(1)', '//example.com', 'potato']) {
      assert.throws(() => collectTrees({ x: { ...sample, [field]: value } }), new RegExp(field))
    }
  }
})

test('names, medium, identifier and preview are checked with the entry path', () => {
  for (const [field, value] of [
    ['author', '  '], ['title', null], ['description', ''],
    ['medium', '포스터'], ['id', '../tree'], ['Preview', undefined],
  ]) {
    assert.throws(() => collectTrees({ entryPath: { ...sample, [field]: value } }),
      error => error.message.includes('entryPath') && error.message.includes(field))
  }
})
