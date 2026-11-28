import React from 'react'
import { scenes } from './scenes.mjs'
import './plates.css'

const descriptions = {
  hero: '금빛 전구가 걸린 ASCII 전나무와 눈 덮인 겨울 숲',
  lisp: '0과 1을 잎처럼 쌓은 ASCII 전나무',
  love: '일곱 상자 위로 불빛을 드리운 ASCII 크리스마스트리',
  orbit: '차가운 별빛을 따라 나선으로 감기는 ASCII 트리',
  melody: '양쪽 음표와 이퀄라이저 사이에 선 금빛 ASCII 크리스마스트리',
}

const horizontal = 7.25
const vertical = 9.2

// Build immutable plates once. Pausing changes a CSS property on the parent SVG.
const rendered = Object.fromEntries(Object.entries(scenes).map(([name, scene]) => [
  name,
  scene.rows.map((row, y) => (
    <text key={y} x="0" y={vertical * (y + 1)} aria-hidden="true">
      {row.map(({ column, text, tone }) => (
        <tspan
          key={column}
          x={column * horizontal}
          textLength={text.length * horizontal}
          lengthAdjust="spacingAndGlyphs"
          className={`ascii-tone-${tone}`}
        >{text}</tspan>
      ))}
    </text>
  )),
]))

export default function AsciiPlate({ name, playing = false }) {
  const { width, height } = scenes[name]
  return (
    <svg
      className={`ascii-plate ascii-plate-${name}`}
      data-playing={playing ? 'true' : 'false'}
      viewBox={`0 0 ${width * horizontal} ${height * vertical + 4}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={descriptions[name]}
      xmlSpace="preserve"
    >
      {rendered[name]}
    </svg>
  )
}
