import React from 'react';

interface SkeletonLoaderProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  width = '100%',
  height = '20px',
  borderRadius = '8px',
  className = '',
  style = {}
}) => {
  return (
    <>
      <style>
        {`
          @keyframes shimmer {
            0% {
              background-position: -1000px 0;
            }
            100% {
              background-position: 1000px 0;
            }
          }
          .skeleton-loader {
            animation: shimmer 2s infinite linear;
            background: linear-gradient(to right, var(--bg-tertiary) 4%, var(--border-color) 25%, var(--bg-tertiary) 36%);
            background-size: 1000px 100%;
          }
        `}
      </style>
      <div
        className={`skeleton-loader ${className}`}
        style={{
          width,
          height,
          borderRadius,
          ...style
        }}
      />
    </>
  );
};
