import { useEffect, useState, type RefObject } from 'react';

/** Which ground the element sits on, kept current when an ancestor's .on-night / .on-snow class changes. */
export function useGround(ref: RefObject<HTMLElement | null>): 'night' | 'snow' {
  const [ground, setGround] = useState<'night' | 'snow'>('night');
  useEffect(() => {
    const read = () => setGround(ref.current?.closest('.on-snow, .on-night')?.classList.contains('on-snow') ? 'snow' : 'night');
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
    return () => mo.disconnect();
  }, [ref]);
  return ground;
}
