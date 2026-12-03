import type { SVGProps } from 'react';

export function IconChevronRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.14645 2.14645C6.95118 2.34171 6.95118 2.65829 7.14645 2.85355L14.2929 10L7.14645 17.1464C6.95118 17.3417 6.95118 17.6583 7.14645 17.8536C7.34171 18.0488 7.65829 18.0488 7.85355 17.8536L15.3536 10.3536C15.5488 10.1583 15.5488 9.84171 15.3536 9.64645L7.85355 2.14645C7.65829 1.95118 7.34171 1.95118 7.14645 2.14645Z"
        fill="currentColor"
      />
    </svg>
  );
}
