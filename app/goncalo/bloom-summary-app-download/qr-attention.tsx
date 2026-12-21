'use client';

import { motion, useReducedMotion } from 'motion/react';

const START = 1.9;

export function QrCode({ src }: { src: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative size-36 shrink-0">
      <QrImage src={src} />
      {reduceMotion ? null : <Shimmer src={src} />}
    </div>
  );
}

function QrImage({ src }: { src: string }) {
  return (
    <img
      alt="QR code to download the Sword app"
      src={src}
      className="block size-36 shrink-0"
    />
  );
}

function Shimmer({ src }: { src: string }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,color-mix(in_oklab,var(--color-background-brand-default)_25%,transparent)_40%,color-mix(in_oklab,var(--color-background-brand-faded)_60%,transparent)_50%,color-mix(in_oklab,var(--color-background-brand-default)_25%,transparent)_60%,transparent_70%)] bg-size-[300%_100%] bg-no-repeat mask-size-[100%_100%]"
      style={{ maskImage: `url(${src})` }}
      initial={{ backgroundPosition: '100% 0%' }}
      animate={{ backgroundPosition: '0% 0%' }}
      transition={{
        duration: 2.8,
        delay: START,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 3.5,
      }}
    />
  );
}
