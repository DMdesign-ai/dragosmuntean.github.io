import { useEffect, useRef, useState } from 'react';
import { ThinkingOrb } from 'thinking-orbs';

/**
 * Agent-status orb, 20px. The canvas can't read CSS variables, so the
 * colour is resolved from --accent-text on mount (lime on night, ink on snow).
 * The orb pauses off-screen and draws a still frame under reduced motion.
 */
export default function StatusOrb({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [color, setColor] = useState<string | null>(null);
  useEffect(() => {
    if (ref.current) setColor(getComputedStyle(ref.current).getPropertyValue('--accent-text').trim());
  }, []);
  return (
    <span ref={ref} className="status">
      <span className="status__mark" aria-hidden="true">
        {color && <ThinkingOrb state="working" size={20} color={color} />}
      </span>
      {label}
    </span>
  );
}
