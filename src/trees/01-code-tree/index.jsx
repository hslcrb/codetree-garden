import React from 'react'
import TreePrint from '../../art/TreePrint.jsx'

export default {
  id: 'code-tree-2027',
  title: 'CODE TREE / 2027',
  author: '이호세',
  authorHandle: '@hslcrb',
  description: '숫자로 짠 트리가 한 바퀴 도는 동안, 선물 상자 너머로 순록의 썰매가 지나갑니다.',
  medium: '웹',
  technology: 'Common Lisp',
  year: 2026,
  website: 'https://trees.rhee.life/',
  source: 'https://github.com/hslcrb/trees',
  Preview() {
    return <TreePrint variant="lisp" />
  },
}
