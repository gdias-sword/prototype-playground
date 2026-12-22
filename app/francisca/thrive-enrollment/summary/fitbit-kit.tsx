import fitbitPhoto from '@/design/assets/devices/fitbit-front-right.webp';
import { cn } from '@/design/utils';
import welcomeKit from './assets/welcome-kit-card.webp';

export const FITBIT_KIT_COPY = {
  lead: 'Get your kit and',
  emphasis: 'free\u00a0Fitbit®*',
};

/** The plan card's crop: the Fitbit in front, cropped at the bottom, and the kit behind, cropped at the right. */
export function FitbitKitImages({ layout }: { layout: 'compact' | 'large' }) {
  const isLarge = layout === 'large';

  // The large card grows with its text, so its images are placed from the bottom.
  return [
    {
      src: welcomeKit.src,
      className: isLarge
        ? 'top-[calc(100%-12.133cqw)] left-[93.5%] w-[57%]'
        : 'top-[70%] left-[95%] w-[42%]',
    },
    {
      src: fitbitPhoto.src,
      className: isLarge
        ? 'top-[calc(100%-14.3cqw)] left-[69%] w-[44%]'
        : 'top-[64%] left-[78%] w-[29%]',
    },
  ].map(({ src, className }) => (
    <img
      key={src}
      alt=""
      src={src}
      draggable={false}
      className={cn(
        'absolute h-auto max-w-none -translate-1/2 select-none',
        className,
      )}
    />
  ));
}
