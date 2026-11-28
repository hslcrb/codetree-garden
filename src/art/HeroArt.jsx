import React from 'react'
import AsciiPlate from './AsciiPlate.jsx'

export default function HeroArt({ playing = true }) {
  return <AsciiPlate name="hero" playing={playing} />
}
