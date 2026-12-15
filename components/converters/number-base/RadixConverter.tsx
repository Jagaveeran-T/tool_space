'use client';

import Link from 'next/link';
import { useId, useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

import {
  bitsNeeded,
  formatInBase,
  parseInBase,
  twosComplement,
  type Base,
} from '@/lib/converters/number-base/radix';
import { buildWorking } from '@/lib/converters/number-base/steps';

import RadixWorking from './RadixWorking';
import { RADIX_MODES, type RadixMode } from './radix-modes';

const inputClassName =
  'w-full rounded-lg border border-input bg-background px-3 py-2.5 font-mono text-base text-foreground placeholder:font-sans placeholder:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive';

const buttonClassName =
  'inline-flex h-9 items-center gap-2 rounded-lg border border-input bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

type Detail = {
  label: string;
  value: string;
};

type Props = {
  mode: RadixMode;
};

export default function RadixConverter({ mode }: Props) {
  const config = RADIX_MODES[mode];
  const inputId = useId();
  const errorId = useId();

  const [input, setInput] = useState('');
  const [group, setGroup] = useState(false);
  const [copiedValue, setCopiedValue] = useState('');
  const [copyFailedFor, setCopyFailedFor] = useState('');

  const parsed = useMemo(() => {
    if (input.trim() === '') {
      return null;
    }

    return parseInBase(input, config.from);
  }, [input, config.from]);

  const value = parsed !== null && parsed.ok ? parsed.value : null;
  const error = parsed !== null && !parsed.ok ? parsed.error : '';

  const output = value === null ? '' : formatInBase(value, config.to, { group });

  const details: Detail[] = useMemo(() => {
    if (value === null) {
      return [];
    }

    const rows: { base: Base; label: string }[] = [
      { base: 2, label: 'Binary' },
      { base: 8, label: 'Octal' },
      { base: 10, label: 'Decimal with separators' },
      { base: 16, label: 'Hexadecimal' },
    ];

    const list: Detail[] = rows
      .filter((row) => row.base !== config.from)
      .map((row) => ({
        label: row.label,
        value: formatInBase(value, row.base, { group: true }),
      }));

    list.push({
      label: 'Bits needed',
      value: String(bitsNeeded(value)),
    });

    if (value < BigInt(0)) {
      const stored = twosComplement(value);

      list.push({
        label: stored
          ? `Two’s complement (${stored.bits}-bit)`
          : 'Two’s complement',
        value: stored
          ? stored.binary.replace(/(.{4})(?=.)/g, '$1 ')
          : 'Needs more than 64 bits',
      });
    }

    return list;
  }, [value, config.from]);

  const working = useMemo(() => {
    if (value === null) {
      return null;
    }

    return buildWorking(value, config.from, config.to);
  }, [value, config.from, config.to]);

  // "Copied" and copy errors only apply to the result they were made for,
  // so they are derived here instead of being reset inside an effect.
  const copied = output !== '' && copiedValue === output;
  const copyFailed = output !== '' && copyFailedFor === output;

  async function copyOutput() {
    if (!output) return;

    try {
      await navigator.clipboard.writeText(output);

      setCopyFailedFor('');
      setCopiedValue(output);

      window.setTimeout(() => {
        setCopiedValue((current) => (current === output ? '' : current));
      }, 1500);
    } catch {
      setCopiedValue('');
      setCopyFailedFor(output);
    }
  }

  const groupLabel =
    config.to === 2
      ? 'Group bits in blocks of 4'
      : config.to === 10
        ? 'Add thousands separators'
        : 'Group digits in threes';

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor={inputId}
              className="text-sm font-medium text-foreground"
            >
              {config.inputLabel}
            </label>

            <button
              type="button"
              onClick={() => setInput('')}
              disabled={input === ''}
              className={buttonClassName}
            >
              Clear
            </button>
          </div>

          <input
            id={inputId}
            type="text"
            inputMode={config.inputMode}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            value={input}
            placeholder={config.placeholder}
            onChange={(event) => setInput(event.target.value)}
            aria-invalid={error !== ''}
            aria-describedby={error !== '' ? errorId : undefined}
            className={inputClassName}
          />

          {error !== '' && (
            <p id={errorId} role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground">
            <span>Try an example:</span>

            {config.examples.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setInput(example)}
                className="rounded-full border border-border bg-background px-3 py-1 font-mono text-xs text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <fieldset className="flex flex-wrap gap-x-6 gap-y-2">
          <legend className="sr-only">Output options</legend>

          <label className="flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={group}
              onChange={(event) => setGroup(event.target.checked)}
              className="size-4 accent-primary"
            />
            {groupLabel}
          </label>
        </fieldset>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">
              {config.outputLabel}
            </h2>

            <button
              type="button"
              onClick={() => void copyOutput()}
              disabled={!output}
              className={buttonClassName}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}

              {copied ? 'Copied' : 'Copy result'}
            </button>
          </div>

          <div
            aria-live="polite"
            aria-atomic="true"
            className="min-h-14 break-all rounded-xl border border-border bg-muted/30 p-4 font-mono text-lg text-foreground"
          >
            {output || (
              <span className="font-sans text-sm text-muted-foreground">
                Your result will appear here.
              </span>
            )}
          </div>

          {copyFailed && (
            <p role="alert" className="text-sm text-destructive">
              Unable to copy. Please select and copy the result manually.
            </p>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Your numbers stay in your browser. They are not uploaded or saved.
        </p>
      </section>

      <section
        aria-label="The same number in other forms"
        className="rounded-xl border border-border bg-card p-4 sm:p-6"
      >
        <h2 className="text-base font-semibold text-foreground">
          The same number in other forms
        </h2>

        {details.length > 0 ? (
          <dl className="mt-4 space-y-3">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex flex-col gap-1 sm:flex-row sm:gap-4"
              >
                <dt className="text-sm text-muted-foreground sm:w-56 sm:shrink-0">
                  {detail.label}
                </dt>
                <dd className="min-w-0 break-all font-mono text-sm text-foreground">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter a number above to see it in the other number systems as
            well.
          </p>
        )}
      </section>

      {working && <RadixWorking working={working} />}

      <p className="text-center text-sm text-muted-foreground">
        Need to convert the other way?{' '}
        <Link
          href={config.switchHref}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {config.switchLabel}
        </Link>
      </p>
    </div>
  );
}