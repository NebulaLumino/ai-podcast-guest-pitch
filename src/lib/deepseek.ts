import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generatePodcastPitch(params: {
  expertiseArea: string; targetPodcasts: string; episodeTopic: string; audienceSize: string; credentials: string;
}): Promise<string> {
  const prompt = `You are an expert PR and media relations strategist. Generate podcast guest pitches for:

**Your Expertise Area:** ${params.expertiseArea}
**Target Podcasts:** ${params.targetPodcasts}
**Episode Topic Idea:** ${params.episodeTopic}
**Audience Size / Profile:** ${params.audienceSize}
**Your Credentials:** ${params.credentials}

Generate for each podcast listed:
1. **Personalized Pitch Email** — customized subject line + 3-4 paragraph pitch tailored to that podcast's format and audience
2. **Talking Point Suggestions** — 5-7 specific angles you can speak to on air
3. **Follow-up Sequence** — 3-email follow-up sequence if no response (Day 3, Day 7, Day 14)
4. **Guest Prep Notes** — tips for preparing your best performance
5. **CTA Suggestions** — what to offer as a call-to-action for listeners

Format as clean markdown with ## headers. Make pitches feel personal, not mass-emailed.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 2500,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
