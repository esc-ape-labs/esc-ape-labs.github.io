// Chinese has no spaces, so a browser may break a heading between any two characters,
// including in the middle of a word ("穩 / 定"). This splits a heading into words; each
// is then set as an unbreakable unit, so lines can only break between words.

const OPENING = '（「『《〈【(“‘'

/** Splits Chinese text into parts that must not be broken across lines. */
export function splitPhrases(text: string): string[] {
  if (typeof Intl.Segmenter !== 'function') {
    return [text]
  }

  const segmenter = new Intl.Segmenter('zh-TW', { granularity: 'word' })
  const parts: string[] = []
  let carry = ''
  let lastWasSingle = false
  let afterDe = false

  for (const { segment, isWordLike } of segmenter.segment(text)) {
    if (/^\s+$/.test(segment)) {
      // Spaces stay as parts of their own, so the gap around Latin words is kept.
      parts.push(carry + segment)
      carry = ''
      lastWasSingle = false
      afterDe = false
    } else if (OPENING.includes(segment)) {
      // An opening bracket or quote belongs to the word after it.
      carry += segment
    } else if (!isWordLike || segment === '的') {
      // Punctuation and the particle 的 belong to the word before them.
      if (parts.length > 0) parts[parts.length - 1] += segment
      else parts.push(segment)
      lastWasSingle = false
      afterDe = segment === '的'
    } else if (segment.length === 1 && (lastWasSingle || afterDe) && !carry) {
      // Neighbouring single characters are usually one word the dictionary missed (監 + 控),
      // and a single character after 的 reads with it (需求的 + 人), so neither starts a line alone.
      parts[parts.length - 1] += segment
      afterDe = false
    } else {
      parts.push(carry + segment)
      carry = ''
      lastWasSingle = segment.length === 1
      afterDe = false
    }
  }

  if (carry) parts.push(carry)

  return parts
}
