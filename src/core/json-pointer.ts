/**
 * Minimal RFC 6901 JSON Pointer utilities for the reactive data model.
 */

function tokenize(pointer: string): string[] {
  if (pointer === '' || pointer === '/') return []
  if (!pointer.startsWith('/')) pointer = '/' + pointer
  return pointer
    .slice(1)
    .split('/')
    .map((t) => t.replace(/~1/g, '/').replace(/~0/g, '~'))
}

export function resolveJsonPointer(obj: unknown, pointer: string): unknown {
  const tokens = tokenize(pointer)
  let current: unknown = obj
  for (const token of tokens) {
    if (current === null || current === undefined) return undefined
    if (Array.isArray(current)) {
      const idx = Number(token)
      current = Number.isNaN(idx) ? undefined : current[idx]
    } else if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[token]
    } else {
      return undefined
    }
  }
  return current
}

export function setJsonPointer(
  obj: Record<string, unknown>,
  pointer: string,
  value: unknown,
) {
  const tokens = tokenize(pointer)
  if (tokens.length === 0) {
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      Object.assign(obj, value)
    }
    return
  }

  let current: Record<string, unknown> = obj
  for (let i = 0; i < tokens.length - 1; i++) {
    const token = tokens[i]
    if (!(token in current) || typeof current[token] !== 'object') {
      const nextToken = tokens[i + 1]
      current[token] = /^\d+$/.test(nextToken) ? [] : {}
    }
    current = current[token] as Record<string, unknown>
  }

  const last = tokens[tokens.length - 1]
  current[last] = value
}
