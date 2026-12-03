import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number';
import { DUR, EASE } from '../../lib/motion';

/** Counts a case-study figure up when it enters the viewport. Animate UI reduces motion by itself. */
export default function FigureCountAnimateUI({ value, suffix }: { value: number; suffix: string }) {
  const decimals = String(value).split('.')[1]?.length ?? 0;
  return (
    <>
      <span aria-hidden="true">
        <CountingNumber
          number={value}
          decimalPlaces={decimals}
          inView
          inViewOnce
          transition={{ duration: DUR, ease: EASE }}
        />
        {suffix}
      </span>
      <span className="sr-only">{`${value}${suffix}`}</span>
    </>
  );
}
