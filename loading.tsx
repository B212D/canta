import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F5F7] gap-4">
      <div className="w-14 h-14 rounded-2xl canva-gradient animate-pulse flex items-center justify-center text-white font-black text-lg shadow-lg">
        QSL
      </div>
      <div className="text-sm font-bold text-slate-600">
        Chargement de QSL Facile...
      </div>
    </div>
  );
}
