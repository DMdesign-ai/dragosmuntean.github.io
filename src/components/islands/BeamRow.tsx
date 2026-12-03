import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BorderBeam } from 'border-beam';

/**
 * Monochrome traveling line under a log row. border-beam reduces motion by itself.
 * Its 'auto' theme follows the OS, not the page ground, so the ground is read on mount.
 */
export default function BeamRow({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  useEffect(() => {
    if (ref.current?.closest('.on-snow')) setTheme('light');
  }, []);
  return (
    <div ref={ref}>
      <BorderBeam size="line" colorVariant="mono" theme={theme} borderRadius={0} duration={4}>
        <div>{children}</div>
      </BorderBeam>
    </div>
  );
}
