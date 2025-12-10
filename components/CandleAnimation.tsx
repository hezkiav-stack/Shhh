import React, { useState, useRef, useEffect } from 'react';

interface CandleAnimationProps {
  onAnimationEnd: () => void;
}

interface CakeIconProps {
  jiggleLayer: number | null;
  onLayerClick: (layerIndex: number) => void;
}

const CakeIcon: React.FC<CakeIconProps> = ({ jiggleLayer, onLayerClick }) => (
    <svg viewBox="0 0 100 65" className="w-64 md:w-80">
        {/* Plate */}
        <ellipse cx="50" cy="59" rx="45" ry="5" fill="#e5e7eb" />
        {/* Cake Layers (Muted Blue Theme) */}
        <path 
            d="M10 30 Q 50 10, 90 30 L 90 55 Q 50 75, 10 55 Z" 
            fill="#cad8e6"
            onClick={() => onLayerClick(1)}
            className={`cursor-pointer ${jiggleLayer === 1 ? 'animate-jiggle' : ''}`}
        />
        <path 
            d="M10 40 Q 50 20, 90 40 L 90 55 Q 50 75, 10 55 Z" 
            fill="#a3b9cf" 
            onClick={() => onLayerClick(2)}
            className={`cursor-pointer ${jiggleLayer === 2 ? 'animate-jiggle' : ''}`}
        />
        <path 
            d="M10 55 Q 50 75, 90 55 L 90 58 Q 50 78, 10 58 Z" 
            fill="#7d9ab2" 
            onClick={() => onLayerClick(3)}
            className={`cursor-pointer ${jiggleLayer === 3 ? 'animate-jiggle' : ''}`}
        />
        {/* Sprinkles */}
        <g>
            <circle cx="30" cy="35" r="1" fill="#ffffff" />
            <circle cx="70" cy="38" r="1.2" fill="#e5e7eb" />
            <circle cx="50" cy="32" r="1" fill="#ffffff" />
            <circle cx="25" cy="45" r="1.2" fill="#e5e7eb" />
            <circle cx="75" cy="48" r="1" fill="#ffffff" />
            <circle cx="40" cy="50" r="1" fill="#e5e7eb" />
            <circle cx="60" cy="52" r="1.2" fill="#ffffff" />
            <circle cx="80" cy="30" r="1" fill="#e5e7eb" />
            <circle cx="20" cy="32" r="1" fill="#ffffff" />
        </g>
        {/* Candle */}
        <rect x="47" y="5" width="6" height="30" rx="2" fill="#ffffff" />
    </svg>
);


const FlameIcon: React.FC<{ isBlowing: boolean; isOut: boolean }> = ({ isBlowing, isOut }) => {
    if (isOut) return null;

    const animationClass = isBlowing ? 'animate-blowing' : 'animate-flicker';
    return (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full">
             <svg width="24" height="36" viewBox="0 0 24 36" className={`transform-origin-bottom ${animationClass}`}>
                <ellipse cx="12" cy="18" rx="8" ry="18" fill="url(#flameGradient)" />
                <defs>
                    <radialGradient id="flameGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" style={{stopColor: '#fef08a', stopOpacity: 1}} />
                        <stop offset="70%" style={{stopColor: '#facc15', stopOpacity: 1}} />
                        <stop offset="100%" style={{stopColor: '#fb923c', stopOpacity: 0.8}} />
                    </radialGradient>
                </defs>
            </svg>
        </div>
    );
};

const SmokeIcon: React.FC = () => (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[120%] animate-smoke">
        <svg width="20" height="40" viewBox="0 0 20 40">
            <path d="M 10 40 C 0 30, 20 20, 10 10 C 0 0, 20 0, 10 0" fill="none" stroke="#a3a3a3" strokeWidth="2" strokeLinecap="round" />
        </svg>
    </div>
);


const CandleAnimation: React.FC<CandleAnimationProps> = ({ onAnimationEnd }) => {
    const [isBlowing, setIsBlowing] = useState(false);
    const [isOut, setIsOut] = useState(false);
    const [showInstruction, setShowInstruction] = useState(false);
    const [jiggleLayer, setJiggleLayer] = useState<number | null>(null);
    const blowTimeoutRef = useRef<number | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowInstruction(true);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleLayerClick = (layerIndex: number) => {
        if (jiggleLayer !== null) return; // Prevent re-triggering animation
        setJiggleLayer(layerIndex);
        setTimeout(() => {
            setJiggleLayer(null);
        }, 400); // Animation duration
    };

    const handleBlowStart = () => {
        if (isOut) return;
        setIsBlowing(true);
        blowTimeoutRef.current = window.setTimeout(() => {
            setIsOut(true);
            setTimeout(onAnimationEnd, 2000);
        }, 2500);
    };

    const handleBlowEnd = () => {
        setIsBlowing(false);
        if (blowTimeoutRef.current) {
            clearTimeout(blowTimeoutRef.current);
        }
    };

    return (
        <div 
            className="flex flex-col items-center justify-center text-center select-none"
        >
            <div 
                className="relative mb-4 cursor-pointer"
                onMouseDown={handleBlowStart}
                onMouseUp={handleBlowEnd}
                onTouchStart={handleBlowStart}
                onTouchEnd={handleBlowEnd}
            >
                <CakeIcon jiggleLayer={jiggleLayer} onLayerClick={handleLayerClick} />
                <div className="absolute" style={{ top: '15px', left: '50%', transform: 'translateX(-50%)' }}>
                    <FlameIcon isBlowing={isBlowing} isOut={isOut} />
                    {isOut && <SmokeIcon />}
                </div>
            </div>

            <div className={`transition-opacity duration-1000 ${showInstruction ? 'opacity-100' : 'opacity-0'}`}>
                {isOut ? (
                    <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 animate-pulse">Hore!</h2>
                ) : (
                    <>
                        <h2 className="text-xl md:text-2xl font-semibold mb-2 text-slate-800">Ayo tiup lilinnya!</h2>
                        <p className="text-md md:text-lg text-slate-600">Tekan dan tahan untuk meniup</p>
                    </>
                )}
            </div>
        </div>
    );
};

export default CandleAnimation;