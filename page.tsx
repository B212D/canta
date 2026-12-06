import React from "react";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { designs } from "@/db/schema";
import { ensureSeeded } from "@/db/ensure-seed";
import type { DesignRecord } from "@/lib/types";
import { ShareClient } from "@/components/ShareClient";

export const dynamic = "force-dynamic";

export default async function SharePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  await ensureSeeded();
  const { token } = await params;

  const [row] = await db
    .select()
    .from(designs)
    .where(and(eq(designs.shareToken, token), eq(designs.isPublic, true)))
    .limit(1);

  if (!row || row.isTrashed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F4F5F7] p-6 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl canva-gradient text-white flex items-center justify-center text-2xl font-black shadow-lg">
          QSL
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Lien de partage introuvable
        </h1>
        <p className="text-sm text-slate-600 max-w-md">
          Ce lien public a été désactivé ou le design a été supprimé par son
          auteur.
        </p>
        <Link
          href="/"
          className="px-5 py-2.5 rounded-xl bg-[#7D2AE8] hover:bg-[#641ED0] text-white text-sm font-bold"
        >
          Ouvrir QSL Facile
        </Link>
      </div>
    );
  }

  const serialized: DesignRecord = {
    ...row,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    trashedAt: row.trashedAt ? row.trashedAt.toISOString() : null,
  };

  return <ShareClient design={serialized} token={token} />;
}
