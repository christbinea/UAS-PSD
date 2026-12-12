import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Safely renders academic digital-logic subscripts without raw HTML injection.
 * Converts patterns like `F_(ABCD)`, `Q_A`, `t_1`, `Cell_63`, `Word_11`, `_2s`, `Q_JK`
 * while preserving ordinary snake_case identifiers like `Par_Input_A`, `Serial_Shift`,
 * `Data_In`, `Reg_A`, `SO_A`, `Q_Out`, `Input_Select`, `Shift_A`, `Input_Data`.
 */
const SNAKE_IDENTIFIERS = new Set([
  'Par_Input',
  'Par_Input_A',
  'Par_Input_B',
  'Par_Output',
  'Par_Output_A',
  'Par_Output_B',
  'Par_output_B',
  'Serial_Shift',
  'Serial_input',
  'Serial_Clk',
  'Input_Select',
  'Input_Data',
  'Shift_A',
  'Shift_B',
  'Reset_A',
  'Reset_B',
  'Reg_A',
  'Reg_B',
  'SO_A',
  'SO_B',
  'SO_Q0',
  'Data_In',
  'Data_in',
  'Data_out',
  'Q_Out',
]);

function renderLine(line: string, lineKey: number): React.ReactNode[] {
  // Split while preserving exact snake_case identifier tokens and base/math subscripts
  const tokenRegex =
    /(Π_M|[+-]?\d+(?:\.\d+)?_(?:10|16|8|2s|sm)|\([^)]+\)_(?:2s|sm|10|16|8)|[A-Za-z0-9]+(?:_[A-Za-z0-9]+)+|[A-Za-z]+_\([^)]+\)|[A-Za-z]+_[A-Za-z0-9]+)/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let k = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (SNAKE_IDENTIFIERS.has(token)) {
      nodes.push(<span key={`${lineKey}-${k++}`}>{token}</span>);
    } else if (token === 'Π_M') {
      nodes.push(
        <span key={`${lineKey}-${k++}`}>
          Π<sub className="text-[0.72em]">M</sub>
        </span>
      );
    } else if (token.includes('_(')) {
      const idx = token.indexOf('_(');
      const base = token.slice(0, idx);
      const sub = token.slice(idx + 1);
      nodes.push(
        <span key={`${lineKey}-${k++}`}>
          {base}
          <sub className="text-[0.72em]">{sub}</sub>
        </span>
      );
    } else if (/^(\([^)]+\)|[+-]?\d+(?:\.\d+)?)_(2s|sm|10|16|8)$/.test(token)) {
      const idx = token.lastIndexOf('_');
      nodes.push(
        <span key={`${lineKey}-${k++}`} className="font-mono">
          {token.slice(0, idx)}
          <sub className="text-[0.72em]">{token.slice(idx + 1)}</sub>
        </span>
      );
    } else {
      // Handle chained subscripts like Q_3Q_2Q_1Q_0 or D_3D_2D_1D_0 or Q_A / t_1 / Word_11 / FF_A
      const parts = token.split(/([A-Za-z]+_[A-Za-z0-9]+)/g).filter(Boolean);
      const renderedParts = parts.map((part, pIdx) => {
        const subMatch = part.match(/^([A-Za-z]+)_([A-Za-z0-9]+)$/);
        if (!subMatch) return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        const [, base, sub] = subMatch;
        if (SNAKE_IDENTIFIERS.has(part)) {
          return <React.Fragment key={pIdx}>{part}</React.Fragment>;
        }
        return (
          <React.Fragment key={pIdx}>
            {base}
            <sub className="text-[0.72em]">{sub}</sub>
          </React.Fragment>
        );
      });
      nodes.push(<span key={`${lineKey}-${k++}`}>{renderedParts}</span>);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }
  return nodes;
}

export function RichText({ text, className }: RichTextProps) {
  const lines = text.split('\n');
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {renderLine(line, i)}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </span>
  );
}
