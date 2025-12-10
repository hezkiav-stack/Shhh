
import React from 'react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="w-full h-screen bg-sky-100 flex flex-col items-center justify-center text-slate-700">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-blue-500"></div>
      <p className="mt-4 text-lg tracking-wider">Menyiapkan kejutan...</p>
    </div>
  );
};

export default LoadingScreen;