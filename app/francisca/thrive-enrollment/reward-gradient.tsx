import { useId } from 'react';

// Where each surface's glows sit, in the gradient's 700 × 200 viewBox.
const GLOWS = {
  banner: { blue: { x: 160, y: 160 }, peach: { x: 640, y: -40 } },
  card: { blue: { x: 560, y: 200 }, peach: { x: 640, y: 0 } },
};

/**
 * The emails' blue merging into orange, softened. The Intro banner and the plan
 * card share everything but the position of the glows.
 */
export function RewardGradient({ surface }: { surface: keyof typeof GLOWS }) {
  const id = useId();
  const { blue, peach } = GLOWS[surface];

  return (
    <div
      aria-hidden
      className="bg-background-neutral-default pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 700 200"
        preserveAspectRatio="none"
        fillOpacity="0.5"
        className="size-full"
      >
        <defs>
          <linearGradient id={`${id}-base`}>
            <stop stopColor="#A4C5F6" />
            <stop offset="25%" stopColor="#C7DDFB" />
            <stop offset="75%" stopColor="#F6E3E0" />
            <stop offset="1" stopColor="#FBC3A4" />
          </linearGradient>
          <radialGradient
            id={`${id}-blue`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform={`translate(${blue.x} ${blue.y}) scale(230 200)`}
          >
            <stop stopColor="#7AA8EE" />
            <stop offset="1" stopColor="#7AA8EE" stopOpacity="0" />
          </radialGradient>
          <radialGradient
            id={`${id}-peach`}
            gradientUnits="userSpaceOnUse"
            cx="0"
            cy="0"
            r="1"
            gradientTransform={`translate(${peach.x} ${peach.y}) scale(230 210)`}
          >
            <stop stopColor="#F9A27A" />
            <stop offset="1" stopColor="#F9A27A" stopOpacity="0" />
          </radialGradient>
        </defs>
        {['base', 'blue', 'peach'].map((layer) => (
          <path key={layer} fill={`url(#${id}-${layer})`} d="M0 0h700v200H0z" />
        ))}
      </svg>
    </div>
  );
}
