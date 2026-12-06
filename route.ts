import { NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { uploadedAssets } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const [asset] = await db
      .select({
        mimeType: uploadedAssets.mimeType,
        fileData: uploadedAssets.fileData,
        name: uploadedAssets.name,
      })
      .from(uploadedAssets)
      .where(eq(uploadedAssets.id, id))
      .limit(1);

    if (!asset) {
      return new Response("Not found", { status: 404 });
    }

    const buffer = Buffer.from(asset.fileData, "base64");
    const safeMime =
      asset.mimeType === "image/svg+xml" ? "image/svg+xml" : asset.mimeType;

    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": safeMime,
        "Content-Length": String(buffer.byteLength),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("GET /api/uploads/[id]/file failed:", err);
    return new Response("Server error", { status: 500 });
  }
}
