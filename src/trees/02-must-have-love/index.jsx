import React from 'react'
import TreePrint from '../../art/TreePrint.jsx'

export default {
  id: 'must-have-love',
  title: 'Must Have Love',
  author: '이호세',
  authorHandle: '@hslcrb',
  description: '일곱 선물 상자가 열리고 황금 종이 흔들립니다. 에메랄드빛 트리가 주인공인 40초 무음 단편.',
  medium: '영상',
  technology: 'Python',
  year: 2026,
  website: 'https://github.com/hslcrb/must-have-love-ascii/releases/tag/v1.0.0',
  source: 'https://github.com/hslcrb/must-have-love-ascii',
  Preview() {
    return <TreePrint variant="love" />
  },
}
