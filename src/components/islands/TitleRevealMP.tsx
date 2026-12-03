import { MotionConfig } from 'motion/react';
import { TextEffect } from '../motion/text-effect';
import { DUR, DUR_FAST, EASE } from '../../lib/motion';
import './motion-primitives.css';

/** Word-by-word blur reveal. Motion Primitives has no reduced-motion handling, so MotionConfig adds it. */
export default function TitleRevealMP({ text, className }: { text: string; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <TextEffect
        as="p"
        per="word"
        preset="fade-in-blur"
        className={`mp ${className ?? ''}`}
        containerTransition={{ staggerChildren: DUR_FAST / 2 }}
        segmentTransition={{ duration: DUR, ease: EASE }}
      >
        {text}
      </TextEffect>
    </MotionConfig>
  );
}
