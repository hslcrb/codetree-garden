function requireWebUrl(value, field, path) {
  let url
  try {
    url = new URL(value)
  } catch {
    throw new Error(`${path}: ${field}에 원작의 전체 주소를 적어 주세요.`)
  }
  if (!['https:', 'http:'].includes(url.protocol)) {
    throw new Error(`${path}: ${field}에는 HTTP 또는 HTTPS 주소를 사용해 주세요.`)
  }
}

export function collectTrees(entries) {
  const seen = new Set()
  return Object.keys(entries).sort().map(path => {
    const tree = entries[path]
    for (const field of ['id', 'title', 'author', 'description', 'medium', 'website']) {
      if (typeof tree?.[field] !== 'string' || !tree[field].trim()) {
        throw new Error(`${path}: 카드에 필요한 ${field} 값이 비어 있어요.`)
      }
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tree.id)) {
      throw new Error(`${path}: id에는 영문 소문자, 숫자, 단어 사이의 하이픈을 사용해 주세요.`)
    }
    if (seen.has(tree.id)) throw new Error(`${path}: 중복된 작품 id '${tree.id}'`)
    if (!['웹', '영상'].includes(tree.medium)) throw new Error(`${path}: medium은 웹 또는 영상이어야 해요.`)
    if (typeof tree.Preview !== 'function') throw new Error(`${path}: Preview 함수 컴포넌트가 필요해요.`)
    requireWebUrl(tree.website, 'website', path)
    if (tree.source != null) requireWebUrl(tree.source, 'source', path)
    seen.add(tree.id)
    return tree
  })
}
