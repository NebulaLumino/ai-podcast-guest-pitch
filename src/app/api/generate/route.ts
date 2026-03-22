import { NextRequest, NextResponse } from "next/server";
import { generatePodcastPitch } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { expertiseArea, targetPodcasts, episodeTopic, audienceSize, credentials } = await req.json();
    if (!expertiseArea) return NextResponse.json({ error: "Expertise area is required." }, { status: 400 });
    const result = await generatePodcastPitch({
      expertiseArea, targetPodcasts: targetPodcasts || "Not specified",
      episodeTopic: episodeTopic || "Not specified",
      audienceSize: audienceSize || "Not specified", credentials: credentials || "Not specified",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
