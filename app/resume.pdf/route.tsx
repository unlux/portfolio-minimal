import { renderToBuffer } from "@react-pdf/renderer";
import { baseUrl } from "@/app/sitemap";
import { CvDocument } from "@/components/cv/cv-document";
import { resume } from "@/lib/cv";

// Rendered once at build time from lib/cv.ts and lib/profile.ts.
export const dynamic = "force-static";

export async function GET() {
  const pdf = await renderToBuffer(<CvDocument cv={resume} baseUrl={baseUrl} />);
  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Lakshay-Choudhary-resume.pdf"',
    },
  });
}
