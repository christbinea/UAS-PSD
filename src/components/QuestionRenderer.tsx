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
    ? 'border-emerald-600 bg-emerald-50/60 text-emerald-950'
    : isWrong
      ? 'border-red-600 bg-red-50/60 text-red-950'
      : 'border-slate-300 bg-white text-slate-900 hover:border-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20';

  const baseControl = `rounded-md border font-mono text-sm tabular-nums transition-colors outline-none ${
    compact ? 'h-9 px-2' : 'h-10 px-2.5'
  } ${WIDTH_CLASS[field.width ?? 'sm']} ${stateBorder} ${
    locked ? 'cursor-not-allowed opacity-90' : ''
  }`;

  return (
    <span className="inline-flex flex-col items-start gap-1 align-middle">
      <span className="inline-flex items-center gap-1.5">
        {field.prefix && (
          <span className="font-mono text-xs font-medium text-slate-600">{field.prefix}</span>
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
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"
            title="Correct"
            aria-label="Correct"
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        )}
        {isWrong && (
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700"
            title={`Incorrect. Expected: ${fieldGrade.expectedDisplay}`}
            aria-label={`Incorrect. Expected ${fieldGrade.expectedDisplay}`}
          >
            <X className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        )}
      </span>
      {isWrong && (
        <span className="font-mono text-[11px] font-medium text-red-700 leading-tight">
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
              className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-sm leading-relaxed text-slate-900 overflow-x-auto"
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
                  ? 'text-[15px] font-semibold text-slate-900 pt-1'
                  : block.variant === 'note'
                    ? 'text-sm font-medium text-slate-700'
                    : 'text-[15px] leading-relaxed text-slate-800'
              }
            >
              <RichText text={block.text} />
            </p>
            {block.bullets && (
              <ul className="list-disc pl-6 space-y-1 text-[15px] text-slate-700">
                {block.bullets.map((b, bi) => (
                  <li key={bi}>
                    <RichText text={b} />
                  </li>
                ))}
              </ul>
            )}
            {block.numbered && (
              <ol className="list-decimal pl-6 space-y-1 text-[15px] text-slate-700">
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
              <figure
                key={iIdx}
                className="group relative rounded-xl border border-slate-200 bg-white p-3 max-w-full"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  referrerPolicy="no-referrer"
                  style={{ maxWidth: img.maxWidth ?? '640px' }}
                  className="w-full h-auto rounded object-contain bg-white"
                />
                <button
                  type="button"
                  onClick={() => onOpenDiagram(img)}
                  aria-label={`Inspect diagram fullscreen: ${img.alt}`}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600 transition-colors"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom Diagram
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
                className={`flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[15px] leading-relaxed text-slate-800 ${
                  line.bullet ? 'pl-5 relative before:content-["•"] before:absolute before:left-1 before:text-slate-400' : ''
                }`}
              >
                {line.numbered && (
                  <span className="font-mono text-sm font-semibold text-slate-700 mr-1 tabular-nums">
                    {line.numbered}
                  </span>
                )}
                {line.segments.map((seg, sIdx) => {
                  if (seg.type === 'text') {
                    return (
                      <span
                        key={sIdx}
                        className={`${seg.bold ? 'font-semibold text-slate-900' : ''} ${
                          seg.italic ? 'italic' : ''
                        } ${seg.mono ? 'font-mono' : ''}`}
                      >
                        <RichText text={seg.text} />
                      </span>
                    );
                  }
                  const val = typeof answers[seg.field.id] === 'string' ? (answers[seg.field.id] as string) : '';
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
          <div key={idx} className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-sm">
              {block.headers && block.headers.length > 0 && (
                <thead>
                  {block.headers.map((headerRow, rIdx) => (
                    <tr key={rIdx} className="bg-slate-50 border-b border-slate-200">
                      {headerRow.map((hCell, cIdx) => (
                        <th
                          key={cIdx}
                          colSpan={hCell.colSpan}
                          rowSpan={hCell.rowSpan}
                          className="border-r last:border-r-0 border-slate-200 px-3 py-2.5 text-center font-semibold text-slate-800 whitespace-nowrap"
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
                    className="border-b last:border-b-0 border-slate-200 hover:bg-slate-50/40"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        colSpan={cell.colSpan}
                        rowSpan={cell.rowSpan}
                        className={`border-r last:border-r-0 border-slate-200 ${
                          block.compact ? 'px-1.5 py-1.5' : 'px-3 py-2.5'
                        } ${
                          cell.type === 'static' && cell.subtle ? 'bg-slate-50' : ''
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
                            className={`text-slate-800 ${cell.bold ? 'font-semibold text-slate-900' : ''} ${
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
          <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {block.maps.map((kmap, mIdx) => (
              <div
                key={mIdx}
                className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-3"
              >
                <h4 className="text-sm font-semibold text-slate-900">{kmap.title}</h4>
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="border-r border-slate-200 px-3 py-2 text-center font-mono text-xs font-semibold text-slate-600">
                          {kmap.cornerLabel ?? ''}
                        </th>
                        {kmap.colHeaders.map((ch, cIdx) => (
                          <th
                            key={cIdx}
                            className="border-r last:border-r-0 border-slate-200 px-3 py-2 text-center font-mono text-xs font-semibold text-slate-800"
                          >
                            <RichText text={ch} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {kmap.rowHeaders.map((rh, rIdx) => (
                        <tr key={rIdx} className="border-b last:border-b-0 border-slate-200">
                          <th className="border-r border-slate-200 bg-slate-50 px-3 py-2 text-center font-mono text-xs font-semibold text-slate-800 whitespace-nowrap">
                            <RichText text={rh} />
                          </th>
                          {kmap.cells[rIdx].map((cellField) => (
                            <td
                              key={cellField.id}
                              className="border-r last:border-r-0 border-slate-200 px-2 py-2 text-center"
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
                    <span className="font-mono text-sm font-semibold text-slate-800">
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
            className={`divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white ${
              hasImages ? 'max-w-full' : 'max-w-lg'
            }`}
          >
            {block.rows.map((row) => {
              const val = typeof answers[row.field.id] === 'string' ? (answers[row.field.id] as string) : '';
              return (
                <div
                  key={row.field.id}
                  className={`flex ${
                    hasImages ? 'flex-col sm:flex-row sm:items-center' : 'items-center'
                  } justify-between gap-4 px-4 py-3`}
                >
                  {row.image ? (
                    <div className="flex flex-col items-start gap-2 min-w-0">
                      <img
                        src={row.image.src}
                        alt={row.image.alt}
                        referrerPolicy="no-referrer"
                        style={{ maxWidth: row.image.maxWidth ?? '340px' }}
                        className="w-full h-auto rounded border border-slate-100 bg-white object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenDiagram(row.image!)}
                        aria-label={`Inspect diagram fullscreen: ${row.image.alt}`}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Maximize2 className="h-3 w-3" />
                        Zoom
                      </button>
                    </div>
                  ) : (
                    <span className="font-mono text-sm font-semibold text-slate-900">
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
              <legend className="text-sm font-medium text-slate-700 mb-2">{block.prompt}</legend>
            )}
            <div className="space-y-2 max-w-xl">
              {block.options.map((opt) => {
                const isChecked = selected.includes(opt);
                const isCorrectOpt = correctSet.has(opt);
                let rowStyle =
                  'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60';
                if (showFeedback && cGrade) {
                  if (isChecked && isCorrectOpt) {
                    rowStyle = 'border-emerald-500 bg-emerald-50/70';
                  } else if (isChecked && !isCorrectOpt) {
                    rowStyle = 'border-red-500 bg-red-50/70';
                  } else if (!isChecked && isCorrectOpt) {
                    rowStyle = 'border-emerald-300 bg-emerald-50/30';
                  }
                } else if (isChecked) {
                  rowStyle = 'border-blue-600 bg-blue-50/50';
                }

                return (
                  <label
                    key={opt}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-[15px] text-slate-800 transition-colors ${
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
                        className="h-4 w-4 accent-blue-700"
                      />
                      <span>
                        <RichText text={opt} />
                      </span>
                    </span>
                    {showFeedback && cGrade && isChecked && isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <Check className="h-4 w-4" /> Correct
                      </span>
                    )}
                    {showFeedback && cGrade && isChecked && !isCorrectOpt && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                        <X className="h-4 w-4" /> Incorrect
                      </span>
                    )}
                    {showFeedback && cGrade && !isChecked && isCorrectOpt && (
                      <span className="text-xs font-medium text-emerald-700">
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
