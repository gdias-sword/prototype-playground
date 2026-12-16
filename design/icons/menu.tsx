import type { SVGProps } from 'react';

export function IconMenu(props: SVGProps<SVGSVGElement>) {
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
        d="M2 4C2 3.72386 2.22386 3.5 2.5 3.5H17.5C17.7761 3.5 18 3.72386 18 4C18 4.27614 17.7761 4.5 17.5 4.5H2.5C2.22386 4.5 2 4.27614 2 4ZM2 10C2 9.72386 2.22386 9.5 2.5 9.5H17.5C17.7761 9.5 18 9.72386 18 10C18 10.2761 17.7761 10.5 17.5 10.5H2.5C2.22386 10.5 2 10.2761 2 10ZM2.5 15.5C2.22386 15.5 2 15.7239 2 16C2 16.2761 2.22386 16.5 2.5 16.5H17.5C17.7761 16.5 18 16.2761 18 16C18 15.7239 17.7761 15.5 17.5 15.5H2.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
