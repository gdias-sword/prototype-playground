import type { SVGProps } from 'react';

// Figma: Core icons, ic_video_cam_on (Weight=1px). The viewBox frames the
// icon's 20×20 cell as it sits in the component, so the path is unchanged.
export function IconVideoCamOn(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="20 20 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <path
        d="M32 24.5C33.3807 24.5 34.5 25.6193 34.5 27V27.5273L36.2607 26.2705C36.9888 25.7507 38 26.2714 38 27.166V32.834C38 33.7286 36.9888 34.2493 36.2607 33.7295L34.5 32.4717V33C34.5 34.3807 33.3807 35.5 32 35.5H24.5C23.1193 35.5 22 34.3807 22 33V27C22 25.6193 23.1193 24.5 24.5 24.5H32ZM24.5 25.5C23.6716 25.5 23 26.1716 23 27V33C23 33.8284 23.6716 34.5 24.5 34.5H32C32.8284 34.5 33.5 33.8284 33.5 33V27C33.5 26.1716 32.8284 25.5 32 25.5H24.5ZM37 27.166C37 27.0847 36.908 27.0377 36.8418 27.085L34.5 28.7578V31.2412L36.8418 32.915C36.908 32.9623 37 32.9153 37 32.834V27.166ZM24.5 27C24.7761 27 25 27.2239 25 27.5C25 27.7761 24.7761 28 24.5 28C24.2239 28 24 27.7761 24 27.5C24 27.2239 24.2239 27 24.5 27Z"
        fill="currentColor"
      />
    </svg>
  );
}
