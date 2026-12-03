/**
 * The Warranty "fix" graphic, option C: the claim form checks itself field
 * by field. While a field is being checked it shows a shimmering
 * "Checking…" (Motion Primitives TextShimmer); a light runs round the card
 * (Motion Primitives BorderTrail) until every field has passed. Then the
 * trail goes and the result line appears. Plays once, when first on screen.
 * Under reduced motion it renders the finished state and nothing moves.
 * The form itself is recreated for the illustration; it is not On's form.
 */
import { useEffect, useRef, useState } from 'react';
import { MotionConfig, useInView, useReducedMotion } from 'motion/react';
import { BorderTrail } from '../motion/border-trail';
import { TextShimmer } from '../motion/text-shimmer';
import '../motion/tw-map.css';
import './claim-check.css';

type Field = { label: string; check: string };
type Props = { fields: Field[]; done: string };

const STEP = 1400; // ms per field: checking, then passed

export default function ClaimCheck({ fields, done }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  // -1 = not started; i = field i is checking; fields.length = all passed
  const [at, setAt] = useState(-1);

  useEffect(() => {
    if (reduce) { setAt(fields.length); return; }
    if (!seen) return;
    const timers = fields.map((_, i) => setTimeout(() => setAt(i), 300 + i * STEP));
    timers.push(setTimeout(() => setAt(fields.length), 300 + fields.length * STEP));
    return () => timers.forEach(clearTimeout);
  }, [seen, reduce, fields.length]);

  const finished = at >= fields.length;
  const running = at >= 0 && !finished;

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref} className="cc mp">
        <div className="cc__card">
          {running && (
            <BorderTrail
              className="cc__trail"
              size={120}
              transition={{ repeat: Infinity, duration: 2.4, ease: 'linear' }}
            />
          )}
          {fields.map((f, i) => {
            const state = at > i || finished ? 'pass' : at === i ? 'checking' : 'idle';
            return (
              <div className={`cc__row is-${state}`} key={f.label}>
                <span className="cc__label">{f.label}</span>
                <span className="cc__line">
                  <span className="cc__field"><span className="cc__fill" /></span>
                  <span className="cc__status">
                    {state === 'checking' && (
                      <TextShimmer as="span" className="cc__shimmer" duration={1.2}>Checking…</TextShimmer>
                    )}
                    {state === 'pass' && (
                      <span className="cc__pass"><span className="cc__tick" aria-hidden="true">✓</span>{f.check}</span>
                    )}
                  </span>
                </span>
              </div>
            );
          })}
          <span className={`cc__done${finished ? ' is-on' : ''}`}><span aria-hidden="true">→</span> {done}</span>
        </div>
      </div>
    </MotionConfig>
  );
}
