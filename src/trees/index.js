import { collectTrees } from './validate.mjs'

const entries = import.meta.glob('./*/index.jsx', { eager: true, import: 'default' })

export const trees = collectTrees(entries)
