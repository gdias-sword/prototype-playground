// Copy for the next session prompt. Layouts take one `PromptCopy` and render it.

export interface PromptCopy {
  title: string;
  // Substring of `title` to tint in the brand colour
  highlight?: string;
  body: string;
  primaryAction: string;
  secondaryAction: string;
}

export const promptCopy: PromptCopy = {
  title: 'Want to keep going, Mary?',
  highlight: 'keep going',
  body: 'Your second session is ready when you are. Keep the momentum going while you’re already set up and warmed up.',
  primaryAction: 'Start session',
  secondaryAction: 'Not now',
};
