import { Check, X, Maximize2 } from 'lucide-react';
import type {
  FieldGrade,
  FieldSpec,
  ImageItem,
  InputWidth,
  QuestionAnswers,
  QuestionBlock,
  QuestionGrade,
  QuizQuestion,
} from '../types/quiz';
import { resolveAssetUrl } from '../utils/assetUrl';
import { RichText } from './RichText';

interface QuestionRendererProps {
  question: QuizQuestion;
  answers: QuestionAnswers;
  grade: QuestionGrade | null;
  showFeedback: boolean;
  locked: boolean;
  onChangeField: (fieldId: string, value: string) => void;
  onChangeChoice: (choiceId: string, selected: string[]) => void;
  onOpenDiagram: (img: ImageItem) => void;
}

const WIDTH_CLASS: Record<InputWidth, string> = {
  xxs: 'w-11 min-w-11 text-center',
  xs: 'w-16 min-w-16',
  sm: 'w-24 min-w-24',
  md: 'w-32 min-w-32',
  lg: 'w-72 sm:w-80 max-w-full',
};

function FieldControl({
  field,
  value,
  fieldGrade,
  showFeedback,
  locked,
  onChange,
  compact = false,
}: {
  field: FieldSpec;
  value: string;
  fieldGrade?: FieldGrade;
  showFeedback: boolean;
  locked: boolean;
  onChange: (val: string) => void;
  compact?: boolean;
}) {
  const isGraded = showFeedback && fieldGrade !== undefined;
  const isCorrect = isGraded && fieldGrade.correct;
  const isWrong = isGraded && !fieldGrade.correct;

  const stateBorder = isCorrect
    ? 'border-[var(--ok-border)] bg-[var(--ok-bg)] text-[var(--ink)]'
    : isWrong
      ? 'border-[var(--err-border)] bg-[var(--err-bg)] text-[var(--ink)]'
      : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]/60 focus:border-[var(--ink)] focus:ring-2 focus:ring-[var(--ink)]/15';

  const baseControl = `rounded-[4px] border font-mono text-sm tabular-nums transition-colors outline-none ${
    compact ? 'h-9 px-2' : 'h-10 px-2.5'
  } ${WIDTH_CLASS[field.width ?? 'sm']} ${stateBorder} ${
    locked ? 'cursor-not-allowed opacity-90' : ''
  }`;

  return (
    <span className="inline-flex flex-col items-start gap-1 align-middle">
      <span className="inline-flex items-center gap-1.5">
        {field.prefix && (
          <span className="font-mono text-xs font-medium text-[var(--muted)]">{field.prefix}</span>
        )}
        {field.kind === 'select' ? (
          <select
            aria-label={field.ariaLabel}
            value={value}
            disabled={locked}
            onChange={(e) => onChange(e.target.value)}
            className={baseControl}
          >
            <option value="">—</option>
            {(field.options ?? []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            aria-label={field.ariaLabel}
            value={value}
            disabled={locked}
            placeholder={field.placeholder ?? ''}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => onChange(e.target.value)}
            className={baseControl}
          />
        )}
        {isCorrect && (
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ok-bg)] text-[var(--ok-ink)]"
            title="Correct"
            aria-label="Correct"
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        )}
        {isWrong && (
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--err-bg)] text-[var(--err-ink)]"
            title={`Incorrect. Expected: ${fieldGrade.expectedDisplay}`}
            aria-label={`Incorrect. Expected ${fieldGrade.expectedDisplay}`}
          >
            <X className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        )}
      </span>
      {isWrong && (
        <span className="font-mono text-[11px] font-medium text-[var(--err-ink)] leading-tight">
          Key: {fieldGrade.expectedDisplay}
        </span>
      )}
    </span>
  );
}

export function QuestionRenderer({
  question,
  answers,
  grade,
  showFeedback,
  locked,
  onChangeField,
  onChangeChoice,
  onOpenDiagram,
}: QuestionRendererProps) {
  const renderBlock = (block: QuestionBlock, idx: number) => {
    switch (block.type) {
      case 'text': {
        if (block.variant === 'code') {
          return (
            <pre
              key={idx}
              className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 font-mono text-sm leading-relaxed text-[var(--ink)] overflow-x-auto"
            >
              {block.text}
            </pre>
          );
        }
        return (
          <div key={idx} className="space-y-2">
            <p
              className={
                block.variant === 'subheading'
                  ? 'text-[15px] font-semibold text-[var(--ink)] pt-1'
                  : block.variant === 'note'
                    ? 'text-sm font-medium text-[var(--muted)]'
                    : 'text-[15px] leading-[1.65] text-[var(--ink)]'
              }
            >
              <RichText text={block.text} />
            </p>
            {block.bullets && (
              <ul className="list-disc pl-6 space-y-1 text-[15px] leading-[1.65] text-[var(--ink)]/85">
                {block.bullets.map((b, bi) => (
                  <li key={bi}>
                    <RichText text={b} />
                  </li>
                ))}
              </ul>
            )}
            {block.numbered && (
              <ol className="list-decimal pl-6 space-y-1 text-[15px] leading-[1.65] text-[var(--ink)]/85">
                {block.numbered.map((n, ni) => (
                  <li key={ni}>
                    <RichText text={n} />
                  </li>
                ))}
              </ol>
            )}
          </div>
        );
      }

      case 'image': {
        return (
          <div
            key={idx}
            className={
              block.sideBySide
                ? 'flex flex-wrap items-center gap-4'
                : 'flex flex-col items-start gap-4'
            }
          >
            {block.images.map((img, iIdx) => (
              <figure key={iIdx} className="max-w-full">
                <button
                  type="button"
                  onClick={() => onOpenDiagram(img)}
                  aria-label={`Inspect diagram fullscreen: ${img.alt}`}
                  className="group relative block max-w-full rounded-[4px] border border-[var(--line)] bg-[var(--diagram-bg)] p-3 text-left transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--ink)] cursor-zoom-in overflow-hidden"
                >
                  <img
                    src={resolveAssetUrl(img.src)}
                    alt={img.alt}
                    style={{ maxWidth: img.maxWidth ?? '640px' }}
                    className="diagram-img w-full h-auto object-contain transition-transform duration-150 group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--bg)]/95 text-[var(--muted)] opacity-0 transition-opacity duration-150 group-hover:border-[var(--ink)] group-hover:text-[var(--ink)] group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
              </figure>
            ))}
          </div>
        );
      }

      case 'inline_cloze': {
        return (
          <div key={idx} className="space-y-3">
            {block.lines.map((line, lIdx) => (
              <div
                key={lIdx}
                className={`flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[15px] leading-[1.65] text-[var(--ink)] ${
                  line.bullet
                    ? 'pl-5 relative before:content-["•"] before:absolute before:left-1 before:text-[var(--muted)]'
                    : ''
                }`}
              >
                {line.numbered && (
                  <span className="font-mono text-sm font-semibold text-[var(--ink)] mr-1 tabular-nums">
                    {line.numbered}
                  </span>
                )}
                {line.segments.map((seg, sIdx) => {
                  if (seg.type === 'text') {
                    return (
                      <span
                        key={sIdx}
                        className={`${seg.bold ? 'font-semibold text-[var(--ink)]' : ''} ${
                          seg.italic ? 'italic' : ''
                        } ${seg.mono ? 'font-mono' : ''}`}
                      >
                        <RichText text={seg.text} />
                      </span>
                    );
                  }
                  const val =
                    typeof answers[seg.field.id] === 'string'
                      ? (answers[seg.field.id] as string)
                      : '';
                  return (
                    <FieldControl
                      key={seg.field.id}
                      field={seg.field}
                      value={val}
                      fieldGrade={grade?.fieldGrades[seg.field.id]}
                      showFeedback={showFeedback}
                      locked={locked}
                      onChange={(v) => onChangeField(seg.field.id, v)}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        );
      }

      case 'table': {
        return (
          <div
            key={idx}
            className="overflow-x-auto rounded-[6px] border border-[var(--line)] bg-[var(--bg)]"
          >
            <table className="w-full border-collapse text-sm">
              {block.headers && block.headers.length > 0 && (
                <thead>
                  {block.headers.map((headerRow, rIdx) => (
                    <tr key={rIdx} className="bg-[var(--surface)] border-b border-[var(--line)]">
                      {headerRow.map((hCell, cIdx) => (
                        <th
                          key={cIdx}
                          colSpan={hCell.colSpan}
                          rowSpan={hCell.rowSpan}
                          className="border-r last:border-r-0 border-[var(--line)] px-3 py-2.5 text-center font-semibold text-[var(--ink)] whitespace-nowrap"
                        >
                          <RichText text={hCell.label} />
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
              )}
              <tbody>
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0 border-[var(--line)] hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        colSpan={cell.colSpan}
                        rowSpan={cell.rowSpan}
                        className={`border-r last:border-r-0 border-[var(--line)] ${
                          block.compact ? 'px-1.5 py-1.5' : 'px-3 py-2.5'
                        } ${
                          cell.type === 'static' && cell.subtle ? 'bg-[var(--surface)]' : ''
                        } ${
                          cell.type === 'static' && cell.align === 'left'
                            ? 'text-left'
                            : cell.type === 'static' && cell.align === 'right'
                              ? 'text-right'
                              : 'text-center'
                        } align-middle`}
                      >
                        {cell.type === 'static' ? (
                          <span
                            className={`text-[var(--ink)] ${cell.bold ? 'font-semibold' : ''} ${
                              cell.mono ? 'font-mono tabular-nums' : ''
                            }`}
                          >
                            <RichText text={cell.text} />
                          </span>
                        ) : (
                          <div className="inline-flex justify-center">
                            <FieldControl
                              field={cell.field}
                              value={
                                typeof answers[cell.field.id] === 'string'
                                  ? (answers[cell.field.id] as string)
                                  : ''
                              }
                              fieldGrade={grade?.fieldGrades[cell.field.id]}
                              showFeedback={showFeedback}
                              locked={locked}
                              onChange={(v) => onChangeField(cell.field.id, v)}
                              compact={block.compact}
                            />
                          </div>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }

      case 'kmap_group': {
        return (
          <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {block.maps.map((kmap, mIdx) => (
              <div key={mIdx} className="space-y-3">
                <h4 className="text-sm font-semibold text-[var(--ink)]">{kmap.title}</h4>
                <div className="overflow-x-auto rounded-[6px] border border-[var(--line)] bg-[var(--bg)]">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-[var(--surface)] border-b border-[var(--line)]">
                        <th className="border-r border-[var(--line)] px-3 py-2 text-center font-mono text-xs font-semibold text-[var(--muted)]">
                          {kmap.cornerLabel ?? ''}
                        </th>
                        {kmap.colHeaders.map((ch, cIdx) => (
                          <th
                            key={cIdx}
                            className="border-r last:border-r-0 border-[var(--line)] px-3 py-2 text-center font-mono text-xs font-semibold text-[var(--ink)]"
                          >
                            <RichText text={ch} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {kmap.rowHeaders.map((rh, rIdx) => (
                        <tr key={rIdx} className="border-b last:border-b-0 border-[var(--line)]">
                          <th className="border-r border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-center font-mono text-xs font-semibold text-[var(--ink)] whitespace-nowrap">
                            <RichText text={rh} />
                          </th>
                          {kmap.cells[rIdx].map((cellField) => (
                            <td
                              key={cellField.id}
                              className="border-r last:border-r-0 border-[var(--line)] px-2 py-2 text-center"
                            >
                              <FieldControl
                                field={cellField}
                                value={
                                  typeof answers[cellField.id] === 'string'
                                    ? (answers[cellField.id] as string)
                                    : ''
                                }
                                fieldGrade={grade?.fieldGrades[cellField.id]}
                                showFeedback={showFeedback}
                                locked={locked}
                                onChange={(v) => onChangeField(cellField.id, v)}
                                compact
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {kmap.equationField && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-sm font-semibold text-[var(--ink)]">
                      {kmap.equationLabel}
                    </span>
                    <FieldControl
                      field={kmap.equationField}
                      value={
                        typeof answers[kmap.equationField.id] === 'string'
                          ? (answers[kmap.equationField.id] as string)
                          : ''
                      }
                      fieldGrade={grade?.fieldGrades[kmap.equationField.id]}
                      showFeedback={showFeedback}
                      locked={locked}
                      onChange={(v) => onChangeField(kmap.equationField!.id, v)}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      }

      case 'matching': {
        const hasImages = block.rows.some((r) => Boolean(r.image));
        return (
          <div
            key={idx}
            className={`divide-y divide-[var(--line)] rounded-[6px] border border-[var(--line)] bg-[var(--bg)] ${
              hasImages ? 'max-w-full' : 'max-w-lg'
            }`}
          >
            {block.rows.map((row) => {
              const val =
                typeof answers[row.field.id] === 'string' ? (answers[row.field.id] as string) : '';
              return (
                <div
                  key={row.field.id}
                  className={`flex ${
                    hasImages ? 'flex-col sm:flex-row sm:items-center' : 'items-center'
                  } justify-between gap-4 px-4 py-3`}
                >
                  {row.image ? (
                    <button
                      type="button"
                      onClick={() => onOpenDiagram(row.image!)}
                      aria-label={`Inspect diagram fullscreen: ${row.image.alt}`}
                      className="group relative block max-w-full rounded-[4px] border border-[var(--line)] bg-[var(--diagram-bg)] p-2 text-left transition-colors hover:border-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--ink)] cursor-zoom-in overflow-hidden"
                    >
                      <img
                        src={resolveAssetUrl(row.image.src)}
                        alt={row.image.alt}
                        style={{ maxWidth: row.image.maxWidth ?? '340px' }}
                        className="diagram-img w-full h-auto object-contain transition-transform duration-150 group-hover:scale-[1.01] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--bg)]/95 text-[var(--muted)] opacity-0 transition-opacity duration-150 group-hover:border-[var(--ink)] group-hover:text-[var(--ink)] group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <Maximize2 className="h-3 w-3" />
                      </span>
                    </button>
                  ) : (
                    <span className="font-mono text-sm font-semibold text-[var(--ink)]">
                      <RichText text={row.prompt ?? ''} />
                    </span>
                  )}
                  <div className="shrink-0">
                    <FieldControl
                      field={row.field}
                      value={val}
                      fieldGrade={grade?.fieldGrades[row.field.id]}
                      showFeedback={showFeedback}
                      locked={locked}
                      onChange={(v) => onChangeField(row.field.id, v)}
                      compact={!hasImages}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        );
      }

      case 'choice': {
        const raw = answers[block.id];
        const selected = Array.isArray(raw) ? raw : typeof raw === 'string' && raw ? [raw] : [];
        const cGrade = grade?.fieldGrades[block.id];
        const correctSet = new Set(block.correctOptions);

        const toggleOption = (opt: string) => {
          if (locked) return;
          if (block.mode === 'single') {
            onChangeChoice(block.id, [opt]);
          } else {
            if (selected.includes(opt)) {
              onChangeChoice(
                block.id,
                selected.filter((x) => x !== opt)
              );
            } else {
              onChangeChoice(block.id, [...selected, opt]);
            }
          }
        };

        return (
          <fieldset key={idx} className="space-y-2.5">
            {block.prompt && (
              <legend className="text-sm font-medium text-[var(--muted)] mb-2">
                {block.prompt}
              </legend>
            )}
            <div className="space-y-2 max-w-xl">
              {block.options.map((opt) => {
                const isChecked = selected.includes(opt);
                const isCorrectOpt = correctSet.has(opt);
                let rowStyle =
                  'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--line-strong)] hover:bg-[var(--surface-hover)]';
                if (showFeedback && cGrade) {
                  if (isChecked && isCorrectOpt) {
                    rowStyle = 'border-[var(--ok-border)] bg-[var(--ok-bg)]';
                  } else if (isChecked && !isCorrectOpt) {
                    rowStyle = 'border-[var(--err-border)] bg-[var(--err-bg)]';
                  } else if (!isChecked && isCorrectOpt) {
                    rowStyle = 'border-[var(--ok-border-soft)] bg-[var(--ok-bg)]';
                  }
                } else if (isChecked) {
                  rowStyle = 'border-[var(--ink)] bg-[var(--surface)]';
                }

                return (
                  <label
                    key={opt}
                    className={`flex items-center justify-between gap-3 rounded-[4px] border px-4 py-3 text-[15px] text-[var(--ink)] transition-colors ${
                      locked ? 'cursor-not-allowed' : 'cursor-pointer'
                    } ${rowStyle}`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type={block.mode === 'single' ? 'radio' : 'checkbox'}
                        name={`${question.id}-${block.id}`}
                        checked={isChecked}
                        disabled={locked}
                        onChange={() => toggleOption(opt)}
                        className="h-4 w-4 accent-[var(--ink)]"
                      />
                      <span>
                        <RichText text={opt} />
                      </span>
                    </span>
                    {showFeedback && cGrade && isChecked && isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ok-ink)]">
                        <Check className="h-4 w-4" /> Correct
                      </span>
                    )}
                    {showFeedback && cGrade && isChecked && !isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--err-ink)]">
                        <X className="h-4 w-4" /> Incorrect
                      </span>
                    )}
                    {showFeedback && cGrade && !isChecked && isCorrectOpt && (
                      <span className="text-xs font-medium text-[var(--ok-ink)]">
                        Correct answer
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      {question.blocks.map((block, idx) => renderBlock(block, idx))}
    </div>
  );
}
