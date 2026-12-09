// Brand logos used in the Safari "Links" view.
// Each renders at the size passed in; colors are baked in to match the brand.

import React from "react";

type Props = { size?: number; className?: string };

export function GitHubLogo({ size = 28, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#1b1f23"
      className={className}
    >
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.57.1.78-.25.78-.55v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.38-5.26 5.67.41.35.78 1.05.78 2.12v3.14c0 .3.21.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

export function LinkedInLogo({ size = 28, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="24" rx="4" fill="#0a66c2" />
      <path
        fill="#ffffff"
        d="M7.2 9.5h-2.4v9.3h2.4V9.5zM6 5.2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM19.2 18.8h-2.4v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6H11V9.5h2.3v1.3h.1a2.5 2.5 0 0 1 2.3-1.3c2.5 0 2.9 1.6 2.9 3.8v5.5z"
      />
    </svg>
  );
}

export function XLogo({ size = 28, className }: Props) {
  // X / Twitter — black square with white monogram.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="24" height="24" rx="4" fill="#000000" />
      <path
        fill="#ffffff"
        d="M17.2 5h2.3l-5 5.7 5.9 8.3h-4.6l-3.6-4.8L7.9 19H5.6l5.3-6-5.6-8h4.7l3.3 4.4L17.2 5zm-.8 12.5h1.3L8.1 6.4H6.7l9.7 11.1z"
      />
    </svg>
  );
}

export function AfriAILogo({ size = 28, className }: Props) {
  // Custom house-brand mark — green/teal gradient disc with an "A" wedge.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="afriai-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#30d158" />
          <stop offset="100%" stopColor="#1a8c3a" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="4" fill="url(#afriai-bg)" />
      <path
        fill="#ffffff"
        d="M12 5 6 19h2.6l1.2-3h4.4l1.2 3H18L12 5zm-1.4 8.6L12 10l1.4 3.6h-2.8z"
      />
    </svg>
  );
}
