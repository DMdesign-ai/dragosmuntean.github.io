import { useRef, type ReactNode } from 'react';
import { BorderBeam } from 'border-beam';
import { useGround } from '../../lib/useGround';

/**
 * Monochrome traveling line under a log row. border-beam reduces motion by itself.
 * Its 'auto' theme follows the OS, not the page ground, so the ground is read from the page.
 */
export default function BeamRow({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const ground = useGround(ref);
  return (
    <div ref={ref}>
      <BorderBeam size="line" colorVariant="mono" theme={ground === 'snow' ? 'light' : 'dark'} borderRadius={0} duration={4}>
        <div>{children}</div>
      </BorderBeam>
    </div>
  );
}
