import { ArrowRight, Heart, Lightbulb, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "We turn thoughtful ideas into clear, engaging and memorable experiences.",
  },
  {
    icon: Heart,
    title: "Meaningful Purpose",
    description: "Every story starts with a human need and a commitment to add real value.",
  },
  {
    icon: Users,
    title: "Reader Connection",
    description: "We create for real people, informed by empathy and a genuine understanding of audiences.",
  },
];

export default function About() {
  return (
    <div>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">About Us</span>
          <div className="mt-5 grid items-end gap-8 lg:grid-cols-2">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl">
              Ideas with purpose.
              <span className="block text-primary">Stories with impact.</span>
            </h1>
            <p className="max-w-xl text-base leading-8 text-body sm:text-lg lg:justify-self-end">
              Vibrant Visuals Media Pvt. Ltd. creates thoughtful publications and visual experiences that inform, inspire and connect.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="flex min-h-72 flex-col justify-between rounded-[2rem] bg-primary p-8 text-white sm:p-10">
            <Sparkles size={32} />
            <div className="max-w-lg">
              <h2 className="text-3xl font-bold">Our Story</h2>
              <p className="mt-5 leading-8 text-white/70">
                We believe knowledge becomes more powerful when it is communicated with clarity and creativity. Our work brings together publishing, editorial thinking and design to make meaningful ideas accessible.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-[2rem] border border-border bg-white p-7 shadow-lg shadow-primary/5">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={23} />
                </span>
                <h2 className="mt-6 text-xl font-bold text-heading">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-body">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-secondary px-8 py-12 text-heading sm:flex-row sm:items-center sm:px-12">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Let&apos;s create something meaningful.</h2>
            <p className="mt-2 text-sm opacity-75">Share your idea or explore a collaboration with us.</p>
          </div>
          <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-primary">
            Contact Us <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}