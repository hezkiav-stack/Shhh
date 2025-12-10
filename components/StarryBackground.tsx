import React from 'react';

const STAR_COUNT = 50;

const StarryBackground: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10" aria-hidden="true">
      {Array.from({ length: STAR_COUNT }).map((_, i) => {
        const size = Math.random() * 2 + 1; // 1px to 3px
        const style: React.CSSProperties = {
          width: `${size}px`,
          height: `${size}px`,
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animation: `twinkle ${Math.random() * 5 + 5}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        };
        return (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={style}
          ></div>
        );
      })}
    </div>
  );
};

export default StarryBackground;
