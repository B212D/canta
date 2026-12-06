import React from "react";
import Link from "next/link";
import { CREATOR_EMAIL, CREATOR_NAME } from "@/lib/types";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F5F7] p-6 text-center space-y-4">
      <div className="w-16 h-16 rounded-2xl canva-gradient text-white flex items-center justify-center font-black text-xl shadow-lg">
        404
      </div>
      <h1 className="text-2xl font-extrabold text-slate-900">
        Design ou page introuvable
      </h1>
      <p className="text-sm text-slate-600 max-w-md">
        Ce projet a peut-être été supprimé ou déplacé. Retournez sur votre
        tableau de bord <strong>QSL Facile</strong>.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-xl bg-[#7D2AE8] hover:bg-[#641ED0] text-white text-sm font-bold transition"
      >
        Retour à l&apos;accueil
      </Link>
      <p className="text-xs text-slate-400 pt-4">
        Créé par {CREATOR_NAME} • {CREATOR_EMAIL}
      </p>
    </div>
  );
}
