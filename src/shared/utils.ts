export function classNames(...c: Array<string | false | null | undefined>) {
  return c.filter(Boolean).join(' ')
}

// generate a deterministic HSL color from a string (good for token avatars)
export function colorFromString(s: string) {
  let hash = 0
  for (let i = 0; i < s.length; i++) {
    // simple hash
    hash = s.charCodeAt(i) + ((hash << 5) - hash)
    hash = hash & hash
  }
  const h = Math.abs(hash) % 360
  const sPct = 60 + (Math.abs(hash) % 20) // 60-79
  const lPct = 40 // keep medium lightness for contrast
  return `hsl(${h} ${sPct}% ${lPct}%)`
}
