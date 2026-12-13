import { baseUrl } from "@/app/sitemap";
import { llmsTxt } from "@/lib/agent-text";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(baseUrl), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
