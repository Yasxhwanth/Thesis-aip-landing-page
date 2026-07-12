import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

export default function Logo({ className, size = 24, style }: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle', ...style }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M 50 10 L 85 30 L 85 54 L 73 54 L 85 61 L 85 70 L 57 86 L 57 92 L 53 92 L 53 82 L 47 82 L 47 92 L 43 92 L 43 86 L 15 70 L 15 61 L 27 54 L 15 54 L 15 30 Z M 50 26 L 29 38 L 29 52.4 L 36.2 52.4 L 29 56.6 L 29 62 L 45.8 71.6 L 45.8 82 L 54.2 82 L 54.2 71.6 L 71 62 L 71 56.6 L 63.8 52.4 L 71 52.4 L 71 38 Z"
      />
    </svg>
  );
}
