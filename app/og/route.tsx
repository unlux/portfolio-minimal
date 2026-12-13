import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/profile";

const fontDir = path.join(process.cwd(), "lib", "cv-fonts");

// Link previews in the statement style: paper, ink, one 2px rule.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const title = url.searchParams.get("title") || profile.name;
  const [regular, demi] = await Promise.all([
    readFile(path.join(fontDir, "BDOGrotesk-Regular.ttf")),
    readFile(path.join(fontDir, "BDOGrotesk-DemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          backgroundColor: "#f4f6f8",
          color: "#15171a",
          fontFamily: "BDO Grotesk",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>{profile.handle}</div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 20,
            borderTop: "2px solid #15171a",
            fontSize: 28,
            color: "#5b6168",
          }}
        >
          <span>{profile.name}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "BDO Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "BDO Grotesk", data: demi, weight: 600, style: "normal" },
      ],
    }
  );
}
