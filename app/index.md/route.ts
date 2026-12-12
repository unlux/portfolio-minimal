import { baseUrl } from "@/app/sitemap";
import { homeMarkdown } from "@/lib/agent-text";
import { getContributions } from "@/lib/github";

export const revalidate = 86400;

export async function GET() {
  return new Response(homeMarkdown(baseUrl, await getContributions()), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
