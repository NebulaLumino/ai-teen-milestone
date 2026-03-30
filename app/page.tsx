"use client";
import { useState } from "react";
export default function Home() {
  const [form, setForm] = useState({ teenName: "", age: "", milestone: "driving", interests: "music, photography", budget: "medium", family: "immediate family only", theme: "none specified" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY || "";
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: `You are a teen celebration planning specialist. Create a comprehensive milestone celebration plan for:\n\nTeen Name: ${form.teenName || "Teen"}\nAge: ${form.age}\nMilestone: ${form.milestone}\nInterests: ${form.interests}\nBudget: ${form.budget}\nFamily Situation: ${form.family}\nTheme Preference: ${form.theme}\n\nInclude:\n1. Milestone significance and what it means developmentally\n2. Theme and aesthetic recommendations based on interests\n3. Guest list strategy and invitation approach\n4. Venue options (home, restaurant, event space)\n5. Timeline and schedule for the event\n6. Budget breakdown (food, decorations, entertainment)\n7. Gift ideas appropriate to the milestone\n8. How to make the teen feel honored and seen\n9. Ideas for meaningful symbolic gestures\n10. Photo/document ideas for memory-keeping\n\nFormat as structured markdown document.` }] })
      });
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content || "No response.");
    } catch { setOutput("Error. Please try again."); }
    setLoading(false);
  };
  const inputCls = `w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all`;
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-medium mb-4">🎉 Teen Milestones</div>
          <h1 className="text-4xl font-bold mb-3">Tween & Teen Milestone Celebration</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Plan a meaningful celebration for your teen&apos;s milestone moments — from Sweet 16s to first jobs and everything in between.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Teen&apos;s Name</label><input className={inputCls} placeholder="e.g., Alex" value={form.teenName} onChange={e=>setForm({...form,teenName:e.target.value})} /></div>
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Age</label><input className={inputCls} type="number" placeholder="e.g., 16" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} /></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Milestone</label><select className={inputCls} value={form.milestone} onChange={e=>setForm({...form,milestone:e.target.value})}><option value="driving">First Driver&apos;s License</option><option value="sweet-16">Sweet 16</option><option value="graduation">Graduation</option><option value="first-job">First Job</option><option value="first-date">First Date</option><option value="quinceanera">Quinceañera</option><option value="moving-out">Moving Out</option><option value="sporting-achievement">Sporting Achievement</option><option value="other">Other</option></select></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Teen&apos;s Interests</label><input className={inputCls} placeholder="e.g., gaming, music, sports" value={form.interests} onChange={e=>setForm({...form,interests:e.target.value})} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Budget</label><select className={inputCls} value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}><option value="small">Under $500</option><option value="medium">$500-$2,000</option><option value="large">$2,000-$10,000</option><option value="unlimited">No limit</option></select></div>
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Family Situation</label><select className={inputCls} value={form.family} onChange={e=>setForm({...form,family:e.target.value})}><option>immediate family only</option><option>close friends & family</option><option>large extended family</option><option>school community</option></select></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Theme Preference</label><input className={inputCls} placeholder="e.g., neon, vintage, outdoor" value={form.theme} onChange={e=>setForm({...form,theme:e.target.value})} /></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all">{loading ? "Generating..." : "✨ Plan Celebration"}</button>
          </form>
          <div className="bg-gray-900/60 rounded-2xl border border-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4 text-emerald-300">🎉 Celebration Plan</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div> : <div className="text-gray-500 italic py-8 text-center">Your teen milestone celebration plan will appear here.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
