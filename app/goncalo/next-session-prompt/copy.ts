// Copy for the next session prompt. Layouts take one `PromptCopy` and render it.
// Both products share the Thrive theme; only the content differs.

export type Product = 'thrive' | 'bloom';

export interface PromptCopy {
  title: string;
  // Substring of `title` to tint in the brand colour
  highlight?: string;
  body: string;
  primaryAction: string;
  secondaryAction: string;
  // Activity card details
  session: string;
  duration: string;
}

const sharedCopy: PromptCopy = {
  title: 'Want to keep going, Mary?',
  highlight: 'keep going',
  body: 'Your second session is ready when you are. Keep the momentum going while you’re already set up and warmed up.',
  primaryAction: 'Start session',
  secondaryAction: 'Not now',
  session: 'Session 2',
  duration: '15 min',
};

// Bloom uses the same copy as Thrive. Its second session is a pelvic session
// that doesn't need the pod.
export const promptCopy: Record<Product, PromptCopy> = {
  thrive: sharedCopy,
  bloom: sharedCopy,
};

export const productLabel: Record<Product, string> = {
  thrive: 'Thrive',
  bloom: 'Bloom',
};
