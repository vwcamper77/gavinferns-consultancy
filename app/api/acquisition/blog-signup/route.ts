import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { asObject, validEmail } from "@/lib/acquisition";
import { getBrief } from "@/lib/business-explained";
import { blogConsentText, blogConsentVersion } from "@/lib/blog-consent";
import { blogSignupEnabled } from "@/lib/sales-config";
import { database } from "@/lib/sales-db";
import { readJson, sameOrigin, withinIdentifierLimit, withinLimit } from "@/lib/sales-security";

export async function POST(request: Request) {
  if (!blogSignupEnabled) return new Response(null, { status: 404 });
  if (!sameOrigin(request)) return new Response(null, { status: 403 });
  let input;
  try {
    input = asObject(await readJson(request, 2000));
  } catch {
    return new Response(null, { status: 400 });
  }
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const source = typeof input.source === "string" ? input.source : "";
  const placement = input.placement;
  const website = typeof input.website === "string" ? input.website.trim() : input.website;
  if (input.consent !== true || email.length > 254 || !validEmail.test(email) ||
      (source !== "blog" && !getBrief(source)) ||
      (placement !== "inline" && placement !== "exit") || (source === "blog" && placement === "exit") ||
      website) {
    return new Response(null, { status: 400 });
  }

  try {
    if (!await withinLimit(request, "blog-subscribe", 20, 900) ||
        !await withinIdentifierLimit(email, "blog-subscribe-email", 5, 3600)) {
      return new Response(null, { status: 429 });
    }
    // Keep the original consent record and retain withdrawals as a suppression list.
    // Rejoining after withdrawal needs a verified opt-in, never an unauthenticated overwrite.
    await database().query(
      `INSERT INTO blog_subscribers (email,source,placement,consent_text,consent_version,withdrawal_token)
       VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (email) DO NOTHING`,
      [email, source, placement, blogConsentText, blogConsentVersion, randomUUID()],
    );
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Blog signup storage failed.");
    return new Response(null, { status: 503 });
  }
}
