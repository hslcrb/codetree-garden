import React from 'react'
import TreePrint from '../../art/TreePrint.jsx'

export default {
  id: 'noite-de-natal',
  title: 'Noite de Natal · ASCII',
  author: 'Gustavo Campelo',
  authorHandle: '@gustavocampelo',
  description: '눈 내리는 밤, 빈 가지에 솔잎과 장식이 차례로 돋습니다. 꼭대기 별이 뜨면 완성된 트리를 돌려 보세요.',
  medium: '웹',
  technology: 'React / TypeScript',
  year: 2026,
  website: 'https://gustavocampelo.github.io/christmas-tree/',
  source: 'https://github.com/gustavocampelo/christmas-tree',
  Preview() {
    return <TreePrint variant="orbit" />
  },
}
