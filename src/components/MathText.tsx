const SCRIPTS: Record<string, { tag: 'sup' | 'sub'; digit: string }> = {
  '²': { tag: 'sup', digit: '2' },
  '³': { tag: 'sup', digit: '3' },
  '₀': { tag: 'sub', digit: '0' },
  '₁': { tag: 'sub', digit: '1' },
}

/** 본문 글꼴의 ²·₁ 같은 글자는 너무 작게 나오는 경우가 있어 <sup>, <sub>으로 그린다. */
export function MathText({ text }: { text: string }) {
  return text.split(/([²³₀₁])/).map((part, i) => {
    const script = SCRIPTS[part]
    if (!script) return part
    const Tag = script.tag
    return <Tag key={i}>{script.digit}</Tag>
  })
}
