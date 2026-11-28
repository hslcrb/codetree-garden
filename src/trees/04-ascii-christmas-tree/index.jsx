import React from 'react'
import TreePrint from '../../art/TreePrint.jsx'

export default {
  id: 'ascii-christmas-tree',
  title: 'ASCII Christmas Tree',
  author: 'raypan891108',
  description: '화면을 누르면 징글벨에 맞춰 전구가 깜빡입니다. 트리 아래에 인사를 적어 나만의 카드 링크를 보낼 수 있어요.',
  medium: '웹',
  technology: 'JavaScript',
  year: 2026,
  website: 'https://raypan891108.github.io/ChristmasTree/',
  source: 'https://github.com/raypan891108/ChristmasTree',
  Preview() {
    return <TreePrint variant="melody" />
  },
}
