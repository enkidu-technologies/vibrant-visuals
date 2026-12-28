import { ArrowRight, BookOpen, Film, Lightbulb, Mic2, Newspaper, Radio, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

const formats = [
  { icon: Newspaper, label: "Newspapers & magazines" },
  { icon: Mic2, label: "Podcasts" },
  { icon: Film, label: "Audio-visual content & films" },
  { icon: Radio, label: "Television programs" },
  { icon: BookOpen, label: "Digital media" },
  { icon: Users, label: "Socially relevant initiatives" },
];

const milestones = [
  ["9 April 2023", "Vibrant Visuals Media Pvt. Ltd. was founded to develop socially useful media initiatives across print, digital and audio-visual formats."],
  ["June 2024", "Our dedicated parenting magazine journey began under the title Iconic Parents."],
  ["July 2024", "The first issue, Iconic Parents — July 2024, was published."],
  ["October 2025", "The initial phase of the publication under the Iconic Parents title concluded."],
  ["November 2025", "Parenting Insight launched, opening a new chapter with a renewed identity and vision."],
];

export default function About() {
  return (
    <div>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">About the Company</span>
          <div className="mt-5 grid items-end gap-8 lg:grid-cols-2">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl">Media with purpose.<span className="block text-primary">Stories that serve society.</span></h1>
            <p className="max-w-xl text-base leading-8 text-body sm:text-lg lg:justify-self-end">Vibrant Visuals Media Private Limited is a media company founded on 9 April 2023 to create and publish socially useful content across multiple formats.</p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-[2rem] bg-primary p-8 text-white sm:p-10">
            <Sparkles size={30} />
            <h2 className="mt-8 text-3xl font-bold">Our purpose</h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/75">We believe media can play a meaningful role in informing, educating and connecting society. Our interests span newspapers, magazines, podcasts, audio-visual content, television programs, films, digital media and other socially relevant initiatives.</p>
            <p className="mt-5 leading-8 text-white/75"><strong className="text-white">Parenting Insight</strong> is a brand of Vibrant Visuals Media Pvt. Ltd.</p>
          </article>
          <div className="grid gap-3 sm:grid-cols-2">
            {formats.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-white p-5"><span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon size={20} /></span><span className="text-sm font-semibold text-heading">{label}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Our Journey</span>
          <h2 className="mt-4 text-3xl font-bold text-heading sm:text-4xl">From an idea to a growing publication</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {milestones.map(([date, detail]) => <article key={date} className="rounded-3xl border border-border bg-background p-7"><p className="text-sm font-bold text-primary">{date}</p><p className="mt-3 leading-7 text-body">{detail}</p></article>)}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div><span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">A New Chapter</span><h2 className="mt-4 text-3xl font-bold leading-tight text-heading sm:text-4xl">From Iconic Parents to <span className="text-primary">Parenting Insight</span></h2><p className="mt-6 leading-8 text-body">The transition represents the evolution of our publication. The new identity reflects a broader vision—not only parenting as a responsibility, but also the knowledge, understanding and perspectives that help parents navigate the journey. Parenting Insight is committed to being a continuing source of useful knowledge for parents and families.</p></div>
          <div className="grid grid-cols-2 items-center gap-4"><img src="/iconic-parents.webp" alt="Iconic Parents magazine" className="w-full rounded-2xl shadow-xl"/><img src="/parenting-insight.png" alt="Parenting Insight magazine" className="w-full rounded-2xl shadow-xl"/></div>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-8"><div className="mx-auto grid max-w-7xl gap-6 rounded-[2rem] bg-secondary p-6 text-heading sm:grid-cols-2 sm:p-10"><div><h2 className="text-2xl font-bold">Our Format</h2><p className="mt-3 leading-7">Each issue is designed to be accessible in the format and language that best suits readers.</p></div><div className="grid grid-cols-2 gap-3">{[["~52", "Pages"], ["Hindi + English", "Bilingual"], ["Monthly", "Publication"], ["Print + Digital", "Available in"]].map(([value, label]) => <div key={label} className="min-w-0 rounded-2xl bg-white/70 p-3 sm:p-4"><p className="break-words text-sm font-bold sm:text-base">{value}</p><p className="mt-1 text-xs opacity-70">{label}</p></div>)}</div></div></section>

      <section className="px-4 pb-24 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-primary px-6 py-10 text-white sm:flex-row sm:items-center sm:px-12 sm:py-12"><div className="min-w-0"><h2 className="text-2xl font-bold sm:text-3xl">Meet our Directors</h2><p className="mt-3 break-words leading-7 text-white/75">Pankaj Kumar Keshan (FCA) · Satya Sindhu (Journalist)</p></div><Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-primary">Contact Us <ArrowRight size={17} /></Link></div></section>
    </div>
  );
}
