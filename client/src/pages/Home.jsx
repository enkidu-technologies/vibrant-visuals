
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Heart,
  Lightbulb,
  Megaphone,
  Sparkles,
  Target,
  Users,
  CheckCircle2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const publications = [
  {
    number: "01",
    title: "Iconic Parents",
    subtitle: "Celebrating the journey of parenthood",
    description:
      "Thoughtful stories, expert perspectives and inspiring content that celebrate the beautiful journey of raising the next generation.",
    color: "bg-primary",
    light: "bg-primary/5",
    icon: Heart,
    tag: "Parenting & Lifestyle",
  },
  {
    number: "02",
    title: "Parenting Insight",
    subtitle: "Knowledge that nurtures tomorrow",
    description:
      "Explore practical guidance, meaningful insights and expert knowledge to help parents make informed decisions.",
    color: "bg-secondary",
    light: "bg-secondary/10",
    icon: BookOpen,
    tag: "Knowledge & Education",
  },
];

const features = [
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description:
      "Fresh ideas and thoughtful storytelling that bring meaningful concepts to life.",
  },
  {
    icon: Target,
    title: "Purpose Driven",
    description:
      "Every project is guided by a clear purpose and a commitment to creating value.",
  },
  {
    icon: Users,
    title: "Audience Focused",
    description:
      "We create experiences that connect with people and build lasting relationships.",
  },
  {
    icon: Sparkles,
    title: "Quality First",
    description:
      "Attention to detail and quality in every story, publication and experience.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="pointer-events-none absolute -left-40 top-10 size-[450px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 top-20 size-[400px] rounded-full bg-secondary/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-4 py-2 text-xs font-semibold text-primary shadow-sm backdrop-blur-xl">
                <Sparkles size={14} />
                Creativity • Knowledge • Impact
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-7 max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-heading sm:text-5xl lg:text-6xl"
            >
              Ideas That Inspire.
              <span className="relative mt-2 block text-primary">
                Stories That Matter.
                <span className="absolute -bottom-2 left-0 h-1 w-24 rounded-full bg-accent" />
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-8 max-w-xl text-base leading-8 text-body sm:text-lg"
            >
              We bring creativity, knowledge and meaningful storytelling
              together to create experiences that inform, inspire and make
              a difference.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/20 transition-all hover:-translate-y-1 hover:bg-primary/90"
              >
                Discover Our Story <ArrowUpRight size={18} />
              </Link>
              <a
                href="#publications"
                className="inline-flex items-center gap-3 rounded-xl border border-border bg-white/70 px-6 py-4 text-sm font-semibold text-heading backdrop-blur-xl transition-all hover:border-primary/30 hover:text-primary"
              >
                Explore Publications <ArrowRight size={17} />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-12 flex flex-wrap items-center gap-5 text-sm text-body"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-secondary" />
                Meaningful Content
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-secondary" />
                Thoughtful Perspectives
              </span>
            </motion.div>
          </motion.div>

          {/* Editorial visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute inset-8 rounded-[3rem] bg-primary/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white/60 p-5 shadow-[0_25px_80px_rgba(69,68,141,0.13)] backdrop-blur-2xl sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-secondary" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-heading">
                    The Power of Stories
                  </span>
                </div>
                <Sparkles size={18} className="text-primary" />
              </div>

              <div className="relative mt-6 flex min-h-[340px] items-center justify-center overflow-hidden rounded-2xl bg-[#EDECF8] p-5">
                <div className="absolute -right-20 -top-20 size-64 rounded-full bg-primary/15 blur-2xl" />
                <div className="absolute -bottom-16 -left-16 size-52 rounded-full bg-secondary/20 blur-2xl" />

                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [-3, -2, -3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-52 -rotate-3 overflow-hidden rounded-xl bg-white p-4 shadow-2xl shadow-primary/20"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-primary">
                      VIBRANT VISUALS
                    </span>
                    <Sparkles size={13} className="text-secondary" />
                  </div>
                  <div className="mt-5 flex h-40 items-center justify-center overflow-hidden rounded-lg bg-primary">
                    <div className="relative flex size-32 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <Heart size={55} className="text-white" strokeWidth={1.3} />
                      <span className="absolute -bottom-2 right-0 size-8 rounded-full bg-accent" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-xl font-black leading-tight text-heading">
                    STORIES
                    <span className="block text-primary">THAT INSPIRE.</span>
                  </h3>
                  <div className="mt-3 h-1 w-12 rounded-full bg-secondary" />
                  <p className="mt-3 text-[9px] leading-4 text-body">
                    Ideas, knowledge and perspectives that create meaningful
                    connections.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 9, 0], rotate: [5, 7, 5] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute right-5 top-10 z-20 w-32 rounded-xl border border-white/70 bg-white/80 p-3 shadow-xl backdrop-blur-xl sm:right-8 sm:w-36"
                >
                  <div className="flex size-9 items-center justify-center rounded-lg bg-secondary/15 text-secondary">
                    <BookOpen size={19} />
                  </div>
                  <p className="mt-3 text-xs font-bold text-heading">
                    Knowledge
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-body">
                    Learn. Explore. Grow.
                  </p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -7, 0], rotate: [-5, -3, -5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-9 left-4 z-20 rounded-xl border border-white/70 bg-white/80 p-3 shadow-xl backdrop-blur-xl sm:left-7"
                >
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-accent/20 text-heading">
                      <Sparkles size={17} />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-heading">
                        Creativity
                      </p>
                      <p className="text-[10px] text-body">Beyond Ideas</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-heading">
                    Creativity with purpose
                  </p>
                  <p className="mt-1 text-xs text-body">
                    Inspiring ideas into meaningful experiences.
                  </p>
                </div>
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ArrowUpRight size={22} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro strip */}
      <section className="px-5 py-8 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 rounded-3xl bg-primary px-7 py-9 text-white shadow-xl shadow-primary/15 sm:grid-cols-3 sm:px-10">
          {[
            ["Creativity", "Ideas that make a difference"],
            ["Knowledge", "Insights that empower"],
            ["Connection", "Stories that bring people together"],
          ].map(([title, description], index) => (
            <div
              key={title}
              className={`flex items-start gap-4 ${
                index !== 0 ? "sm:border-l sm:border-white/15 sm:pl-8" : ""
              }`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                {index === 0 ? (
                  <Lightbulb size={21} />
                ) : index === 1 ? (
                  <BookOpen size={21} />
                ) : (
                  <Users size={21} />
                )}
              </span>
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-white/65">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.span variants={fadeUp} className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Who We Are
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-heading sm:text-4xl"
            >
              Creating Value Through
              <span className="text-primary"> Ideas & Innovation.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 text-base leading-8 text-body">
              Vibrant Visuals Media Pvt. Ltd. is driven by the belief that
              meaningful content has the power to inform, inspire and create
              positive change.
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 text-base leading-8 text-body">
              Through our publications and creative approach, we aim to bring
              valuable perspectives, knowledge and engaging experiences to
              our audience.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4"
              >
                More About Us <ArrowRight size={17} />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -right-4 -top-4 size-32 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="flex min-h-64 flex-col justify-between rounded-3xl bg-primary p-6 text-white shadow-xl shadow-primary/15">
                <Sparkles size={28} />
                <div>
                  <p className="text-3xl font-bold">Ideas</p>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Turning inspiration into meaningful stories.
                  </p>
                </div>
              </div>
              <div className="mt-12 flex min-h-64 flex-col justify-between rounded-3xl bg-secondary p-6 text-white shadow-xl shadow-secondary/15">
                <Heart size={28} />
                <div>
                  <p className="text-3xl font-bold">Impact</p>
                  <p className="mt-2 text-sm leading-6 text-white/75">
                    Creating experiences that matter.
                  </p>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-between gap-4 rounded-3xl border border-border bg-white/70 p-6 shadow-lg shadow-primary/5 backdrop-blur-xl">
                <div>
                  <p className="text-lg font-bold text-heading">
                    Knowledge meets creativity.
                  </p>
                  <p className="mt-1 text-sm text-body">
                    A thoughtful approach to meaningful communication.
                  </p>
                </div>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/20 text-heading">
                  <Lightbulb size={23} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="scroll-mt-28 bg-white px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              Our Publications
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Stories Worth <span className="text-primary">Exploring.</span>
            </h2>
            <p className="mt-5 leading-8 text-body">
              Discover our publications, created to share knowledge,
              perspectives and meaningful stories with our readers.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            {publications.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group overflow-hidden rounded-3xl border border-border bg-background transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className={`relative flex min-h-64 items-center justify-center overflow-hidden ${item.light}`}>
                  <div className="absolute -right-12 -top-16 size-64 rounded-full bg-white/70 blur-3xl" />
                  <div className={`relative flex h-52 w-40 flex-col justify-between overflow-hidden rounded-lg p-5 text-white shadow-2xl transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 ${item.color}`}>
                    <div className="flex items-center justify-between">
                      <Sparkles size={17} />
                      <span className="text-[9px] font-bold tracking-widest">
                        VV MEDIA
                      </span>
                    </div>
                    <div>
                      <item.icon size={36} strokeWidth={1.4} />
                      <h3 className="mt-4 text-2xl font-black leading-tight">
                        {item.title}
                      </h3>
                      <div className="mt-3 h-1 w-10 rounded-full bg-accent" />
                      <p className="mt-3 text-[9px] leading-4 text-white/75">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-white/60">
                      Publication
                    </span>
                  </div>
                  <span className="absolute right-6 top-6 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-[10px] font-semibold text-heading backdrop-blur-xl">
                    {item.tag}
                  </span>
                </div>

                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest text-primary">
                      {item.number} / PUBLICATION
                    </span>
                    <item.icon size={21} className="text-body" />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-body">
                    {item.description}
                  </p>
                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-all hover:gap-4"
                  >
                    Know More <ArrowUpRight size={17} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Our Approach Makes
              <span className="text-primary"> The Difference.</span>
            </h2>
            <p className="mt-5 leading-8 text-body">
              We combine creativity, thoughtful planning and audience
              understanding to deliver experiences with purpose.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-white bg-white/65 p-7 shadow-[0_8px_35px_rgba(32,33,59,0.04)] backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary/15 hover:shadow-xl hover:shadow-primary/5"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <feature.icon size={23} />
                </span>
                <h3 className="mt-6 text-lg font-bold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-body">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-primary px-7 py-16 text-center text-white shadow-2xl shadow-primary/20 sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute -left-24 -top-32 size-80 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -right-20 size-96 rounded-full bg-secondary/30 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-xl">
              <Megaphone size={15} /> Let's Create Something Meaningful
            </span>
            <h2 className="mt-7 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Have an Idea?
              <span className="mt-2 block text-accent">
                Let's Bring It to Life.
              </span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-white/70 sm:text-base">
              Have a question, an idea or an opportunity to collaborate?
              We'd love to hear from you.
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary shadow-xl transition-all hover:-translate-y-1 hover:bg-accent hover:text-heading"
            >
              Get in Touch <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
