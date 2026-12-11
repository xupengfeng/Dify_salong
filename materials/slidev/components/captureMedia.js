const captures = import.meta.glob('../captures/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const officials = import.meta.glob('../official/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

export function findCapture(stem, fallbackStem = '') {
  const candidates = fallbackStem ? [stem, fallbackStem] : [stem]
  for (const name of candidates) {
    if (!name) continue
    for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
      const url = captures[`../captures/${name}.${ext}`]
      if (url) return url
    }
  }
  return ''
}

export function findOfficial(assetPath) {
  if (!assetPath) return ''
  return officials['../official/' + assetPath.split('/').pop()] || ''
}
