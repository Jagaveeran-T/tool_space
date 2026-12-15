import type { Working } from '@/lib/converters/number-base/steps';

const BASE_WORDS = { 2: 'binary', 8: 'octal', 10: 'decimal', 16: 'hexadecimal' } as const;

const cellClassName = 'px-3 py-2 font-mono tabular-nums';

export default function RadixWorking({ working }: { working: Working }) {
  const baseWord = BASE_WORDS[working.base];

  return (
    <section
      aria-label="Step-by-step working"
      className="rounded-xl border border-border bg-card p-4 sm:p-6"
    >
      <h2 className="text-base font-semibold text-foreground">
        Step-by-step working
      </h2>

      {working.negative && (
        <p className="mt-2 text-sm text-muted-foreground">
          The working is shown for the number without its minus sign. Put the
          minus sign back in front of the result.
        </p>
      )}

      {working.kind === 'division' ? (
        <>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Divide by {working.base} again and again until the quotient is 0.
            The remainders, read from the bottom up, are the {baseWord} digits.
          </p>

          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[320px] text-left text-sm">
              <caption className="sr-only">
                Repeated division by {working.base}
              </caption>
              <thead className="bg-muted/40 text-foreground">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">Division</th>
                  <th scope="col" className="px-3 py-2 font-medium">Quotient</th>
                  <th scope="col" className="px-3 py-2 font-medium">Remainder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-muted-foreground">
                {working.steps.map((step, index) => (
                  <tr key={index}>
                    <td className={cellClassName}>
                      {step.dividend} ÷ {working.base}
                    </td>
                    <td className={cellClassName}>{step.quotient}</td>
                    <td className={`${cellClassName} font-semibold text-foreground`}>
                      {step.remainder}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 break-all text-sm text-foreground">
            Remainders from bottom to top:{' '}
            <span className="font-mono font-semibold">{working.result}</span>
          </p>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Multiply each digit by its place value (a power of {working.base},
            counted from the right) and add the results.
          </p>

          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[320px] text-left text-sm">
              <caption className="sr-only">
                Place values of the {baseWord} digits
              </caption>
              <thead className="bg-muted/40 text-foreground">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">Digit</th>
                  <th scope="col" className="px-3 py-2 font-medium">Place value</th>
                  <th scope="col" className="px-3 py-2 font-medium">Digit × place value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-muted-foreground">
                {working.terms.map((term, index) => (
                  <tr key={index}>
                    <td className={cellClassName}>{term.digit}</td>
                    <td className={cellClassName}>{term.place}</td>
                    <td className={`${cellClassName} font-semibold text-foreground`}>
                      {term.product}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 break-all text-sm text-foreground">
            Sum:{' '}
            <span className="font-mono font-semibold">
              {working.sum} = {working.total}
            </span>
          </p>
        </>
      )}
    </section>
  );
}
