"use client";
import { useState } from "react";

function MDRenderer({ content }: { content: string }) {
  return (
    <div className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed whitespace-pre-wrap">
      {content.split("\n").map((line, i) => {
        if (line.startsWith("## ")) return <h2 key={i} className="text-blue-400 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h2>;
        if (line.startsWith("**") && line.endsWith("**")) return <p key={i} className="font-semibold text-slate-200 mt-3 mb-1">{line.replace(/\*\*/g, "")}</p>;
        if (line.startsWith("- ")) return <li key={i} className="ml-4 text-slate-300">{line.replace("- ", "")}</li>;
        if (line.trim() === "") return <br key={i} />;
        return <p key={i} className="text-slate-300">{line}</p>;
      })}
    </div>
  );
}

export default function PodcastPitchPage() {
  const [form, setForm] = useState({ expertiseArea: "", targetPodcasts: "", episodeTopic: "", audienceSize: "", credentials: "" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    if (!form.expertiseArea.trim()) return;
    setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      setOutput(data.result ?? data.error ?? "");
    } catch { setOutput("Error: Failed to generate podcast pitch."); }
    finally { setLoading(false); }
  };

  const copyToClipboard = () => { navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-950 text-slate-100">
      <header className="border-b border-slate-800 px-6 py-5">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-2xl font-bold text-white">🎙️ AI Podcast Guest Pitch Generator</h1>
          <p className="mt-1 text-sm text-slate-400">Get booked on top podcasts — powered by DeepSeek AI</p>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="space-y-5">
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-blue-400">Your Pitch Details</h2>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Your Expertise Area <span className="text-red-400">*</span></label>
                <input name="expertiseArea" value={form.expertiseArea} onChange={handleChange} placeholder="e.g. AI in healthcare, Startup growth strategies" className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Target Podcasts (comma-separated)</label>
                <textarea name="targetPodcasts" value={form.targetPodcasts} onChange={handleChange} rows={2} placeholder="e.g. The Tim Ferriss Show, How I Built This, Acquired" className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Episode Topic Idea</label>
                <input name="episodeTopic" value={form.episodeTopic} onChange={handleChange} placeholder="e.g. Why AI will transform healthcare in 5 years" className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Your Audience Size / Profile</label>
                <input name="audienceSize" value={form.audienceSize} onChange={handleChange} placeholder="e.g. 50K newsletter subs, tech founders" className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Your Credentials</label>
                <textarea name="credentials" value={form.credentials} onChange={handleChange} rows={2} placeholder="e.g. Former Google AI researcher, 2x exits, TED speaker..." className="w-full rounded-lg border border-slate-600 bg-slate-900 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" />
              </div>
              <button onClick={handleSubmit} disabled={loading || !form.expertiseArea.trim()} className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
                {loading ? <><span className="animate-spin">⟳</span> Generating...</> : "⚡ Generate Podcast Pitches"}
              </button>
            </div>
          </section>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-300">Pitch Package</h2>
              {output && <button onClick={copyToClipboard} className="text-xs text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded px-3 py-1 transition-colors">{copied ? "✓ Copied!" : "Copy"}</button>}
            </div>
            <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 min-h-[400px] overflow-auto max-h-[80vh]">
              {loading ? <div className="flex items-center justify-center h-64 text-slate-500"><span className="animate-pulse text-sm">Crafting your podcast pitches...</span></div>
              : output ? <MDRenderer content={output} />
              : <div className="flex flex-col items-center justify-center h-64 text-slate-600 text-sm"><span className="text-3xl mb-3">🎙️</span>Your pitches will appear here</div>}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
