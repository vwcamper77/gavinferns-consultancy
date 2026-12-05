import { blogSignupEnabled } from "@/lib/sales-config";
import { database } from "@/lib/sales-db";
import { csvCell } from "@/lib/sales-reports";
import { session } from "@/lib/sales-security";
import { blogOrigin } from "@/lib/blog";

export async function GET() {
  if (!blogSignupEnabled) return new Response(null, { status: 404 });
  if ((await session())?.role !== "sales") return new Response(null, { status: 403 });
  const { rows } = await database().query(
    "SELECT email, source, placement, consent_version, subscribed_at, withdrawn_at, withdrawal_token FROM blog_subscribers ORDER BY subscribed_at, email",
  );
  const titles = ["Email", "Source", "Placement", "Consent version", "Subscribed at", "Status", "Withdrawn at", "Unsubscribe URL"];
  const records = rows.map(row => [
    row.email, row.source, row.placement, row.consent_version, row.subscribed_at.toISOString(),
    row.withdrawn_at ? "Withdrawn" : "Active", row.withdrawn_at?.toISOString() ?? "",
    row.withdrawn_at ? "" : `${blogOrigin}/marketing-preferences?list=blog&ref=${row.withdrawal_token}`,
  ]);
  const csv = [titles, ...records].map(row => row.map(csvCell).join(",")).join("\r\n");
  return new Response(csv, { headers: {
    "Content-Type": "text/csv; charset=utf-8",
    "Content-Disposition": 'attachment; filename="business-explained-subscribers.csv"',
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
  } });
}
