import React from 'react';

const CONFETTI_COUNT = 150;
const COLORS = ['#cad8e6', '#a3b9cf', '#7d9ab2', '#ffffff', '#e5e7eb'];

const Confetti: React.FC = () => {
    return (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {Array.from({ length: CONFETTI_COUNT }).map((_, i) => {
                const style: React.CSSProperties = {
                    left: `${Math.random() * 100}%`,
                    backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
                    animationDuration: `${Math.random() * 3 + 4}s`,
                    animationDelay: `${Math.random() * 5}s`,
                };
                const size = Math.random() * 0.5 + 0.25;
                
                return (
                    <div
                        key={i}
                        className="absolute top-0 rounded-full animate-fall"
                        style={{
                            ...style,
                            width: `${size}rem`,
                            height: `${size}rem`,
                        }}
                    ></div>
                );
            })}
        </div>
    );
};


const BirthdayMessage: React.FC = () => {
    return (
        <>
            <Confetti />
            <div className="text-center p-8 max-w-2xl mx-auto animate-fade-in z-10">
                <h1 className="font-heading text-5xl md:text-7xl text-blue-800 mb-6">
                    Selamat Ulang Tahun Papi!
                </h1>
                <p className="text-lg md:text-2xl leading-relaxed text-slate-700">
                    Papi sehat selalu, panjang umur, diberkati pekerjaan tangan papi supaya menjadi berkat bagi orang orang di sekitar papi.
                </p>
                <p className="text-xl md:text-3xl mt-8 font-semibold text-blue-700">
                    Tuhan Yesus memberkati pi ❤️
                </p>
                <p className="text-lg md:text-xl mt-12 font-semibold text-slate-600">
                    Dari: Cici Hana
                </p>
            </div>
        </>
    );
};

export default BirthdayMessage;