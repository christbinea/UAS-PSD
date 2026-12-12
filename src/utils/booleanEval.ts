import type { BooleanEquivConfig } from '../types/quiz';

type Token =
  | { type: 'VAR'; name: string }
  | { type: 'CONST'; value: 0 | 1 }
  | { type: 'OP'; op: 'AND' | 'OR' | 'XOR' | 'XNOR' | 'NOT' | 'PRIME' }
  | { type: 'LPAREN' }
  | { type: 'RPAREN' };

function tokenize(expr: string, vars: string[]): Token[] | null {
  const normalized = expr
    .trim()
    .replace(/[’‘`]/g, "'")
    .replace(/[·•∗]/g, '*')
    .replace(/⊕/g, '^')
    .replace(/¬/g, '!');

  if (!normalized) return null;

  // Sort variable names longest-first so QA matches before Q, Q1 before Q, etc.
  const sortedVars = [...vars].sort((a, b) => b.length - a.length);
  const tokens: Token[] = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'LPAREN' });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'RPAREN' });
      i++;
      continue;
    }
    if (ch === "'") {
      tokens.push({ type: 'OP', op: 'PRIME' });
      i++;
      continue;
    }
    if (ch === '!' || ch === '~') {
      tokens.push({ type: 'OP', op: 'NOT' });
      i++;
      continue;
    }
    if (ch === '+') {
      tokens.push({ type: 'OP', op: 'OR' });
      i++;
      continue;
    }
    if (ch === '*' || ch === '.' || ch === '&') {
      tokens.push({ type: 'OP', op: 'AND' });
      i++;
      continue;
    }
    if (ch === '^') {
      tokens.push({ type: 'OP', op: 'XOR' });
      i++;
      continue;
    }

    // Keyword operators (case-insensitive, bounded by non-letter or after space)
    const rest = normalized.slice(i);
    const kwMatch = rest.match(/^(XNOR|XOR|AND|OR|NOT)\b/i);
    if (kwMatch) {
      const kw = kwMatch[1].toUpperCase() as 'XNOR' | 'XOR' | 'AND' | 'OR' | 'NOT';
      tokens.push({ type: 'OP', op: kw });
      i += kwMatch[1].length;
      continue;
    }

    // Constants 0 or 1
    if ((ch === '0' || ch === '1') && !sortedVars.some((v) => rest.toUpperCase().startsWith(v.toUpperCase()))) {
      tokens.push({ type: 'CONST', value: ch === '1' ? 1 : 0 });
      i++;
      continue;
    }

    // Variable match (case-insensitive)
    let matchedVar: string | null = null;
    for (const v of sortedVars) {
      if (rest.slice(0, v.length).toUpperCase() === v.toUpperCase()) {
        matchedVar = v;
        break;
      }
    }
    if (matchedVar) {
      tokens.push({ type: 'VAR', name: matchedVar });
      i += matchedVar.length;
      continue;
    }

    return null;
  }

  // Insert implicit AND tokens where adjacent atoms occur (e.g. XQ1'Q0 -> X AND Q1' AND Q0)
  const withImplicitAnd: Token[] = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const cur = tokens[idx];
    if (idx > 0) {
      const prev = tokens[idx - 1];
      const prevEndsAtom =
        prev.type === 'VAR' ||
        prev.type === 'CONST' ||
        prev.type === 'RPAREN' ||
        (prev.type === 'OP' && prev.op === 'PRIME');
      const curStartsAtom =
        cur.type === 'VAR' ||
        cur.type === 'CONST' ||
        cur.type === 'LPAREN' ||
        (cur.type === 'OP' && cur.op === 'NOT');
      if (prevEndsAtom && curStartsAtom) {
        withImplicitAnd.push({ type: 'OP', op: 'AND' });
      }
    }
    withImplicitAnd.push(cur);
  }

  return withImplicitAnd;
}

function evaluateTokens(tokens: Token[], env: Record<string, 0 | 1>): 0 | 1 {
  let pos = 0;

  function peek(): Token | undefined {
    return tokens[pos];
  }

  function consume(): Token {
    return tokens[pos++];
  }

  // Precedence: OR < XOR/XNOR < AND < NOT/PRIME
  function parseOr(): 0 | 1 {
    let left = parseXor();
    while (peek()?.type === 'OP' && (peek() as { type: 'OP'; op: string }).op === 'OR') {
      consume();
      const right = parseXor();
      left = left | right ? 1 : 0;
    }
    return left;
  }

  function parseXor(): 0 | 1 {
    let left = parseAnd();
    while (
      peek()?.type === 'OP' &&
      ((peek() as { type: 'OP'; op: string }).op === 'XOR' ||
        (peek() as { type: 'OP'; op: string }).op === 'XNOR')
    ) {
      const op = (consume() as { type: 'OP'; op: 'XOR' | 'XNOR' }).op;
      const right = parseAnd();
      left = op === 'XOR' ? (left ^ right ? 1 : 0) : left === right ? 1 : 0;
    }
    return left;
  }

  function parseAnd(): 0 | 1 {
    let left = parseUnary();
    while (peek()?.type === 'OP' && (peek() as { type: 'OP'; op: string }).op === 'AND') {
      consume();
      const right = parseUnary();
      left = left & right ? 1 : 0;
    }
    return left;
  }

  function parseUnary(): 0 | 1 {
    if (peek()?.type === 'OP' && (peek() as { type: 'OP'; op: string }).op === 'NOT') {
      consume();
      return parseUnary() === 1 ? 0 : 1;
    }
    let val = parsePrimary();
    while (peek()?.type === 'OP' && (peek() as { type: 'OP'; op: string }).op === 'PRIME') {
      consume();
      val = val === 1 ? 0 : 1;
    }
    return val;
  }

  function parsePrimary(): 0 | 1 {
    const tok = peek();
    if (!tok) throw new Error('Unexpected end of expression');
    if (tok.type === 'VAR') {
      consume();
      return env[tok.name];
    }
    if (tok.type === 'CONST') {
      consume();
      return tok.value;
    }
    if (tok.type === 'LPAREN') {
      consume();
      const val = parseOr();
      if (peek()?.type !== 'RPAREN') throw new Error('Missing closing parenthesis');
      consume();
      return val;
    }
    throw new Error('Unexpected token');
  }

  const result = parseOr();
  if (pos !== tokens.length) throw new Error('Trailing tokens');
  return result;
}

/**
 * Checks whether two Boolean expressions are logically equivalent over all
 * non-don't-care variable assignments.
 */
export function areBooleanExpressionsEquivalent(
  userExpr: string,
  expectedExpr: string,
  config: BooleanEquivConfig
): boolean {
  const userTokens = tokenize(userExpr, config.vars);
  const expectedTokens = tokenize(expectedExpr, config.vars);
  if (!userTokens || !expectedTokens) return false;

  const dcSet = new Set(config.dontCares ?? []);
  const n = config.vars.length;
  const totalRows = 1 << n;

  try {
    for (let mask = 0; mask < totalRows; mask++) {
      if (dcSet.has(mask)) continue;
      const env: Record<string, 0 | 1> = {};
      for (let i = 0; i < n; i++) {
        const bit = ((mask >> (n - 1 - i)) & 1) as 0 | 1;
        env[config.vars[i]] = bit;
      }
      const uVal = evaluateTokens(userTokens, env);
      const eVal = evaluateTokens(expectedTokens, env);
      if (uVal !== eVal) return false;
    }
    return true;
  } catch {
    return false;
  }
}
